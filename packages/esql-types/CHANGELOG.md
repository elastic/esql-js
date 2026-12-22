# @elastic/esql-types

## 4.52.0

## 4.51.0

## 4.50.0

## 4.49.0

## 4.48.0

### Minor Changes

- [#316](https://github.com/elastic/esql-js/pull/316) [`0ac2e21`](https://github.com/elastic/esql-js/commit/0ac2e2139749ade8317a4acaa38d77f18376e050) Thanks [@momovdg](https://github.com/momovdg)! - Support the `EQL` source command (`EQL <index>[, ...] "<query>" [METADATA ...] [WITH { ... }]`) in ES|QL parsing, traversal, formatting, and syntax highlighting.

## 4.47.0

## 4.46.0

### Minor Changes

- [#308](https://github.com/elastic/esql-js/pull/308) [`2150fa0`](https://github.com/elastic/esql-js/commit/2150fa094658fd306cb5b4df94c647a073be2ae2) Thanks [@momovdg](https://github.com/momovdg)! - Support the `INTO` processing command (`INTO <destination> [WITH { ... }]`) in ES|QL parsing, traversal, and formatting.

## 4.45.0

## 4.44.0

## 4.43.0

## 4.42.0

### Minor Changes

- [#296](https://github.com/elastic/esql-js/pull/296) [`a35d0cb`](https://github.com/elastic/esql-js/commit/a35d0cb48532276e42bbbe3f4de8ac1b524e57a5) Thanks [@momovdg](https://github.com/momovdg)! - Add `FILLNULL` command support, including a new `verbatim` flag on identifier AST nodes used for the `DEFAULT` value.

## 4.41.0

## 4.40.0

## 4.39.0

## 4.38.0

## 4.37.0

## 4.36.0

## 4.35.0

### Minor Changes

- [#272](https://github.com/elastic/esql-js/pull/272) [`e87f09c`](https://github.com/elastic/esql-js/commit/e87f09c76a9010d37bb6fa93442a727bcb4af404) Thanks [@bartoval](https://github.com/bartoval)! - Support the LET header command

## 4.34.0

### Minor Changes

- [#277](https://github.com/elastic/esql-js/pull/277) [`4c6302c`](https://github.com/elastic/esql-js/commit/4c6302c760927348ef2a0bffa1bb1b635b4eb77c) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Add a `lambda` AST node (`ESQLLambda`) for lambda function arguments such as `MV_FILTER(arr, v -> v > 1)`. Adds `Builder.expression.lambda`, `is.isLambda` and `Walker`, and `visitLambda` in `Visitor`.

## 4.33.0

## 4.32.0

## 4.31.0

## 4.30.0

### Minor Changes

- [#259](https://github.com/elastic/esql-js/pull/259) [`225b6f5`](https://github.com/elastic/esql-js/commit/225b6f57c804a33c022742a0318602cc60f597fc) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Switch monorepo and all packages to PNPM (from Yarn)

## 4.29.0

### Minor Changes

- [#256](https://github.com/elastic/esql-js/pull/256) [`41cc219`](https://github.com/elastic/esql-js/commit/41cc219723c3e700a97a4ca7a0a20cc134dfdd30) Thanks [@elastic-vault-github-plugin-prod](https://github.com/apps/elastic-vault-github-plugin-prod)! - Support wildcard field patterns in the `HIGHLIGHT ... ON` clause, following the grammar change from `qualifiedNames` to `qualifiedNamePatterns`. `ESQLAstHighlightCommand['highlightFields']` is widened from `ESQLColumn[]` to `Array<ESQLColumn | ESQLParam | ESQLIdentifier>`.

## 4.28.0

## 4.27.0

## 4.26.0

### Minor Changes

- [#249](https://github.com/elastic/esql-js/pull/249) [`18334b7`](https://github.com/elastic/esql-js/commit/18334b7338f24afdb8957a094f19cd97c662720e) Thanks [@momovdg](https://github.com/momovdg)! - Add `DENSE_VECTOR` output-naming support, following the latest Elasticsearch grammar.

  Two new forms now parse, and round-trip through the pretty-printer:

  - `DENSE_VECTOR target = field` — an explicit output column name, exposed as `targetField`
  - `DENSE_VECTOR suffix = "_dv" ON a, b` — a shared output-name suffix, exposed as `suffix`, with the input fields carried on an `on` option

  The grammar also makes the field list optional, which previously caused the CST to AST conversion to throw on queries such as `FROM logs | DENSE_VECTOR` and discard the whole AST. Those queries now convert to an incomplete command.

  That same grammar accepts a string literal where a field name is expected, as in `FROM books | DENSE_VECTOR "the quick brown fox"`. Elasticsearch rejects these queries with a `parsing_exception`, so the converter builds no command parts for them: the command is marked `incomplete` with no arguments, fields, target field or named parameters, and any trailing `WITH` clause is dropped.

## 4.25.0

## 4.24.0

## 4.23.0

## 4.22.0

### Minor Changes

- [#234](https://github.com/elastic/esql-js/pull/234) [`2e9ed09`](https://github.com/elastic/esql-js/commit/2e9ed09869b154b16fa7f7ad57e4fa165e233d3d) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Add `DENSE_VECTOR` command parsing and traversal support

## 4.21.1

## 4.21.0

## 4.20.0

## 4.19.2

## 4.19.1

## 4.19.0

### Patch Changes

- [#216](https://github.com/elastic/esql-js/pull/216) [`8771d0c`](https://github.com/elastic/esql-js/commit/8771d0c408d6f943f30bb7b9b608130aac78cbf9) Thanks [@momovdg](https://github.com/momovdg)! - Add prefix support to HIGHLIGHT command AST: parse the optional `prefix = "..."` clause into `ESQLAstHighlightCommand.prefix` and expose the binary-expression assignment in `args`.

## 4.18.0

### Patch Changes

- [#207](https://github.com/elastic/esql-js/pull/207) [`bc85162`](https://github.com/elastic/esql-js/commit/bc851624a0849eceda113b3bfb1739cd3c279855) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Update package READMEs

## 4.17.0

## 4.16.0

### Minor Changes

- [#200](https://github.com/elastic/esql-js/pull/200) [`5170acf`](https://github.com/elastic/esql-js/commit/5170acfa2bd2e06b639a44f15e9d18a11b078808) Thanks [@elastic-vault-github-plugin-prod](https://github.com/apps/elastic-vault-github-plugin-prod)! - the PromQL labelList rule now yields labelListItem nodes instead of labelName ones

## 4.15.0

## 4.14.0

## 4.13.0

## 4.12.0

## 4.11.0

## 4.10.0

### Minor Changes

- [#177](https://github.com/elastic/esql-js/pull/177) [`a614713`](https://github.com/elastic/esql-js/commit/a61471351e4ef6d26810a22dd8023d3c0b940483) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Create standalone `@elastic/esql-types`, `@elastic/esql-grammar`, and `@elastic/esql-promql-grammar` packages
