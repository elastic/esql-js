# @elastic/esql-definitions

## 4.52.0

## 4.51.0

### Minor Changes

- [#327](https://github.com/elastic/esql-js/pull/327) [`d4ff462`](https://github.com/elastic/esql-js/commit/d4ff4626b433626a1129a5e38e7e87dd8b7b37e2) Thanks [@momovdg](https://github.com/momovdg)! - Add syntax highlighting for `LEFT OUTER JOIN` and `INNER JOIN` in ES|QL.

## 4.50.0

## 4.49.0

### Minor Changes

- [#319](https://github.com/elastic/esql-js/pull/319) [`3632fd8`](https://github.com/elastic/esql-js/commit/3632fd87e051b8fd83950d320e30d12ab2c39335) Thanks [@stratoula](https://github.com/stratoula)! - Export implicit union casts from `@elastic/esql-definitions/implicit-union-casts`, so consumers can type-check a function call over a field that is `aggregate_metric_double` in some indices and numeric in others.

## 4.48.0

### Minor Changes

- [#316](https://github.com/elastic/esql-js/pull/316) [`0ac2e21`](https://github.com/elastic/esql-js/commit/0ac2e2139749ade8317a4acaa38d77f18376e050) Thanks [@momovdg](https://github.com/momovdg)! - Support the `EQL` source command (`EQL <index>[, ...] "<query>" [METADATA ...] [WITH { ... }]`) in ES|QL parsing, traversal, formatting, and syntax highlighting.

## 4.47.0

## 4.46.0

## 4.45.0

## 4.44.0

### Minor Changes

- [#302](https://github.com/elastic/esql-js/pull/302) [`d66fcc9`](https://github.com/elastic/esql-js/commit/d66fcc94ae3d6f0097d34968e3cfafea038556a7) Thanks [@momovdg](https://github.com/momovdg)! - Support the `DESCRIBE` processing command in ES|QL parsing, traversal, formatting, and syntax highlighting.

## 4.43.0

## 4.42.0

## 4.41.0

## 4.40.0

## 4.39.0

## 4.38.0

## 4.37.0

### Minor Changes

- [#286](https://github.com/elastic/esql-js/pull/286) [`2fc53c1`](https://github.com/elastic/esql-js/commit/2fc53c18175741c14d68b9dcdf4c6398b2209b2e) Thanks [@MattAlp](https://github.com/MattAlp)! - Publish the dereferenced ES|QL profile response JSON Schema.

## 4.36.0

## 4.35.0

### Minor Changes

- [#272](https://github.com/elastic/esql-js/pull/272) [`e87f09c`](https://github.com/elastic/esql-js/commit/e87f09c76a9010d37bb6fa93442a727bcb4af404) Thanks [@bartoval](https://github.com/bartoval)! - Support the LET header command

## 4.34.0

## 4.33.0

## 4.32.0

### Minor Changes

- [#267](https://github.com/elastic/esql-js/pull/267) [`ad42ac6`](https://github.com/elastic/esql-js/commit/ad42ac67fb643960f6b4d1f2ef2a03d60d5ceff8) Thanks [@stratoula](https://github.com/stratoula)! - Export time-series aggregate implicit conversions from `@elastic/esql-definitions/time-series-aggregates`, so consumers can type-check a time-series `STATS` against the converted field type.

## 4.31.0

## 4.30.0

### Minor Changes

- [#259](https://github.com/elastic/esql-js/pull/259) [`225b6f5`](https://github.com/elastic/esql-js/commit/225b6f57c804a33c022742a0318602cc60f597fc) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Switch monorepo and all packages to PNPM (from Yarn)

## 4.29.0

## 4.28.0

## 4.27.0

## 4.26.0

### Patch Changes

- [#246](https://github.com/elastic/esql-js/pull/246) [`0df48e7`](https://github.com/elastic/esql-js/commit/0df48e7d0ae86ea75d0f7193cdfd91e82eb87092) Thanks [@momovdg](https://github.com/momovdg)! - Add `DENSE_VECTOR` to `processingCommandNames` so it is highlighted as a command keyword in TextMate, Monaco, Prism.js, and Highlight.js grammars

## 4.25.0

## 4.24.0

### Minor Changes

- [#241](https://github.com/elastic/esql-js/pull/241) [`9337d20`](https://github.com/elastic/esql-js/commit/9337d2003f730ca5569047403fc413ddd84b38cc) Thanks [@stratoula](https://github.com/stratoula)! - Update functions definitions

## 4.23.0

### Minor Changes

- [#238](https://github.com/elastic/esql-js/pull/238) [`a5f1919`](https://github.com/elastic/esql-js/commit/a5f1919a849a7cac52f1b12a777a9b5e276b6f35) Thanks [@stratoula](https://github.com/stratoula)! - Add `markdown` field to `DefinitionDocs` for ES|QL functions and operators. The field contains the full markdown documentation sourced from the corresponding `.md` file in `elasticsearch/esql/<project>/docs/`, with the leading generator comment line stripped. This allows consumers to display rich documentation without needing direct access to the Elasticsearch source repository.

## 4.22.0

## 4.21.1

## 4.21.0

## 4.20.0

## 4.19.2

## 4.19.1

## 4.19.0

### Minor Changes

- [#211](https://github.com/elastic/esql-js/pull/211) [`d1f87cb`](https://github.com/elastic/esql-js/commit/d1f87cb9b67642665fbc29e57a3e55fd272a89ff) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Move `Walker` to `@elastic/esql-traversal` and `Builder` to `@elastic/esql-ast`

  `Walker` (and `walk`) now live in `@elastic/esql-traversal`, and the ES|QL
  `Builder` — along with the `TIME_DURATION_UNITS`, `DATE_PERIOD_UNITS` and
  `TIME_SPAN_UNITS` constants — now lives in `@elastic/esql-definitions`.

  `@elastic/esql` re-exports all of them, so its public API is unchanged.

## 4.18.0

### Minor Changes

- [#215](https://github.com/elastic/esql-js/pull/215) [`260dcca`](https://github.com/elastic/esql-js/commit/260dccadff4b0b03a1d809aa6ff3317e19affcdb) Thanks [@bartoval](https://github.com/bartoval)! - update esql grammars and definitions from ES

- [#210](https://github.com/elastic/esql-js/pull/210) [`c313e76`](https://github.com/elastic/esql-js/commit/c313e7657afcd9b80dd10b87e798be732436b21c) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Update ES|QL gramamr and definitions; remove `isDevVersion()` automatically from grammars on ingestion

## 4.17.0

## 4.16.0

### Minor Changes

- [#200](https://github.com/elastic/esql-js/pull/200) [`5170acf`](https://github.com/elastic/esql-js/commit/5170acfa2bd2e06b639a44f15e9d18a11b078808) Thanks [@elastic-vault-github-plugin-prod](https://github.com/apps/elastic-vault-github-plugin-prod)! - the PromQL labelList rule now yields labelListItem nodes instead of labelName ones

## 4.15.0

## 4.14.0

### Minor Changes

- [#196](https://github.com/elastic/esql-js/pull/196) [`b1bcc33`](https://github.com/elastic/esql-js/commit/b1bcc33b5ae40cf5c7c08fad0ea8c78bace2d7db) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Add `output` field to `CommandDefinition` for commands that produce a fixed set of output columns (`IP_LOCATION`, `URI_PARTS`, `REGISTERED_DOMAIN`, `USER_AGENT`). The field carries variant-based column metadata synced from Elasticsearch and is passed through verbatim by the generator.

## 4.13.0

### Minor Changes

- [#188](https://github.com/elastic/esql-js/pull/188) [`cdcb836`](https://github.com/elastic/esql-js/commit/cdcb8366e0a55ef9a071621429552359d5ec89aa) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Use shared option name and other keyword lists

- [#189](https://github.com/elastic/esql-js/pull/189) [`f7895a3`](https://github.com/elastic/esql-js/commit/f7895a3a75f6842beb0fb905869eb715b4d4caa1) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Ingest command and function name definitions from Elasticsearch

## 4.12.0

### Minor Changes

- [#183](https://github.com/elastic/esql-js/pull/183) [`3f5ee77`](https://github.com/elastic/esql-js/commit/3f5ee777a6693fd614d17fb4aea0f87d17f96631) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Add `@elastic/esql-definitions` package with shared `commandsNames` and `functionNames` lists, and use it in `@elastic/prismjs-esql` instead of its own hardcoded lists.
