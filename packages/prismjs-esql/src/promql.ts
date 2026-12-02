/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the MIT license (the "License"); you may
 * not use this file except in compliance with the License.
 */

import type { PrismLanguageDefinition, PrismTokenizerRule } from './types';

const doubleQuoted = String.raw`"(?:\\[\s\S]|[^"\\])*"`;
const singleQuoted = String.raw`'(?:\\[\s\S]|[^'\\])*'`;
const backtickQuoted = /`(?:[^`]|``)*`/.source;
const esqlComment = /\/\/[^\r\n]*|\/\*[\s\S]*?\*\//.source;
const trivia = String.raw`(?:\s|(?:${esqlComment}))*`;
const quoted = String.raw`(?:${doubleQuoted}|${singleQuoted}|${backtickQuoted})`;
const optionName = String.raw`(?:\??\w+|${doubleQuoted}|${backtickQuoted})`;
const assignment = String.raw`${optionName}${trivia}=${trivia}`;
const optionValue = String.raw`(?:${quoted}|[^\s,()|;"'\x60#=]+)`;
const options = String.raw`(?:${assignment}${optionValue}(?:${trivia},${trivia}${optionValue})*${trivia})*`;

// Quotes and comments can contain pipes. Only an unquoted, uncommented pipe
// returns the highlighter to ES|QL.
const commandBody = String.raw`(?:${quoted}|(?:${esqlComment})|#[^\r\n]*|\/(?![/*])|[^|"'\x60/#;])*`;

export function embeddedPromql(
  esql: PrismLanguageDefinition,
  promql: PrismLanguageDefinition
): PrismTokenizerRule {
  const labels = promql['context-labels'];
  const expression: PrismLanguageDefinition = {
    variable: /\?\w*/,
    ...promql,
    comment: { pattern: new RegExp(String.raw`#[^\r\n]*|${esqlComment}`), greedy: true },
    string: { pattern: new RegExp(quoted), greedy: true },
  };

  if (labels && 'inside' in labels) {
    expression['context-labels'] = {
      ...labels,
      pattern: new RegExp(String.raw`\{(?:${quoted}|[^{}"'\x60])*\}`),
      greedy: true,
    };
  }

  return {
    pattern: new RegExp(String.raw`((?:^|;)${trivia})PROMQL\b(?=\s|\(|\/|$)${commandBody}`, 'i'),
    lookbehind: true,
    greedy: true,
    inside: {
      'promql-expression': {
        // Skip command options and the optional result assignment before the expression.
        pattern: new RegExp(
          String.raw`(^PROMQL\b${trivia}${options}(?:${assignment}(?=\())?)[\s\S]*`,
          'i'
        ),
        lookbehind: true,
        inside: expression,
      },
      ...esql,
    },
  };
}
