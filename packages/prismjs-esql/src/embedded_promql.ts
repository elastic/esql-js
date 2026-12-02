/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the MIT license (the "License"); you may
 * not use this file except in compliance with the License.
 */

import { promql } from './promql';
import type { PrismGlobal } from './types';

const registered = new WeakSet<PrismGlobal>();

// The scan only needs to recognize lexical units that can hide delimiters.
const lexeme = new RegExp(
  [
    /\s+/,
    /\/\/[^\r\n]*|\/\*[\s\S]*?(?:\*\/|$)|#[^\r\n]*/,
    /"""[\s\S]*?(?:"""|$)/,
    /"(?:\\[\s\S]|[^"\\])*(?:"|$)|'(?:\\[\s\S]|[^'\\])*(?:'|$)/,
    /\x60(?:[^\x60]|\x60\x60)*(?:\x60|$)/,
    /\?\w*|[(),;=|]/,
    /(?:\/(?![/*])|[^\s"'\x60/#?(),;=|])+/,
    /[\s\S]/,
  ]
    .map((pattern) => pattern.source)
    .join('|'),
  'g'
);
const esqlComment = /^\/[/*]/;
const trivia = /^(?:\s|\/[/*])/;
const optionName = /^(?:\??\w+$|["\x60])/;
const delimiter = /^[(),;=|]$/;
const parameter = /^\?\w*$/;

function expressionRange(code: string): [start: number, end: number] | undefined {
  if (!/\bpromql\b/i.test(code)) {
    return;
  }

  const tokens = [...code.matchAll(lexeme)].filter(([text]) => !trivia.test(text));
  let cursor = 0;
  const text = () => tokens[cursor]?.[0];

  while (/^(?:set|let)$/i.test(text() ?? '')) {
    do {
      cursor++;
    } while (text() !== undefined && text() !== ';');
    cursor++;
  }

  while (text()?.toLowerCase() === 'explain' && tokens[cursor + 1]?.[0] === '(') {
    cursor += 2;
  }
  if (text()?.toLowerCase() !== 'promql') {
    return;
  }
  cursor++;

  // Options have scalar or comma-separated values. An opening parenthesis
  // after an assignment starts the named result expression.
  while (optionName.test(text() ?? '') && tokens[cursor + 1]?.[0] === '=') {
    cursor += 2;
    const value = text();
    if (value === undefined || delimiter.test(value)) {
      break;
    }

    cursor++;
    while (text() === ',') {
      const next = tokens[cursor + 1]?.[0];
      if (next === undefined || delimiter.test(next)) {
        break;
      }
      cursor += 2;
    }
  }

  const start = tokens[cursor]?.index;
  if (start === undefined) {
    return;
  }

  let parens = 0;
  for (; cursor < tokens.length; cursor++) {
    const { 0: value, index } = tokens[cursor];
    if (value === '|' || value === ';' || (value === ')' && parens === 0)) {
      return start < index ? [start, index] : undefined;
    }
    if (value === '(') {
      parens++;
    } else if (value === ')') {
      parens--;
    }
  }
  return [start, code.length];
}

export function registerEmbeddedPromql(prism: PrismGlobal): void {
  if (!prism.hooks || !prism.tokenize || registered.has(prism)) {
    return;
  }
  registered.add(prism);
  const tokenize = prism.tokenize.bind(prism);
  const languages: PrismGlobal['languages'] = {};
  promql({ languages });

  prism.hooks.add('after-tokenize', (env) => {
    if (env.language !== 'esql' || env.grammar !== prism.languages.esql) {
      return;
    }
    const range = expressionRange(env.code);
    if (!range) {
      return;
    }

    const [start, end] = range;
    const { code, grammar } = env;
    const tokens = tokenize(code.slice(0, start), grammar);
    const expression = code.slice(start, end);
    let offset = 0;

    // ES|QL comments and parameter references retain their styling inside PromQL.
    for (const { 0: value, index } of expression.matchAll(lexeme)) {
      if (esqlComment.test(value) || parameter.test(value)) {
        tokens.push(...tokenize(expression.slice(offset, index), languages.promql));
        tokens.push(...tokenize(value, grammar));
        offset = index + value.length;
      }
    }

    tokens.push(...tokenize(expression.slice(offset), languages.promql));
    tokens.push(...tokenize(code.slice(end), grammar));
    env.tokens = tokens;
  });
}
