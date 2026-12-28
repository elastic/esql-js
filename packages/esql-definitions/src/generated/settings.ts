/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

// DO NOT MODIFY THIS FILE BY HAND. IT IS GENERATED FROM `elasticsearch/` BY
// `pnpm --filter @elastic/esql-definitions generate`.

import type { SettingDefinition } from '../definition_types';

export const settingDefinitions: SettingDefinition[] = [
  {
    name: 'approximation',
    type: [
      'boolean',
      'map_param',
    ],
    description: 'Enables [query approximation](https://www.elastic.co/docs/reference/query-languages/esql/esql-query-approximation) if possible for the query. A boolean value `false` (default) disables query approximation and `true` enables it with default settings. Map values enable query approximation with custom settings.\n\nWhen `approximation` is set in more than one place, for example in the request body and with `SET`, `rows` falls back to the less specific place if the more specific one doesn\'t set it. `confidence_level` always comes from the most specific place, so it resets to `0.90` when that place doesn\'t set it. A `false` value discards the values of the less specific places, so if a more specific place enables approximation again without setting `rows`, `rows` is the system default.\n\n{applies_to}`{"stack": "ga 9.6+", "serverless": "unavailable"}` The default itself is configurable. If a query does not specify a value, the `esql.query.settings.approximation` cluster setting supplies it. If that cluster setting is not configured either, query approximation is off. Enabling it cluster-wide requires an Enterprise license; without one the cluster default does not apply and queries run exactly.',
    serverlessOnly: false,
    preview: false,
    snapshotOnly: false,
    mapParams: '{name=\'rows\', values=[], description=\'Number of sampled rows used for approximating the query. Must be at least 10,000. Null uses the system default.\', type=[integer]}, {name=\'confidence_level\', values=[], description=\'Confidence level of the computed confidence intervals. Default is 0.90. Null disables computing confidence intervals.\', type=[double]}',
  },
  {
    name: 'column_metadata',
    type: [
      'boolean',
    ],
    description: 'When enabled, column metadata is added to the `_query` response as additional `_meta` properties. Defaults to `false`. `_meta.bucket` is added for columns corresponding to the `BUCKET` function and contains bucket interval and unit for queries where it can be determined.\n\n{applies_to}`{"stack": "preview 9.7+", "serverless": "preview"}` Every column also reports what `DESCRIBE` reports about it, other than what the column already reports (its name, type, `original_types` and `suggested_cast`), under the same names: `role`, `field`, `origin`, `metric_type`, `unit`, `interval`, `time_zone` and `description`. Values that are not known are left out, and a value with several entries is a list.\n\n{applies_to}`{"stack": "ga 9.6+", "serverless": "unavailable"}` The default itself is configurable. If a query does not specify a value, the `esql.query.settings.column_metadata` cluster setting supplies it. If that cluster setting is not configured either, the value is `false`.',
    serverlessOnly: false,
    preview: true,
    snapshotOnly: false,
  },
  {
    name: 'exemplars',
    type: [
      'boolean',
      'map_param',
    ],
    description: 'When enabled, the provided `TS ... | STATS` or `PROMQL` query is not executed. Instead, exemplars considered relevant to the query are returned based on heuristics that take the selected metrics and series into account. For details, refer to [Query exemplars](https://www.elastic.co/docs/reference/query-languages/esql/commands/ts#esql-ts-exemplars).',
    serverlessOnly: false,
    preview: true,
    snapshotOnly: false,
    mapParams: '{name=\'limit\', values=[], description=\'Maximum number of exemplars to return. Without it the default limit of a regular query applies.\', type=[integer]}, {name=\'include_timeseries\', values=[], description=\'When enabled, a `_timeseries` column is returned, holding the dimensions that identify the series each exemplar belongs to. Defaults to `false`.\', type=[boolean]}',
  },
  {
    name: 'param_any_value',
    type: [
      'keyword',
    ],
    description: 'Sets the parameter value that makes supported `WHERE` conditions match all documents. This value can also be used to omit an optional grouping key. Must be a non-empty string. Defaults to `__ANY__`.\n\nParameters used as setting values are always treated as ordinary values.\n\nFor supported uses and examples, see [Parameters that match everything](https://www.elastic.co/docs/reference/query-languages/esql/esql-rest#esql-rest-any-params).',
    serverlessOnly: false,
    preview: false,
    snapshotOnly: false,
  },
  {
    name: 'project_routing',
    type: [
      'keyword',
    ],
    description: 'Limits the scope of a [cross-project search (CPS)](https://www.elastic.co/docs/reference/query-languages/esql/esql-cross-serverless-projects) to specific projects before query execution, based on a [Lucene query expression](docs-content://explore-analyze/cross-project-search/cross-project-search-project-routing.md) evaluated against project tags. Excluded projects are not queried, which can reduce cost and latency. ',
    serverlessOnly: true,
    preview: false,
    snapshotOnly: false,
  },
  {
    name: 'time_series_reduce_per_index',
    type: [
      'boolean',
    ],
    description: 'When enabled, eligible time-series aggregates are reduced separately in each index before results are combined. This uses less memory and can improve query performance, but results may be approximate for time buckets that overlap index rollover boundaries. This setting applies only to aggregations without a window. Defaults to `false`.',
    serverlessOnly: false,
    preview: false,
    snapshotOnly: false,
  },
  {
    name: 'time_zone',
    type: [
      'keyword',
    ],
    description: 'The default timezone to be used in the query. Defaults to UTC, and overrides the `time_zone` request parameter. See [timezones](https://www.elastic.co/docs/reference/query-languages/esql/esql-rest#esql-timezones).\n\n{applies_to}`{"stack": "ga 9.6+", "serverless": "unavailable"}` The default itself is configurable. If a query does not specify a timezone, the `esql.query.settings.time_zone` cluster setting supplies it. If that cluster setting is not configured either, the timezone is UTC.',
    serverlessOnly: false,
    preview: false,
    snapshotOnly: false,
  },
  {
    name: 'unmapped_fields',
    type: [
      'keyword',
    ],
    description: 'Determines how unmapped fields are treated.\nFor a conceptual overview and use cases, including performance considerations, refer to\n[Unmapped fields](https://www.elastic.co/docs/reference/query-languages/esql/esql-unmapped-fields).\n\nAn unmapped field is present in documents but not defined in the index mapping. Across the queried indices, a field is:\n\n- *fully unmapped* if none of the queried indices map it.\n- *partially mapped* (also called *partially unmapped*) if some of the queried indices map it and others don\'t.\n  In the indices that don\'t map it, its values are `null` unless they are loaded with `LOAD`.\n\nPossible values are:\n\n- `DEFAULT` : Standard ESQL queries fail when referencing fully unmapped fields.\n- `NULLIFY` : Treats referenced unmapped fields as null values. Fully unmapped fields that are never mentioned do not\n  appear in the output.\n- `LOAD` : Loads referenced fully unmapped fields from the stored\n  [`_source`](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/mapping-source-field) with type `keyword`. Or nullifies them if\n  absent from `_source`. Also loads partially mapped fields from `_source` in the indices where they are unmapped,\n  even if the query doesn\'t reference them.\n{applies_to}`stack: preview =9.4, ga 9.5+`\n- `LOAD_ALL` : Does everything `LOAD` does, and also returns all unmapped fields in a\n  single `_unmapped_fields` column. That column holds, for each row, a JSON object of the row\'s unmapped `_source` fields.\n  Refer to [Load all unmapped fields](https://www.elastic.co/docs/reference/query-languages/esql/esql-unmapped-fields#esql-unmapped-fields-load-all).\n  {applies_to}`stack: preview =9.6, ga 9.7+` {applies_to}`serverless: ga`\n\n[`PROMQL`](https://www.elastic.co/docs/reference/query-languages/esql/commands/promql) queries have their own specific semantics for unmapped fields.\n\nSpecial notes about the `LOAD` and `LOAD_ALL` options:\n- [`PROMQL`](https://www.elastic.co/docs/reference/query-languages/esql/commands/promql) is not supported with `LOAD` or `LOAD_ALL`.\n- Referencing subfields of `flattened` parents is not supported.\n- `LOAD_ALL` supports a subset of commands.\n  Other commands fail with an error that lists the supported ones.\n  {applies_to}`stack: preview =9.6, ga 9.7+` {applies_to}`serverless: ga`\n- `LOAD_ALL` is not supported in a view definition, and the setting stops at a view\'s boundary.\n  Refer to [Limitations specific to\n  `LOAD_ALL`](https://www.elastic.co/docs/reference/query-languages/esql/esql-unmapped-fields#esql-unmapped-fields-load-all-limitations).\n  {applies_to}`stack: preview =9.6, ga 9.7+` {applies_to}`serverless: ga`\n- `_unmapped_fields` is not a reserved name. If the query already has a column named `_unmapped_fields`, because the query\n  refers to or creates it, or because a view outputs it, that column is used instead and the unmapped fields are not\n  returned in it.\n  {applies_to}`stack: preview =9.6, ga 9.7+` {applies_to}`serverless: ga`\n- [Full-text search functions](https://www.elastic.co/docs/reference/query-languages/esql/functions-operators/search-functions) are supported,\n  although unmapped fields cannot be loaded without an explicit invocation of `to_text`.\n  {applies_to}`stack: ga 9.5+`\n  - Full-text search functions are not supported anywhere in the query. {applies_to}`stack: preview =9.4`\n- Partially unmapped non-`keyword` fields can be used in expressions. If the field is mapped to a single type and there\'s an\n  available conversion from `keyword` to that type, the implicit conversion is applied. If there\'s no available conversion\n  (for example `text`, `aggregate_metric_double`, or `dense_vector`), and an explicit one has not been provided by the user,\n  values retain the mapped type but are `null` for rows from indices where the field is unmapped.\n  {applies_to}`stack: ga 9.5+`\n  - Partially unmapped non-`keyword` fields must be referenced inside a cast or conversion function (e.g. `::TYPE` or\n    `TO_TYPE`), unless referenced in `KEEP` or `DROP`. {applies_to}`stack: preview =9.4`\n\n{applies_to}`{"stack": "ga 9.6+", "serverless": "unavailable"}`\nThe default itself is configurable. If a query does not specify a value, the\n`esql.query.settings.unmapped_fields` cluster setting supplies it. If that cluster setting is not configured\neither, the value is `DEFAULT`.\n',
    serverlessOnly: false,
    preview: false,
    snapshotOnly: false,
  },
  {
    name: 'wildcards_match_datasets',
    type: [
      'boolean',
    ],
    description: 'When enabled, a wildcard in `FROM` also matches registered datasets. Defaults to `false`, so a wildcard does not match a dataset and a dataset is reached by its exact name. Other abstractions a wildcard matches are unaffected.\n\n{applies_to}`{"serverless": "unavailable"}` The default itself is configurable. If a query does not specify a value, the `esql.query.settings.wildcards_match_datasets` cluster setting supplies it. If that cluster setting is not configured either, the value is `false`.',
    serverlessOnly: false,
    preview: true,
    snapshotOnly: false,
  },
  {
    name: 'wildcards_match_views',
    type: [
      'boolean',
    ],
    description: 'When enabled, a wildcard in `FROM` also matches registered views. Defaults to `false`, so a wildcard does not match a view and a view is reached by its exact name. Other abstractions a wildcard matches are unaffected.\n\n{applies_to}`{"serverless": "unavailable"}` The default itself is configurable. If a query does not specify a value, the `esql.query.settings.wildcards_match_views` cluster setting supplies it. If that cluster setting is not configured either, the value is `false`.',
    serverlessOnly: false,
    preview: false,
    snapshotOnly: false,
  },
];
