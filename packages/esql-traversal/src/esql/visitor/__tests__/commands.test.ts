/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import { Builder } from '@elastic/esql-ast';
import * as fixtures from './fixtures_commands';
import { Visitor } from '../index';

test('"visitCommand" captures all non-captured commands', () => {
  const ast = fixtures.fromStatsLimit().commands;
  const visitor = new Visitor()
    .on('visitStatsCommand', (ctx) => {
      return '<STATS>';
    })
    .on('visitCommand', (ctx) => {
      return `${ctx.name()}`;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].join(' | ');
    });
  const text = visitor.visitQuery(ast);

  expect(text).toBe('FROM | <STATS> | LIMIT');
});

test('can visit JOIN command', () => {
  const ast = fixtures.fromStatsJoinLimit().commands;
  const visitor = new Visitor()
    .on('visitJoinCommand', (ctx) => {
      return `JOIN[type = ${ctx.node.commandType}]`;
    })
    .on('visitCommand', (ctx) => {
      return `${ctx.name()}`;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].join(' | ');
    });
  const text = visitor.visitQuery(ast);

  expect(text).toBe('FROM | STATS | JOIN[type = right] | LIMIT');
});

test('can visit JOIN command arguments', () => {
  const ast = fixtures.fromStatsJoinLimit().commands;
  const visitor = new Visitor()
    .on('visitFunctionCallExpression', (ctx) => {
      if (ctx.node.subtype === 'binary-expression') {
        return ctx.node.name;
      } else {
        return null;
      }
    })
    .on('visitExpression', (ctx) => {
      return null;
    })
    .on('visitJoinCommand', (ctx) => {
      return [...ctx.visitArgs()];
    })
    .on('visitCommand', (ctx) => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()];
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list).toMatchObject([]);
});

test('can visit JOIN ON option', () => {
  const ast = fixtures.fromStatsJoinLimit().commands;
  const visitor = new Visitor()
    .on('visitColumnExpression', (ctx) => {
      return ctx.node.name;
    })
    .on('visitExpression', (ctx) => {
      return null;
    })
    .on('visitCommandOption', (ctx) => {
      return [...ctx.visitArguments()].flat();
    })
    .on('visitJoinCommand', (ctx) => {
      return [...ctx.visitOptions()].flat();
    })
    .on('visitCommand', (ctx) => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list).toMatchObject(['xyz']);
});

test('can visit CHANGE_POINT command', () => {
  const ast = fixtures.fromChangePoint().commands;
  const visitor = new Visitor()
    .on('visitExpression', (ctx) => {
      return null;
    })
    .on('visitChangePointCommand', (ctx) => {
      return 'CHANGE_POINT';
    })
    .on('visitCommand', (ctx) => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list).toEqual(['CHANGE_POINT']);
});

test('can visit REGISTERED_DOMAIN command', () => {
  const ast = fixtures.fromRegisteredDomain().commands;
  const visitor = new Visitor()
    .on('visitExpression', () => {
      return null;
    })
    .on('visitRegisteredDomainCommand', () => {
      return 'REGISTERED_DOMAIN';
    })
    .on('visitCommand', () => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list).toEqual(['REGISTERED_DOMAIN']);
});

test('can visit IP_LOCATION command', () => {
  const ast = fixtures.fromIpLocation().commands;
  const visitor = new Visitor()
    .on('visitExpression', () => {
      return null;
    })
    .on('visitIpLocationCommand', () => {
      return 'IP_LOCATION';
    })
    .on('visitCommand', () => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list).toEqual(['IP_LOCATION']);
});

