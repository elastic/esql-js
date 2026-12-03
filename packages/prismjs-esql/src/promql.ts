/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the MIT license (the "License"); you may
 * not use this file except in compliance with the License.
 */

import promql from 'refractor/promql';
import type { PrismGlobal, PrismLanguageDefinition } from './types';

/**
 * The PROMQL command embeds a PromQL query in ES|QL. Prism tokenizes with
 * regular expressions and has no lexer modes, so this module ports the part of
 * the ES|QL grammar in `@elastic/esql-grammar` that finds the query:
 *
 * - `lexer/Promql.g4`: the PROMQL keyword pushes PROMQL_MODE, a pipe or an
 *   unmatched `)` pops it;
 * - `parser/Promql.g4`: `promqlCommand` separates the parameters from the
 *   query.
 *
 * Token rules keep the grammar's names and, like ANTLR, take the longest match
 * with ties going to the earlier rule. Nested multiline comments are not
 * supported, as in the esql Prism grammar.
 */

/** refractor's PromQL grammar, loaded without registering it on a Prism instance. */
export const promqlGrammar: PrismLanguageDefinition = (() => {
  const languages: PrismGlobal['languages'] = {};
  promql({ languages });
  const grammar = languages.promql;
  // refractor only treats a `#` at the start of a line as a comment. In PromQL
  // any `#` outside a string starts a comment, so skip the code and strings
  // before it on the same line.
  grammar.comment = {
    pattern: /^((?:[^#"'`\r\n]|"(?:\\.|[^\\"\r\n])*"|'(?:\\.|[^\\'\r\n])*'|`[^`\r\n]*`)*)#.*/m,
    lookbehind: true,
  };
  return grammar;
})();

type Rules = Record<string, RegExp>;

interface Token {
  type: string;
  text: string;
  index: number;
}

const hiddenRules = {
  LINE_COMMENT: /\/\/[^\r\n]*(?:\r?\n)?/y,
  MULTILINE_COMMENT: /\/\*[\s\S]*?\*\//y,
  WS: /[ \r\n\t]+/y,
};
const hidden = new Set(Object.keys(hiddenRules));

const quotedRules = {
  QUOTED_IDENTIFIER: /`(?:[^`]|``)*`/y,
  QUOTED_STRING: /"""[^\r\n]*?""""{0,2}|"(?:\\[tnr"\\]|[^\r\n"\\])*"/y,
};

const UNQUOTED_IDENTIFIER = /[a-z][a-z0-9_]*|[_@][a-z0-9_]+/iy;

// The subset of DEFAULT_MODE that is needed to find where PROMQL_MODE starts.
// Command keywords are lexed in DEFAULT_MODE, which is active at the start of
// the query and after a pipe, a semicolon or a subquery parenthesis.
const defaultMode: Rules = {
  PROMQL: /promql/iy,
  UNQUOTED_IDENTIFIER,
  ...quotedRules,
  ...hiddenRules,
  PIPE: /\|/y,
  SEMICOLON: /;/y,
  LP: /\(/y,
};
const commandPosition = new Set(['PIPE', 'SEMICOLON', 'LP']);

// PROMQL_MODE in lexer/Promql.g4.
const promqlMode: Rules = {
  UNQUOTED_IDENTIFIER,
  QUOTED_IDENTIFIER: quotedRules.QUOTED_IDENTIFIER,
  ASSIGN: /=/y,
  NAMED_OR_POSITIONAL_PARAM: /\?(?:[a-z_][a-z0-9_]*|[0-9]+)/iy,
  UNQUOTED_SOURCE: /(?:[^:"=|,[\]/() \t\r\n]|\/[^*/])+/y,
  QUOTED_STRING: quotedRules.QUOTED_STRING,
  COLON: /:/y,
  CAST_OP: /::/y,
  COMMA: /,/y,
  PIPE: /\|/y,
  LP: /\(/y,
  RP: /\)/y,
  ...hiddenRules,
  PROMQL_QUERY_COMMENT: /#[^\r\n]*(?:\r?\n)?/y,
  PROMQL_SINGLE_QUOTED_STRING: /'(?:\\[\s\S]|[^\\'])*'/y,
  PROMQL_OTHER_QUERY_CONTENT: /[^|()"'`#\r\n ]/y,
};

function nextToken(rules: Rules, code: string, index: number): Token {
  // A character that no rule matches is skipped, like an ANTLR token
  // recognition error.
  let token: Token = { type: 'ERROR', text: code[index], index };
  let length = 0;
  for (const [type, pattern] of Object.entries(rules)) {
    pattern.lastIndex = index;
    const text = pattern.exec(code)?.[0];
    if (text && text.length > length) {
      token = { type, text, index };
      length = text.length;
    }
  }
  return token;
}

/** Lexes PROMQL_MODE from `index` up to the token that pops the mode. */
function lexPromqlMode(code: string, index: number): Token[] {
  const tokens: Token[] = [];
  let depth = 0;
  while (index < code.length) {
    const token = nextToken(promqlMode, code, index);
    if (token.type === 'PIPE' || (token.type === 'RP' && depth === 0)) {
      break;
    }
    if (token.type === 'LP') {
      depth++;
    } else if (token.type === 'RP') {
      depth--;
    }
    tokens.push(token);
    index += token.text.length;
  }
  return tokens;
}

const paramName = new Set([
  'UNQUOTED_IDENTIFIER',
  'QUOTED_IDENTIFIER',
  'QUOTED_STRING',
  'NAMED_OR_POSITIONAL_PARAM',
]);
const valueName = new Set(['UNQUOTED_IDENTIFIER', 'QUOTED_IDENTIFIER']);
const indexString = new Set(['UNQUOTED_IDENTIFIER', 'UNQUOTED_SOURCE']);

/** promqlIndexPattern; returns the position after it, or -1. */
function indexPattern(tokens: Token[], i: number): number {
  if (tokens[i]?.type === 'QUOTED_STRING') {
    return i + 1;
  }
  if (!indexString.has(tokens[i]?.type)) {
    return -1;
  }
  const separator = tokens[i + 1]?.type;
  if ((separator === 'COLON' || separator === 'CAST_OP') && indexString.has(tokens[i + 2]?.type)) {
    return i + 3;
  }
  return i + 1;
}

/** promqlParamValue; returns the position after it, or -1. */
function paramValue(tokens: Token[], i: number): number {
  const type = tokens[i]?.type;
  if (type === 'QUOTED_IDENTIFIER' || type === 'NAMED_OR_POSITIONAL_PARAM') {
    return i + 1;
  }
  let end = indexPattern(tokens, i);
  while (end !== -1 && tokens[end]?.type === 'COMMA') {
    const next = indexPattern(tokens, end + 1);
    if (next === -1) {
      break;
    }
    end = next;
  }
  return end;
}

/**
 * promqlCommand: `PROMQL promqlParam* (valueName ASSIGN)? query`. Returns the
 * index of the first query token, or -1 when there is no query.
 */
function queryStart(mode: Token[]): number {
  const tokens = mode.filter(({ type }) => !hidden.has(type));
  let i = 0;
  while (paramName.has(tokens[i]?.type) && tokens[i + 1]?.type === 'ASSIGN') {
    const end = paramValue(tokens, i + 2);
    if (end === -1) {
      break;
    }
    i = end;
  }
  if (
    valueName.has(tokens[i]?.type) &&
    tokens[i + 1]?.type === 'ASSIGN' &&
    tokens[i + 2]?.type === 'LP'
  ) {
    i += 2;
  }
  return tokens[i]?.index ?? -1;
}

// ES|QL comments and parameters keep their ES|QL styling inside the query.
const esqlInQuery = new Set(['LINE_COMMENT', 'MULTILINE_COMMENT', 'NAMED_OR_POSITIONAL_PARAM']);

/** Returns the `[start, end)` ranges of `code` to highlight as PromQL. */
function promqlRanges(code: string): Array<[start: number, end: number]> {
  const ranges: Array<[number, number]> = [];
  let index = 0;
  let atCommand = true;
  while (index < code.length) {
    const token = nextToken(defaultMode, code, index);
    index += token.text.length;
    if (hidden.has(token.type)) {
      continue;
    }
    if (token.type !== 'PROMQL' || !atCommand) {
      atCommand = commandPosition.has(token.type);
      continue;
    }

    const mode = lexPromqlMode(code, index);
    const start = queryStart(mode);
    let rangeStart = start;
    for (const { type, text, index: tokenIndex } of mode) {
      if (tokenIndex >= start && esqlInQuery.has(type)) {
        ranges.push([rangeStart, tokenIndex]);
        rangeStart = tokenIndex + text.length;
      }
    }
    const last = mode.at(-1);
    index = last ? last.index + last.text.length : index;
    if (start !== -1) {
      ranges.push([rangeStart, index]);
    }
    atCommand = false;
  }
  return ranges.filter(([start, end]) => start < end);
}

const registered = new WeakSet<PrismGlobal>();

/** Highlights the query of the PROMQL command in esql code with the PromQL grammar. */
export function highlightPromqlCommand(prism: PrismGlobal): void {
  if (!prism.hooks || !prism.tokenize || registered.has(prism)) {
    return;
  }
  registered.add(prism);
  const tokenize = prism.tokenize.bind(prism);

  prism.hooks.add('after-tokenize', (env) => {
    if (env.grammar !== prism.languages.esql) {
      return;
    }
    const { code, grammar } = env;
    const ranges = promqlRanges(code);
    if (ranges.length === 0) {
      return;
    }

    const tokens: unknown[] = [];
    let offset = 0;
    for (const [start, end] of ranges) {
      tokens.push(...tokenize(code.slice(offset, start), grammar));
      tokens.push(...tokenize(code.slice(start, end), promqlGrammar));
      offset = end;
    }
    tokens.push(...tokenize(code.slice(offset), grammar));
    env.tokens = tokens;
  });
}
