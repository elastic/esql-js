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

test('keeps pipes and hashes inside strings and matches the complete duration', () => {
  const html = hljs.highlight("rate(up{on=~'api|#web'}[250ms])", { language: 'promql' }).value;
  expect(html).toContain('<span class="hljs-number">250ms</span>');
  expect(html).toContain('<span class="hljs-attr">on</span>');
  expect(html).not.toContain('hljs-comment');
});
