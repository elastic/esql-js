/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import { Walker } from '@elastic/esql-traversal';
import type { ESQLAstEqlCommand, ESQLAstQueryExpression } from '@elastic/esql-types';
import { Parser } from '..';

describe('EQL', () => {
  const getEql = (ast: ESQLAstQueryExpression): ESQLAstEqlCommand =>
    Walker.match(ast, { type: 'command', name: 'eql' }) as ESQLAstEqlCommand;

  it('parses an index pattern and a query string', () => {
    const { root, errors } = Parser.parse('eql logs "process where true"');
    const cmd = getEql(root);

    expect(errors).toEqual([]);
    expect(root.commands.map(({ name }) => name)).toEqual(['eql']);
    expect(cmd).toMatchObject({
      type: 'command',
      name: 'eql',
      incomplete: false,
      sources: [{ type: 'source', sourceType: 'index', name: 'logs' }],
      query: { type: 'literal', literalType: 'keyword', valueUnquoted: 'process where true' },
      args: [
        { type: 'source', name: 'logs' },
        { type: 'literal', valueUnquoted: 'process where true' },
      ],
    });
    expect(cmd.metadataFields).toBeUndefined();
    expect(cmd.namedParameters).toBeUndefined();
  });

  it('parses multiple index patterns, METADATA and WITH options', () => {
    const { root, errors } = Parser.parse(
      'EQL logs-*, remote:other::data "any where true" METADATA _id, _index WITH {"size": 10}'
    );
    const cmd = getEql(root);

    expect(errors).toEqual([]);
    expect(cmd.incomplete).toBe(false);
    expect(cmd.sources).toMatchObject([
      { name: 'logs-*' },
      {
        name: 'remote:other::data',
        prefix: { valueUnquoted: 'remote' },
        index: { valueUnquoted: 'other' },
        selector: { valueUnquoted: 'data' },
      },
    ]);
    expect(cmd.query).toMatchObject({ valueUnquoted: 'any where true' });
    expect(cmd.metadataFields).toMatchObject([
      { type: 'column', name: '_id' },
      { type: 'column', name: '_index' },
    ]);
    expect(cmd.namedParameters).toMatchObject({
      type: 'map',
      entries: [{ key: { valueUnquoted: 'size' }, value: { literalType: 'integer', value: 10 } }],
    });
    expect(cmd.args).toMatchObject([
      { type: 'source', name: 'logs-*' },
      { type: 'source', name: 'remote:other::data' },
      { type: 'literal', valueUnquoted: 'any where true' },
      { type: 'option', name: 'metadata', args: [{ name: '_id' }, { name: '_index' }] },
      { type: 'option', name: 'with', args: [{ type: 'map' }] },
    ]);
  });

  it('parses a quoted index and a triple-quoted query', () => {
    const { root, errors } = Parser.parse(
      'EQL "my-index" """process where process.name == "cmd.exe" """'
    );
    const cmd = getEql(root);

    expect(errors).toEqual([]);
    expect(cmd.sources).toMatchObject([{ name: 'my-index' }]);
    expect(cmd.query).toMatchObject({ valueUnquoted: 'process where process.name == "cmd.exe" ' });
  });

  it('parses a parameter as the query', () => {
    const { root, errors } = Parser.parse('EQL logs ?query');

    expect(errors).toEqual([]);
    expect(getEql(root).query).toMatchObject({
      type: 'literal',
      literalType: 'param',
      paramType: 'named',
      value: 'query',
    });
  });

  it('parses processing commands after EQL', () => {
    const { root, errors } = Parser.parse('EQL logs "any where true" | KEEP @timestamp | LIMIT 10');

    expect(errors).toEqual([]);
    expect(root.commands.map(({ name }) => name)).toEqual(['eql', 'keep', 'limit']);
  });

  it('parses EQL as a FROM subquery source', () => {
    const { root, errors } = Parser.parse('FROM a, (EQL logs "any where true" | LIMIT 1)');
    const cmd = getEql(root);

    expect(errors).toEqual([]);
    expect(cmd).toMatchObject({ sources: [{ name: 'logs' }], incomplete: false });
  });

  it('parses EQL as a WHERE IN subquery source', () => {
    const { root, errors } = Parser.parse(
      'FROM a | WHERE x IN (EQL logs "any where true" | KEEP x)'
    );
    const cmd = getEql(root);

    expect(errors).toEqual([]);
    expect(cmd).toMatchObject({
      sources: [{ name: 'logs' }],
      query: { valueUnquoted: 'any where true' },
    });
  });

  it('parses a single command through Parser.parseCommand', () => {
    const { root, errors } = Parser.parseCommand('EQL logs "any where true"');

    expect(errors).toEqual([]);
    expect(root).toMatchObject({ type: 'command', name: 'eql', sources: [{ name: 'logs' }] });
  });

  it('Walker visits sources, query and options', () => {
    const { root } = Parser.parse('EQL logs "any where true" METADATA _id WITH {"size": 1}');
    const visited: string[] = [];

    Walker.walk(getEql(root), {
      visitCommand: (node) => visited.push(`command:${node.name}`),
      visitSource: (node) => visited.push(`source:${node.name}`),
      visitLiteral: (node) => {
        if (node.literalType === 'keyword' && node.valueUnquoted === 'any where true') {
          visited.push('query');
        }
      },
      visitCommandOption: (node) => visited.push(`option:${node.name}`),
      visitMap: () => visited.push('map'),
    });

    expect(visited).toEqual([
      'command:eql',
      'source:logs',
      'query',
      'option:metadata',
      'option:with',
      'map',
    ]);
  });

  it('marks a missing index pattern incomplete', () => {
    const { root, errors } = Parser.parse('EQL');
    const cmd = getEql(root);

    expect(errors.length).toBeGreaterThan(0);
    expect(cmd.incomplete).toBe(true);
    expect(cmd.sources).toEqual([]);
    expect(cmd.query).toBeUndefined();
  });

  it.each(['EQL logs', 'EQL logs, '])('marks a missing query incomplete in "%s"', (src) => {
    const { root, errors } = Parser.parse(src);
    const cmd = getEql(root);

    expect(errors.length).toBeGreaterThan(0);
    expect(cmd.incomplete).toBe(true);
    expect(cmd.sources).toMatchObject([{ name: 'logs' }]);
    expect(cmd.query).toBeUndefined();
  });

  it.each(['EQL logs "q" WITH', 'EQL logs "q" WITH {}'])(
    'marks incomplete options in %s',
    (src) => {
      const { root } = Parser.parse(src);
      const cmd = getEql(root);

      expect(cmd.query).toMatchObject({ valueUnquoted: 'q' });
      expect(cmd.incomplete).toBe(true);
    }
  );
});
