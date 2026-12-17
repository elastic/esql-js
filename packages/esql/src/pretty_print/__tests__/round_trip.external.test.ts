/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import { EsqlQuery } from '../../composer/query';
import { qry } from '../../composer/synth/query';
import { BasicPrettyPrinter, WrappingPrettyPrinter } from '..';

describe('EXTERNAL round-trips through the pretty-printer', () => {
  it.each([
    'EXTERNAL "s3://b/f"',
    'EXTERNAL "s3://b/f" | LIMIT 10',
    'EXTERNAL ?src | LIMIT 10',
    'EXTERNAL "s3://b/f" WITH {"format": "parquet"} | LIMIT 10',
  ])('%s', (src) => {
    const { ast, errors } = EsqlQuery.fromSrc(src);

    expect(errors).toHaveLength(0);
    expect(BasicPrettyPrinter.query(ast)).toBe(src);
    expect(WrappingPrettyPrinter.print(ast, { multiline: false })).toBe(src);
  });

  it('is treated as a source command by the qry tag', () => {
    const node = qry`EXTERNAL "s3://b/f" | LIMIT 10`;

    expect(BasicPrettyPrinter.query(node)).toBe('EXTERNAL "s3://b/f" | LIMIT 10');
  });
});
