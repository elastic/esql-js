/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the MIT license (the "License"); you may
 * not use this file except in compliance with the License.
 */

import * as fs from 'fs';
import * as path from 'path';
import hljs from 'highlight.js/lib/core';
import { esql } from '..';

hljs.registerLanguage('esql', esql);

const highlight = (code: string): string => hljs.highlight(code, { language: 'esql' }).value;

test('registers under the "esql" name', () => {
  expect(hljs.getLanguage('esql')).toBeDefined();
  expect(hljs.getLanguage('esql')!.name).toBe('esql');
});

test('highlights commands and keywords', () => {
  expect(highlight('FROM index METADATA _id')).toMatchInlineSnapshot(
    `"<span class="hljs-keyword">FROM</span> index <span class="hljs-keyword">METADATA</span> _id"`
  );
});

test('highlights strings, numbers, and literals', () => {
  expect(highlight('ROW a = "value", b = 123, c = TRUE')).toMatchInlineSnapshot(
    `"<span class="hljs-keyword">ROW</span> a = <span class="hljs-string">&quot;value&quot;</span><span class="hljs-punctuation">,</span> b = <span class="hljs-number">123</span><span class="hljs-punctuation">,</span> c = <span class="hljs-literal">TRUE</span>"`
  );
});

test('highlights comments', () => {
  expect(highlight('// line comment')).toContain('hljs-comment');
  expect(highlight('/* block comment */')).toContain('hljs-comment');
});

test('highlights function calls', () => {
  expect(highlight('STATS s = SUM(bytes)')).toContain('hljs-function');
});

test('highlights params and casts', () => {
  expect(highlight('WHERE a == ?param')).toContain('hljs-variable');
  expect(highlight('EVAL b = a::INTEGER')).toContain('hljs-type');
});

test('highlights the default markup fixture', () => {
  const fixture = fs.readFileSync(path.join(__dirname, 'fixtures', 'default.txt'), 'utf8');

  expect(highlight(fixture)).toMatchSnapshot();
});

test('highlights an embedded query without registering another language', () => {
  const html = highlight(
    'PROMQL index=metrics-*,logs-* step=1m total=(rate(up{job=~"a|b"}[250ms])) | LIMIT 2'
  );
  expect(html).toContain(
    '<span class="hljs-keyword">PROMQL</span> index=metrics-*,logs-* step=1m total='
  );
  expect(html).toContain('<span class="hljs-title function_">rate</span>');
  expect(html).toContain('<span class="hljs-number">250ms</span>');
  expect(html).toContain('<span class="hljs-keyword">LIMIT</span>');
});

test('resumes ES|QL after an embedded subquery and ignores command names in expressions', () => {
  expect(highlight('EXPLAIN (PROMQL up # | comment\n) | KEEP name')).toContain(
    '<span class="hljs-keyword">KEEP</span>'
  );
  expect(highlight('FORK (PROMQL rate(up[5m])) (PROMQL rate(down[5m]))')).toContain(
    '<span class="hljs-title function_">rate</span>(down[<span class="hljs-number">5m</span>])'
  );
  expect(highlight('ROW promql = "rate(up[5m])"')).not.toContain('hljs-title');
  expect(highlight('FROM logs | EVAL x = COALESCE(promql, rate(up[5m]))')).not.toContain(
    'hljs-title'
  );

  const grouped = highlight('FROM logs | WHERE (promql == TRUE AND LENGTH(name) > 3)');
  expect(grouped).toContain('<span class="hljs-literal">TRUE</span>');
  expect(grouped).toContain('<span class="hljs-built_in">AND</span>');
  expect(grouped).toContain(
    '<span class="hljs-function"><span class="hljs-keyword">LENGTH</span>('
  );
});

test('keeps ES|QL placeholders, strings, and comments in PROMQL options and selectors', () => {
  const html = highlight(
    'SET exemplars = true; /* docs */ PROMQL rate(up[?end - ?start]) | LIMIT 1'
  );
  expect(html).toContain('<span class="hljs-variable">?end</span>');
  expect(html).toContain('<span class="hljs-variable">?start</span>');
  expect(
    highlight('PROMQL http_rate=(sum by (??label) (rate(http_requests_total[5m])))')
  ).toContain('<span class="hljs-variable">??label</span>');
  expect(highlight('ROW field = `text; PROMQL rate(up[5m])`')).not.toContain('hljs-title');

  const paramQuery = highlight('PROMQL index=?idx step="1m" total = ?query | LIMIT 2');
  expect(paramQuery).toContain('<span class="hljs-variable">?idx</span>');
  expect(paramQuery).toContain('<span class="hljs-string">&quot;1m&quot;</span>');
  expect(paramQuery).toContain('<span class="hljs-variable">?query</span>');
  expect(paramQuery).toContain('<span class="hljs-keyword">LIMIT</span>');

  const commented = highlight('PROMQL total = /* note */ (rate(up[5m])) | LIMIT 2');
  expect(commented).toContain('<span class="hljs-comment">/* note */</span>');
  expect(commented).toContain('<span class="hljs-title function_">rate</span>');
  expect(commented).toContain('<span class="hljs-keyword">LIMIT</span>');
});
