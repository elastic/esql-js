/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the MIT license (the "License"); you may
 * not use this file except in compliance with the License.
 */

import { commandNames } from '@elastic/esql-definitions/commandNames';
import promql from 'refractor/promql';
import type { PrismGlobal } from './types';

const registered = new WeakSet<PrismGlobal>();
const esqlCommandStarts = new Set(commandNames.map((name) => name.split(' ')[0]));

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
const rangeSelector = /\[\d+(?:ms|[smhdwy])/;
const labelMatcher = /\{[A-Za-z_]/;
const labelName = /^[A-Za-z_]/;
const groupingModifier = /^(?:by|without)$/i;

// Range selectors, label matchers and grouping modifiers have no ES|QL meaning.
function isPromqlSyntax(text: string, next: string | undefined): boolean {
  return (
    rangeSelector.test(text) ||
    labelMatcher.test(text) ||
    (text.endsWith('{') && labelName.test(next ?? '')) ||
    (groupingModifier.test(text) && next === '(')
  );
}

function isStandalonePromql(tokens: RegExpExecArray[], language: string | undefined): boolean {
  const first = tokens[0]?.[0];
  if (!first || tokens.some(([text]) => text === '|')) {
    return false;
  }
  // PromQL's sort() function shares its name with an ES|QL command.
  if (esqlCommandStarts.has(first.toUpperCase()) && !(first === 'sort' && tokens[1]?.[0] === '(')) {
    return false;
  }
  // Without a command, the text could also be an ES|QL expression such as ABS(x) > 1.
  return (
    language === 'promql' || tokens.some(([text], i) => isPromqlSyntax(text, tokens[i + 1]?.[0]))
  );
}

function expressionRange(
  tokens: RegExpExecArray[],
  codeLength: number
): [start: number, end: number] | undefined {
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
  // after an assignment starts the named result expression. A second "="
  // makes a PromQL comparison such as `up == 0` instead.
  while (
    optionName.test(text() ?? '') &&
    tokens[cursor + 1]?.[0] === '=' &&
    tokens[cursor + 2]?.[0] !== '='
  ) {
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
  return [start, codeLength];
}

export function registerPromqlHighlighting(prism: PrismGlobal): void {
  if (!prism.hooks || !prism.tokenize || registered.has(prism)) {
    return;
  }
  registered.add(prism);
  const tokenize = prism.tokenize.bind(prism);
  const languages: PrismGlobal['languages'] = {};
  promql({ languages });
  const promqlGrammar = languages.promql;

  prism.hooks.add('after-tokenize', (env) => {
    if (env.grammar !== prism.languages.esql) {
      return;
    }
    const { code, grammar, language } = env;
    const lexemes = [...code.matchAll(lexeme)].filter(([text]) => !trivia.test(text));
    if (isStandalonePromql(lexemes, language)) {
      env.tokens = tokenize(code, promqlGrammar);
      return;
    }

    const range = expressionRange(lexemes, code.length);
    if (!range) {
      return;
    }

    const [start, end] = range;
    const tokens = tokenize(code.slice(0, start), grammar);
    const expression = code.slice(start, end);
    let offset = 0;

    // ES|QL comments and parameter references retain their styling inside PromQL.
    for (const { 0: value, index } of expression.matchAll(lexeme)) {
      if (esqlComment.test(value) || parameter.test(value)) {
        tokens.push(...tokenize(expression.slice(offset, index), promqlGrammar));
        tokens.push(...tokenize(value, grammar));
        offset = index + value.length;
      }
    }

    tokens.push(...tokenize(expression.slice(offset), promqlGrammar));
    tokens.push(...tokenize(code.slice(end), grammar));
    env.tokens = tokens;
  });
}
