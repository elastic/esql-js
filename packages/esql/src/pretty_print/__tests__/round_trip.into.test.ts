/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import { Parser } from '../../parser';
import { BasicPrettyPrinter, WrappingPrettyPrinter } from '..';

describe('INTO formatting', () => {
  it.each([
    'FROM logs | INTO dest',
    'FROM logs | INTO "my-index"',
    'FROM logs | INTO ip-activity WITH {"collisions": "replace"}',
    'FROM logs | INTO dest WITH {"refresh": FALSE, "keep_going": TRUE}',
  ])('round-trips %s', (src) => {
    const { root, errors } = Parser.parse(src);

    expect(errors).toEqual([]);
    expect(BasicPrettyPrinter.query(root)).toBe(src);
    expect(WrappingPrettyPrinter.print(root)).toBe(src);
  });

  it('normalizes keyword casing', () => {
    const { root } = Parser.parse('from logs | into dest with {"refresh": true}');

    expect(BasicPrettyPrinter.query(root)).toBe('FROM logs | INTO dest WITH {"refresh": TRUE}');
  });
});
