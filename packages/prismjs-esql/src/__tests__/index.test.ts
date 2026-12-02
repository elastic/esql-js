/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the MIT license (the "License"); you may
 * not use this file except in compliance with the License.
 */

import { refractor } from 'refractor';
import type { Syntax } from 'refractor';
import type { Root, Element } from 'hast';
import promql from 'refractor/promql';
import { esql } from '..';

refractor.register(esql as Syntax);

type Token = [text: string, type: string];

const walk = (prefix: string, node: Root | Element): Token[] => {
  const tokens: Token[] = [];

  for (const child of node.children) {
    if (child.type === 'element') {
      const classNames = child.properties?.className
        ? Array.isArray(child.properties?.className)
          ? child.properties.className.join('+')
          : String(child.properties?.className)
        : '';
      const type = prefix ? prefix + '.' + classNames : classNames;

      tokens.push(...walk(type, child));
    }
    if (child.type === 'text') {
      tokens.push([child.value, prefix]);
    }
  }

  return tokens;
};

const tokenize = (src: string): Token[] => {
  const root: Root = refractor.highlight(src, 'esql');
  const tokens: Token[] = walk('', root);

  return tokens;
};

test('basic FROM command', () => {
  const tokens = tokenize('FROM index');

  expect(tokens).toMatchSnapshot();
});

test('comments', () => {
  const tokens = tokenize(`// This is comment
/* This is multiline comment */`);

  expect(tokens).toMatchSnapshot();
});

test('booleans', () => {
  const tokens = tokenize(`ROW TRUE, FALSE`);

  expect(tokens).toMatchSnapshot();
});

test('numbers', () => {
  const tokens = tokenize(`ROW 1, 3.14`);

  expect(tokens).toMatchSnapshot();
});

test('strings', () => {
  const tokens = tokenize(`ROW "abc"`);

  expect(tokens).toMatchSnapshot();
});

test('functions', () => {
  const tokens = tokenize(`ROW AVG(COUNT(123))`);

  expect(tokens).toMatchSnapshot();
});

test('cast', () => {
  const tokens = tokenize(`ROW 1.1::INTEGER`);

  expect(tokens).toMatchSnapshot();
});

test('named operators', () => {
  const tokens = tokenize(`FROM index | WHERE NOT a LIKE "b*" AND c IN (1, 2)`);

  expect(tokens).toContainEqual(['NOT', 'token+named-unary-operator+keyword']);
  expect(tokens).toMatchSnapshot();
});

test('registers an alias for ES|QL without a separate PromQL grammar', () => {
  const prism = { languages: {} } as Parameters<typeof esql>[0];

  expect(() => esql(prism)).not.toThrow();
  expect(prism.languages).toHaveProperty('esql.command');
  expect(prism.languages.promql).toBe(prism.languages.esql);
  esql(prism);
  expect(prism.languages.promql).toBe(prism.languages.esql);
});

test('highlights the PromQL expression within an ES|QL pipeline', () => {
  const tokens = tokenize(`SET exemplars = true;
/* example */ PROMQL index="cluster|metrics-*", metrics-otel-* step=1m error_rate=(
  rate(requests_total{status=~"500|503#retry"}[5m])
  # this pipe | is part of a comment
  // this pipe | is an ES|QL comment
)
| WHERE error_rate > 0.15`);

  expect(tokens).toContainEqual(['PROMQL', 'token+command+keyword']);
  expect(tokens).toContainEqual(['"cluster|metrics-*"', 'token+string']);
  expect(tokens).toContainEqual(['rate', 'token+function']);
  expect(tokens).toContainEqual([
    '"500|503#retry"',
    'token+context-labels.token+label-value+attr-value',
  ]);
  expect(tokens).toContainEqual(['# this pipe | is part of a comment', 'token+comment']);
  expect(tokens).toContainEqual(['// this pipe | is an ES|QL comment', 'token+comment']);
  expect(tokens).toContainEqual(['WHERE', 'token+command+keyword']);
});

