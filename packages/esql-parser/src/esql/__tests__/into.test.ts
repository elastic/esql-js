/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import { Walker } from '@elastic/esql-traversal';
import type { ESQLAstIntoCommand, ESQLAstQueryExpression } from '@elastic/esql-types';
import { Parser } from '..';

describe('INTO', () => {
  const getInto = (ast: ESQLAstQueryExpression): ESQLAstIntoCommand =>
    Walker.match(ast, { type: 'command', name: 'into' }) as ESQLAstIntoCommand;

  it('parses a destination index', () => {
    const { root, errors } = Parser.parse('FROM a | into dest');
    const cmd = getInto(root);

    expect(errors).toEqual([]);
    expect(root.commands.map(({ name }) => name)).toEqual(['from', 'into']);
    expect(cmd).toMatchObject({
      type: 'command',
      name: 'into',
      incomplete: false,
      destination: { type: 'source', sourceType: 'index', name: 'dest' },
      args: [{ type: 'source', name: 'dest' }],
    });
    expect(cmd.namedParameters).toBeUndefined();
  });

  it('parses a destination with WITH options', () => {
    const { root, errors } = Parser.parse(
      'FROM logs-* | INTO ip-activity WITH { "collisions": "replace", "refresh": false }'
    );
    const cmd = getInto(root);

    expect(errors).toEqual([]);
    expect(cmd.incomplete).toBe(false);
    expect(cmd.destination).toMatchObject({ name: 'ip-activity' });
    expect(cmd.namedParameters).toMatchObject({
      type: 'map',
      entries: [
        { key: { valueUnquoted: 'collisions' }, value: { valueUnquoted: 'replace' } },
        { key: { valueUnquoted: 'refresh' }, value: { literalType: 'boolean' } },
      ],
    });
    expect(cmd.args).toMatchObject([
      { type: 'source', name: 'ip-activity' },
      { type: 'option', name: 'with', args: [{ type: 'map' }] },
    ]);
  });

  it('parses the full example from the spec', () => {
    const src = `FROM logs-*
| WHERE @timestamp >= ?wm AND destination.ip IS NOT NULL
| STATS activity.last_seen = MAX(@timestamp) BY ip = destination.ip
| EVAL _id = hash(ip)
| INTO ip-activity WITH { "collisions": "replace" }`;
    const { root, errors } = Parser.parse(src);

    expect(errors).toEqual([]);
    expect(root.commands.map(({ name }) => name)).toEqual([
      'from',
      'where',
      'stats',
      'eval',
      'into',
    ]);
  });

  it('parses a quoted destination', () => {
    const { root, errors } = Parser.parse('FROM a | INTO "my-index"');

    expect(errors).toEqual([]);
    expect(getInto(root).destination).toMatchObject({
      name: 'my-index',
      index: { valueUnquoted: 'my-index' },
    });
  });

  it('parses cluster prefix and selector syntactically', () => {
    const { root: withCluster } = Parser.parse('FROM a | INTO remote:idx');
    const { root: withSelector } = Parser.parse('FROM a | INTO idx::data');

    expect(getInto(withCluster).destination).toMatchObject({
      prefix: { valueUnquoted: 'remote' },
      index: { valueUnquoted: 'idx' },
    });
    expect(getInto(withSelector).destination).toMatchObject({
      index: { valueUnquoted: 'idx' },
      selector: { valueUnquoted: 'data' },
    });
  });

  it('parses a single command through Parser.parseCommand', () => {
    const { root, errors } = Parser.parseCommand('INTO dest');

    expect(errors).toEqual([]);
    expect(root).toMatchObject({ type: 'command', name: 'into', destination: { name: 'dest' } });
  });

  it('Walker visits destination and options', () => {
    const { root } = Parser.parse('FROM a | INTO dest WITH {"refresh": true}');
    const visited: string[] = [];

    Walker.walk(getInto(root), {
      visitCommand: (node) => visited.push(`command:${node.name}`),
      visitSource: (node) => visited.push(`source:${node.name}`),
      visitCommandOption: (node) => visited.push(`option:${node.name}`),
      visitMap: () => visited.push('map'),
    });

    expect(visited).toEqual(['command:into', 'source:dest', 'option:with', 'map']);
  });

  it('rejects a list of destinations', () => {
    expect(Parser.parseErrors('FROM a | INTO a, b').length).toBeGreaterThan(0);
  });

  it('marks missing destination incomplete', () => {
    const { root, errors } = Parser.parse('FROM a | INTO');
    const cmd = getInto(root);

    expect(errors.length).toBeGreaterThan(0);
    expect(cmd.incomplete).toBe(true);
    expect(cmd.destination).toBeUndefined();
    expect(cmd.args).toEqual([]);
  });

  it('marks missing destination before WITH incomplete', () => {
    const { root, errors } = Parser.parse('FROM a | INTO WITH {"refresh": true}');
    const cmd = getInto(root);

    expect(errors.length).toBeGreaterThan(0);
    expect(cmd.incomplete).toBe(true);
    expect(cmd.destination).toBeUndefined();
  });

  it.each(['FROM a | INTO dest WITH', 'FROM a | INTO dest WITH {}'])(
    'marks incomplete options in %s',
    (src) => {
      const { root } = Parser.parse(src);
      const cmd = getInto(root);

      expect(cmd.destination).toMatchObject({ name: 'dest' });
      expect(cmd.incomplete).toBe(true);
    }
  );
});
