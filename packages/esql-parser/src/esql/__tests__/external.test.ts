/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import { EsqlQuery } from './query';
import { Walker } from '@elastic/esql-traversal';
import type { ESQLAstExternalCommand, ESQLAstQueryExpression } from '@elastic/esql-types';

describe('EXTERNAL', () => {
  const getExternal = (ast: ESQLAstQueryExpression): ESQLAstExternalCommand =>
    Walker.match(ast, { type: 'command', name: 'external' }) as ESQLAstExternalCommand;

  it('parses a string source', () => {
    const { ast, errors } = EsqlQuery.fromSrc('EXTERNAL "s3://bucket/file.parquet"');
    const cmd = getExternal(ast);

    expect(errors).toHaveLength(0);
    expect(ast.commands).toHaveLength(1);
    expect(cmd).toMatchObject({
      type: 'command',
      name: 'external',
      incomplete: false,
      source: { type: 'literal', valueUnquoted: 's3://bucket/file.parquet' },
    });
    expect(cmd.args).toHaveLength(1);
  });

  it('keeps following commands', () => {
    const { ast, errors } = EsqlQuery.fromSrc('EXTERNAL "s3://b/f" | LIMIT 10');

    expect(errors).toHaveLength(0);
    expect(ast.commands.map((c) => c.name)).toEqual(['external', 'limit']);
  });

  it('parses a parameter source', () => {
    const { ast, errors } = EsqlQuery.fromSrc('EXTERNAL ?src');
    const cmd = getExternal(ast);

    expect(errors).toHaveLength(0);
    expect(cmd.source).toMatchObject({ type: 'literal', literalType: 'param' });
  });

  it('parses the WITH map', () => {
    const { ast, errors } = EsqlQuery.fromSrc('EXTERNAL "s3://b/f" WITH { "format": "parquet" }');
    const cmd = getExternal(ast);

    expect(errors).toHaveLength(0);
    expect(cmd.incomplete).toBe(false);
    expect(cmd.namedParameters).toMatchObject({ type: 'map' });
    expect(cmd.args).toHaveLength(2);
    expect(cmd.args[1]).toMatchObject({ type: 'option', name: 'with' });
  });
});