test('can visit RERANK command', () => {
  const ast = fixtures.fromRerankLimit().commands;

  const visitor = new Visitor()
    .on('visitLiteralExpression', (ctx) => {
      if (ctx.node.literalType === 'keyword') {
        return ctx.node.value;
      }
      return null;
    })
    .on('visitMapExpression', (ctx) => {
      return [...ctx.visitEntries(null)].flat();
    })
    .on('visitMapEntryExpression', (ctx) => {
      return [ctx.visitKey(null), ctx.visitValue(null)];
    })
    .on('visitFunctionCallExpression', (ctx) => {
      if (ctx.node.subtype === 'binary-expression' && ctx.node.name === '=') {
        const results = ['FIELD_ASSIGNMENT'];
        results.push(...[...ctx.visitArguments(null)].flat());
        return results;
      }

      if (ctx.node.name === 'x') {
        return 'X';
      }

      return null;
    })
    .on('visitExpression', () => {
      return null;
    })
    .on('visitCommandOption', (ctx) => {
      if (ctx.node.name === 'on') {
        return [...ctx.visitArguments()].flat();
      }

      if (ctx.node.name === 'with') {
        return [...ctx.visitArguments()].flat();
      }

      return null;
    })
    .on('visitRerankCommand', (ctx) => {
      return [...ctx.visitOptions()].flat();
    })
    .on('visitCommand', () => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list.filter((item) => item === 'FIELD_ASSIGNMENT')).toHaveLength(2);
  expect(list.filter((item) => item === 'X')).toHaveLength(2);

  expect(list).toContain('"inferenceId"');
  expect(list).toContain('"rerankerInferenceId"');
  expect(list).toContain('"scoreColumn"');
  expect(list).toContain('"rerank_score"');
});

test('can visit COMPLETION command', () => {
  const ast = fixtures.fromCompletion().commands;
  const visitor = new Visitor()
    .on('visitExpression', (ctx) => {
      return null;
    })
    .on('visitCompletionCommand', (ctx) => {
      return 'COMPLETION';
    })
    .on('visitCommand', (ctx) => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list).toEqual(['COMPLETION']);
});

test('can visit URI_PARTS command', () => {
  const ast = fixtures.fromUriParts().commands;
  const visitor = new Visitor()
    .on('visitExpression', (ctx) => {
      return null;
    })
    .on('visitUriPartsCommand', (ctx) => {
      return 'URI_PARTS';
    })
    .on('visitCommand', (ctx) => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list).toEqual(['URI_PARTS']);
});

test('can visit MMR command', () => {
  const ast = fixtures.fromMmr().commands;
  const visitor = new Visitor()
    .on('visitLiteralExpression', (ctx) => {
      return ctx.node.value;
    })
    .on('visitMapExpression', (ctx) => {
      return [...ctx.visitEntries(null)].flat();
    })
    .on('visitMapEntryExpression', (ctx) => {
      return [ctx.visitKey(null), ctx.visitValue(null)];
    })
    .on('visitListLiteralExpression', (ctx) => {
      return [...ctx.visitElements(null)].flat();
    })
    .on('visitInlineCastExpression', (ctx) => {
      return [ctx.node.castType, ctx.visitValue(null)];
    })
    .on('visitColumnExpression', (ctx) => {
      return ctx.node.name;
    })
    .on('visitCommandOption', (ctx) => {
      return [...ctx.visitArguments(null)].flat();
    })
    .on('visitMmrCommand', (ctx) => {
      return [...ctx.visitArgs(null), ...ctx.visitOptions()].flat();
    })
    .on('visitExpression', () => {
      return null;
    })
    .on('visitCommand', () => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list).toContain('dense_vector');
  expect(list).toContain(0.5);
  expect(list).toContain(0.4);
  expect(list).toContain(0.3);
  expect(list).toContain(0.2);
  expect(list).toContain('genre');
  expect(list).toContain(10);
  expect(list).toContain('"lambda"');
  expect(list).toContain(0.5);
});

test('can visit FROM command with complex subqueries', () => {
  const ast = fixtures.fromSubqueries().commands;
  const visitor = new Visitor()
    .on('visitParensExpression', () => {
      return 'SUBQUERY';
    })
    .on('visitExpression', () => {
      return null;
    })
    .on('visitFromCommand', (ctx) => {
      return [...ctx.visitArguments()];
    })
    .on('visitCommand', (ctx) => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list).toEqual(['SUBQUERY', 'SUBQUERY']);
});

test('can visit TS_COLLAPSE command via specific visitor', () => {
  const ast = Builder.expression.query([
    Builder.command({ name: 'ts' }),
    Builder.command({ name: 'ts_collapse' }),
  ]).commands;
  const visitor = new Visitor()
    .on('visitTsCollapseCommand', () => 'TS_COLLAPSE')
    .on('visitCommand', (ctx) => ctx.name())
    .on('visitQuery', (ctx) => [...ctx.visitCommands()].join(' | '));

  expect(visitor.visitQuery(ast)).toBe('TS | TS_COLLAPSE');
});

