/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

// DO NOT MODIFY THIS FILE BY HAND. IT IS GENERATED FROM `elasticsearch/` BY
// `pnpm --filter @elastic/esql-definitions generate`.

import type { ImplicitUnionCastList } from '../definition_types';

export const implicitUnionCasts: ImplicitUnionCastList = [
  {
    function: 'absent',
    inputType: 'aggregate_metric_double',
    unionType: 'integer',
  },
  {
    function: 'absent_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'integer',
  },
  {
    function: 'avg',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'avg_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'changes',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'count',
    inputType: 'aggregate_metric_double',
    unionType: 'integer',
  },
  {
    function: 'count_distinct',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'count_distinct_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'count_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'integer',
  },
  {
    function: 'delta',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'deriv',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'first_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'idelta',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'last_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'max',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'max_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'median',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'median_absolute_deviation',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'min',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'min_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'percentile',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'percentile_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'present',
    inputType: 'aggregate_metric_double',
    unionType: 'integer',
  },
  {
    function: 'present_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'integer',
  },
  {
    function: 'sample',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'std_dev',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'stddev_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'sum',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'sum_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'values',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'variance',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'variance_over_time',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'equals',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'greater_than',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'greater_than_or_equal',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'less_than',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'less_than_or_equal',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
  {
    function: 'not_equals',
    inputType: 'aggregate_metric_double',
    unionType: 'double',
  },
];
