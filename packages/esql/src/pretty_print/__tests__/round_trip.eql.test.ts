/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import { Parser } from '../../parser';
import { BasicPrettyPrinter, WrappingPrettyPrinter } from '..';

describe('EQL formatting', () => {
  it.each([
    'EQL logs "process where true"',
    'EQL logs-*, other "any where true"',
    'EQL "my-index" "any where true"',
    'EQL logs ?query',
    'EQL remote:logs::data "any where true" METADATA _id, _index',
    'EQL logs, other "any where true" METADATA _id WITH {"size": 10}',
    'EQL logs "any where true" | KEEP @timestamp | LIMIT 10',
    'FROM a, (EQL logs "any where true" | LIMIT 1)',
  ])('round-trips %s', (src) => {
    const { root, errors } = Parser.parse(src);

    expect(errors).toEqual([]);
    expect(BasicPrettyPrinter.query(root)).toBe(src);
    expect(WrappingPrettyPrinter.print(root)).toBe(src);
  });

  it('normalizes keyword casing', () => {
    const { root } = Parser.parse('eql logs, other "any where true" metadata _id with {"size": 1}');

    expect(BasicPrettyPrinter.query(root)).toBe(
      'EQL logs, other "any where true" METADATA _id WITH {"size": 1}'
    );
  });

  it('prints a triple-quoted query as an escaped string', () => {
    const { root } = Parser.parse('EQL logs """process where process.name == "cmd.exe" """');
    const text = BasicPrettyPrinter.query(root);

    expect(text).toBe('EQL logs "process where process.name == \\"cmd.exe\\" "');
    expect(Parser.parse(text).root.commands[0]).toMatchObject({
      query: { valueUnquoted: 'process where process.name == "cmd.exe" ' },
    });
  });

  it('wraps long source lists without a comma before the query', () => {
    const src = `EQL ${Array.from({ length: 8 }, (_, i) => `index-number-${i}`).join(', ')} "any where true"`;
    const { root, errors } = Parser.parse(src);
    const text = WrappingPrettyPrinter.print(root);

    expect(errors).toEqual([]);
    expect(text).toContain('index-number-7\n');
    expect(text).not.toMatch(/,\s*"any where true"/);
    expect(Parser.parse(text).errors).toEqual([]);
  });

  it('keeps commas between sources when the query is missing', () => {
    const { root } = Parser.parse('EQL a, b');

    expect(BasicPrettyPrinter.query(root)).toBe('EQL a, b');
  });
});
