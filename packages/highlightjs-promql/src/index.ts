/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the MIT license (the "License"); you may
 * not use this file except in compliance with the License.
 */

import type { HLJSApi, Language, Mode } from 'highlight.js';

export const promqlModes = (hljs: HLJSApi, hostModes: Mode[] = []): Mode[] => {
  const strings = [
    hljs.QUOTE_STRING_MODE,
    hljs.APOS_STRING_MODE,
    { scope: 'string', begin: /`/, end: /`/ },
  ];
  const labels = [
    ...hostModes,
    ...strings,
    hljs.HASH_COMMENT_MODE,
    { scope: 'attr', match: /[a-z_][\w.]*/i },
  ];
  const numbers: Mode[] = [
    { scope: 'number', match: /\b(?:\d+(?:ms|[smhdwy]))+\b/ },
    {
      scope: 'number',
      match:
        /(?:\b0x_?[0-9a-f](?:_?[0-9a-f])*|(?:\b\d(?:_?\d)*(?:\.(?:\d(?:_?\d)*)?)?|\.\d(?:_?\d)*)(?:e[+-]?\d(?:_?\d)*)?)(?!\w)/i,
    },
  ];

  return [
    ...hostModes,
    hljs.HASH_COMMENT_MODE,
    ...strings,
    { begin: /\{/, end: /\}/, contains: labels },
    {
      begin: [/\b(?:by|without|on|ignoring|group_left|group_right)\b/, /\s*\(/],
      beginScope: { 1: 'keyword' },
      end: /\)/,
      contains: labels,
    },
    {
      begin: /\[/,
      end: /\]/,
      contains: [...hostModes, ...numbers, hljs.HASH_COMMENT_MODE],
    },
    {
      scope: 'keyword',
      match: /\b(?:and|or|unless|atan2|bool|offset|group_left|group_right)(?![\w:.])/,
    },
    { scope: 'literal', match: /\b(?:inf|nan)(?![\w:.])/ },
    {
      scope: 'title.function',
      match: /[a-z_]\w*(?=\s*\(|\s+(?:by|without)\s*\()/,
    },
    ...numbers,
    // Consume the whole metric name, including recording-rule and dotted names such as job:by:rate.
    { match: /[a-z_:][\w:.]*/ },
  ];
};

export const promql = (hljs: HLJSApi): Language => ({
  name: 'PromQL',
  disableAutodetect: true,
  case_insensitive: true,
  contains: promqlModes(hljs),
});

export default promql;