test('highlights an unwrapped expression with ES|QL parameters', () => {
  const tokens = tokenize('promql step=1m rate(requests_total[?_tend - ?_tstart]) | LIMIT 10');

  for (const parameter of ['?_tend', '?_tstart']) {
    expect(tokens).toContainEqual([parameter, 'token+variable']);
  }
  expect(tokens).toContainEqual(['LIMIT', 'token+command+keyword']);
});

test('keeps PromQL-looking text in ES|QL comments and strings', () => {
  const tokens = tokenize('/* ; PROMQL rate(x[5m]) */ ROW text = "; PROMQL up" | LIMIT 1');

  expect(tokens).toContainEqual(['/* ; PROMQL rate(x[5m]) */', 'token+multiline-comment+comment']);
  expect(tokens).toContainEqual(['"; PROMQL up"', 'token+string']);
});

test('preserves ES|QL text in backtick identifiers', () => {
  const tokens = tokenize('ROW field = `text; PROMQL rate(foo[5m])`');

  expect(tokens.some(([, type]) => type.includes('range-duration'))).toBe(false);
});

test('ends a nested PROMQL expression at the enclosing EXPLAIN parenthesis', () => {
  const tokens = tokenize('EXPLAIN (PROMQL rate(requests_total[5m])) | LIMIT 10');

  expect(tokens).toContainEqual(['5m', 'token+context-range.token+range-duration+number']);
  expect(tokens).toContainEqual(['LIMIT', 'token+command+keyword']);
});

test.each([
  'sum by (service) (rate(requests_total[5m]))',
  'sort(rate(requests_total[5m]))',
  'rate(requests_total{job=~"api|worker"}[5m])',
])('highlights standalone PromQL tagged as ES|QL (%s)', (query) => {
  const tokens = tokenize(query);

  expect(tokens).toContainEqual(['5m', 'token+context-range.token+range-duration+number']);
});

test.each(['SORT (score)', '| SORT (score)'])('preserves ES|QL command fragments (%s)', (query) => {
  expect(tokenize(query)).toContainEqual(['SORT', 'token+command+keyword']);
});

test.each(['rate(requests_total[5m])', 'PROMQL rate(requests_total[5m]) | LIMIT 10'])(
  'highlights the promql alias exactly like esql (%s)',
  (query) => {
    expect(refractor.highlight(query, 'promql')).toEqual(refractor.highlight(query, 'esql'));
  }
);

test('preserves a PromQL grammar registered by the caller', () => {
  const existing = { function: /rate/ };
  const prism = { languages: { promql: existing } };

  esql(prism);

  expect(prism.languages.promql).toBe(existing);
});

test.each(['MV_COUNT(a) > 1', 'ABS(x)', 'field IN (1, 2)', 'x > 100'])(
  'keeps ES|QL expressions without a command as ES|QL (%s)',
  (query) => {
    // A copy of the grammar skips the PromQL hook and gives plain ES|QL output.
    const plainEsql = { ...refractor.languages.esql };

    expect(refractor.highlight(query, 'esql')).toEqual(refractor.highlight(query, plainEsql));
  }
);

describe('standalone PromQL', () => {
  const languages: Parameters<typeof promql>[0]['languages'] = {};
  promql({ languages });
  const highlightPromql = (query: string) => refractor.highlight(query, languages.promql);

  test.each(['up{job="api"}', '{__name__="up"}', 'sum without (instance) (up)'])(
    'highlights PromQL syntax under both labels (%s)',
    (query) => {
      expect(refractor.highlight(query, 'esql')).toEqual(highlightPromql(query));
      expect(refractor.highlight(query, 'promql')).toEqual(highlightPromql(query));
    }
  );

  test('highlights any expression under the promql label', () => {
    expect(refractor.highlight('up == 1', 'promql')).toEqual(highlightPromql('up == 1'));
  });
});

test('ends PROMQL options at a comparison with a bare metric', () => {
  const tokens = tokenize('PROMQL step=1m up == 0 | LIMIT 1');

  expect(tokens).toContainEqual(['==', 'token+operator']);
  expect(tokens).toContainEqual(['LIMIT', 'token+command+keyword']);
});