test('can visit DEDUP command via specific visitor', () => {
  const ast = fixtures.fromDedupLimit().commands;
  const visitor = new Visitor()
    .on('visitDedupCommand', () => {
      return 'DEDUP';
    })
    .on('visitCommand', (ctx) => {
      return ctx.name();
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].join(' | ');
    });
  const text = visitor.visitQuery(ast);

  expect(text).toBe('FROM | DEDUP | LIMIT');
});

test('"visitCommand" captures DEDUP when visitDedupCommand is not registered', () => {
  const ast = fixtures.fromDedup().commands;
  const visitor = new Visitor()
    .on('visitCommand', (ctx) => {
      return ctx.name();
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].join(' | ');
    });
  const text = visitor.visitQuery(ast);

  expect(text).toBe('FROM | DEDUP');
});

test('can visit DESCRIBE via specific and generic visitors', () => {
  const ast = Builder.expression.query([
    Builder.command({ name: 'from' }),
    Builder.command({ name: 'describe' }),
  ]).commands;
  const genericVisitor = new Visitor()
    .on('visitCommand', (ctx) => ctx.name())
    .on('visitQuery', (ctx) => [...ctx.visitCommands()].join(' | '));
  const specificVisitor = new Visitor()
    .on('visitDescribeCommand', (ctx, prefix: string) => prefix + ctx.node.name)
    .on('visitCommand', (ctx, prefix: string) => prefix + ctx.name())
    .on('visitQuery', (ctx) => [...ctx.visitCommands('visit:')].join(' | '));

  expect(genericVisitor.visitQuery(ast)).toBe('FROM | DESCRIBE');
  expect(specificVisitor.visitQuery(ast)).toBe('visit:FROM | visit:describe');
});

test('can visit DENSE_VECTOR command via specific visitor', () => {
  const ast = fixtures.fromDenseVector().commands;
  const visitor = new Visitor()
    .on('visitDenseVectorCommand', (ctx) => {
      return `DENSE_VECTOR[fields = ${ctx.node.fields.length}]`;
    })
    .on('visitCommand', (ctx) => {
      return ctx.name();
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].join(' | ');
    });
  const text = visitor.visitQuery(ast);

  expect(text).toBe('FROM | DENSE_VECTOR[fields = 2] | LIMIT');
});

test('"visitCommand" captures DENSE_VECTOR when visitDenseVectorCommand is not registered', () => {
  const ast = fixtures.fromDenseVector().commands;
  const visitor = new Visitor()
    .on('visitCommand', (ctx) => {
      return ctx.name();
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].join(' | ');
    });
  const text = visitor.visitQuery(ast);

  expect(text).toBe('FROM | DENSE_VECTOR | LIMIT');
});

test('can visit DENSE_VECTOR fields and named parameters', () => {
  const ast = fixtures.fromDenseVector().commands;
  const visitor = new Visitor()
    .on('visitLiteralExpression', (ctx) => {
      return ctx.node.value;
    })
    .on('visitMapExpression', (ctx) => {
      return [...ctx.visitEntries(null)].flat();
    })
    .on('visitMapEntryExpression', (ctx) => {
      return [ctx.visitKey(null), ctx.visitValue(null)];
    })
    .on('visitColumnExpression', (ctx) => {
      return ctx.node.name;
    })
    .on('visitCommandOption', (ctx) => {
      return [...ctx.visitArguments(null)].flat();
    })
    .on('visitDenseVectorCommand', (ctx) => {
      return [...ctx.visitArgs(null), ...ctx.visitOptions()].flat();
    })
    .on('visitExpression', () => {
      return null;
    })
    .on('visitCommand', () => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor.visitQuery(ast).flat().filter(Boolean);

  expect(list).toContain('vec_a');
  expect(list).toContain('vec_b');
  expect(list).toContain('"dims"');
  expect(list).toContain(128);
});

test('can visit FILLNULL command via specific visitor', () => {
  const ast = fixtures.fromFillNull().commands;
  const visitor = new Visitor()
    .on('visitFillNullCommand', (ctx) => {
      return `FILLNULL[fields = ${ctx.node.fields.length}]`;
    })
    .on('visitCommand', (ctx) => {
      return ctx.name();
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].join(' | ');
    });
  const text = visitor.visitQuery(ast);

  expect(text).toBe('FROM | FILLNULL[fields = 2] | LIMIT');
});

test('"visitCommand" captures FILLNULL when visitFillNullCommand is not registered', () => {
  const ast = fixtures.fromFillNull().commands;
  const visitor = new Visitor()
    .on('visitCommand', (ctx) => {
      return ctx.name();
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].join(' | ');
    });
  const text = visitor.visitQuery(ast);

  expect(text).toBe('FROM | FILLNULL | LIMIT');
});

