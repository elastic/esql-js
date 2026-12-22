/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the MIT license (the "License"); you may
 * not use this file except in compliance with the License.
 */

import hljs from 'highlight.js/lib/core';
import promql from '..';

hljs.registerLanguage('promql', promql);

const highlight = (code: string): string => hljs.highlight(code, { language: 'promql' }).value;

test('keeps pipes and hashes inside strings and matches the complete duration', () => {
  const html = highlight("rate(up{on=~'api|#web'}[250ms])");
  expect(html).toContain('<span class="hljs-number">250ms</span>');
  expect(html).toContain('<span class="hljs-attr">on</span>');
  expect(html).not.toContain('hljs-comment');
});

test('highlights durations, negative offsets, subqueries, and numeric formats', () => {
  expect(highlight('rate(up[5m:1m] offset -250ms)')).toContain(
    '<span class="hljs-keyword">offset</span> -<span class="hljs-number">250ms</span>'
  );
  expect(highlight('up[10m-5m]')).toContain(
    '[<span class="hljs-number">10m</span>-<span class="hljs-number">5m</span>]'
  );

  const numbers = highlight('0x1_a + 1_000 + .5 + 1.5e-3 + Inf + NaN');
  expect(numbers).toContain('<span class="hljs-number">0x1_a</span>');
  expect(numbers).toContain('<span class="hljs-number">1_000</span>');
  expect(numbers).toContain('<span class="hljs-number">.5</span>');
  expect(numbers).toContain('<span class="hljs-number">1.5e-3</span>');
  expect(numbers).toContain('<span class="hljs-literal">Inf</span>');
  expect(numbers).toContain('<span class="hljs-literal">NaN</span>');
});

test('highlights grouping modifiers, vector matching, comments, and backtick strings', () => {
  const html = highlight(
    'sum by (job, service.name) (rate(up{job=~`a#b`}[1h30m])) / on (job) group_left (role) info # note'
  );
  expect(html).toContain('<span class="hljs-title function_">sum</span>');
  expect(html).toContain(
    '<span class="hljs-keyword">by</span> (<span class="hljs-attr">job</span>'
  );
  expect(html).toContain('<span class="hljs-attr">service.name</span>');
  expect(html).toContain('<span class="hljs-string">`a#b`</span>');
  expect(html).toContain('<span class="hljs-number">1h30m</span>');
  expect(html).toContain(
    '<span class="hljs-keyword">on</span> (<span class="hljs-attr">job</span>)'
  );
  expect(html).toContain(
    '<span class="hljs-keyword">group_left</span> (<span class="hljs-attr">role</span>)'
  );
  expect(html).toContain('<span class="hljs-comment"># note</span>');
});

test('keeps recording-rule and dotted metric names intact', () => {
  expect(highlight('job:by:rate and and:metric or service.or.metric + metric.inf')).toBe(
    'job:by:rate <span class="hljs-keyword">and</span> and:metric <span class="hljs-keyword">or</span> service.or.metric + metric.inf'
  );
});