test('can visit FILLNULL value and fields', () => {
  const ast = fixtures.fromFillNull().commands;
  const visitor = new Visitor()
    .on('visitLiteralExpression', (ctx) => {
      return ctx.node.value;
    })
    .on('visitColumnExpression', (ctx) => {
      return ctx.node.name;
    })
    .on('visitCommandOption', (ctx) => {
      return [...ctx.visitArguments(null)].flat();
    })
    .on('visitFillNullCommand', (ctx) => {
      return [...ctx.visitArgs(null), ...ctx.visitOptions()].flat();
    })
    .on('visitExpression', () => {
      return null;
    })
    .on('visitCommand', () => {
      return null;
    })
    .on('visitQuery', (ctx) => {
      return [...ctx.visitCommands()].flat();
    });
  const list = visitor
    .visitQuery(ast)
    .flat()
    .filter((x) => x !== null && x !== undefined);

  expect(list).toEqual([0, 'x', 'y*']);
});

test('can visit INTO command via specific visitor', () => {
  const ast = fixtures.fromInto().commands;
  const visitor = new Visitor()
    .on('visitIntoCommand', (ctx) => `INTO[${ctx.node.destination?.name}]`)
    .on('visitCommand', (ctx) => ctx.name())
    .on('visitQuery', (ctx) => [...ctx.visitCommands()].join(' | '));

  expect(visitor.visitQuery(ast)).toBe('FROM | LIMIT | INTO[dest]');
});

test('"visitCommand" captures INTO when visitIntoCommand is not registered', () => {
  const ast = fixtures.fromInto().commands;
  const visitor = new Visitor()
    .on('visitCommand', (ctx) => ctx.name())
    .on('visitQuery', (ctx) => [...ctx.visitCommands()].join(' | '));

  expect(visitor.visitQuery(ast)).toBe('FROM | LIMIT | INTO');
});

test('can visit INTO destination and options', () => {
  const ast = fixtures.fromInto().commands;
  const visitor = new Visitor()
    .on('visitSourceExpression', (ctx) => ctx.node.name)
    .on('visitExpression', () => null)
    .on('visitCommandOption', (ctx) => ctx.node.name)
    .on('visitIntoCommand', (ctx) => [...ctx.visitArgs(), ...ctx.visitOptions()])
    .on('visitCommand', () => null)
    .on('visitQuery', (ctx) => [...ctx.visitCommands()].flat());
  const list = visitor.visitQuery(ast).filter((x) => x !== null && x !== undefined);

  expect(list).toEqual(['dest', 'with']);
});

test('can visit EQL command via specific visitor', () => {
  const ast = fixtures.fromEql().commands;
  const visitor = new Visitor()
    .on('visitEqlCommand', (ctx) => `EQL[${ctx.node.sources.map(({ name }) => name).join(',')}]`)
    .on('visitCommand', (ctx) => ctx.name())
    .on('visitQuery', (ctx) => [...ctx.visitCommands()].join(' | '));

  expect(visitor.visitQuery(ast)).toBe('EQL[logs-*,other] | LIMIT');
});

test('"visitCommand" captures EQL when visitEqlCommand is not registered', () => {
  const ast = fixtures.fromEql().commands;
  const visitor = new Visitor()
    .on('visitCommand', (ctx) => ctx.name())
    .on('visitQuery', (ctx) => [...ctx.visitCommands()].join(' | '));

  expect(visitor.visitQuery(ast)).toBe('EQL | LIMIT');
});

test('can visit EQL sources, query and options', () => {
  const ast = fixtures.fromEql().commands;
  const visitor = new Visitor()
    .on('visitSourceExpression', (ctx) => ctx.node.name)
    .on('visitLiteralExpression', (ctx) => ctx.node.value)
    .on('visitExpression', () => null)
    .on('visitCommandOption', (ctx) => ctx.node.name)
    .on('visitEqlCommand', (ctx) => [...ctx.visitArgs(), ...ctx.visitOptions()])
    .on('visitCommand', () => null)
    .on('visitQuery', (ctx) => [...ctx.visitCommands()].flat());
  const list = visitor.visitQuery(ast).filter((x) => x !== null && x !== undefined);

  expect(list).toEqual(['logs-*', 'other', '"any where true"', 'with']);
});
