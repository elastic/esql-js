# @elastic/esql-traversal

## 4.52.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.52.0
  - @elastic/esql-ast@4.52.0

## 4.51.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.51.0
  - @elastic/esql-ast@4.51.0

## 4.50.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.50.0
  - @elastic/esql-ast@4.50.0

## 4.49.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.49.0
  - @elastic/esql-ast@4.49.0

## 4.48.0

### Minor Changes

- [#316](https://github.com/elastic/esql-js/pull/316) [`0ac2e21`](https://github.com/elastic/esql-js/commit/0ac2e2139749ade8317a4acaa38d77f18376e050) Thanks [@momovdg](https://github.com/momovdg)! - Support the `EQL` source command (`EQL <index>[, ...] "<query>" [METADATA ...] [WITH { ... }]`) in ES|QL parsing, traversal, formatting, and syntax highlighting.

### Patch Changes

- Updated dependencies [[`0ac2e21`](https://github.com/elastic/esql-js/commit/0ac2e2139749ade8317a4acaa38d77f18376e050)]:
  - @elastic/esql-types@4.48.0
  - @elastic/esql-ast@4.48.0

## 4.47.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.47.0
  - @elastic/esql-ast@4.47.0

## 4.46.0

### Minor Changes

- [#308](https://github.com/elastic/esql-js/pull/308) [`2150fa0`](https://github.com/elastic/esql-js/commit/2150fa094658fd306cb5b4df94c647a073be2ae2) Thanks [@momovdg](https://github.com/momovdg)! - Support the `INTO` processing command (`INTO <destination> [WITH { ... }]`) in ES|QL parsing, traversal, and formatting.

### Patch Changes

- Updated dependencies [[`2150fa0`](https://github.com/elastic/esql-js/commit/2150fa094658fd306cb5b4df94c647a073be2ae2)]:
  - @elastic/esql-types@4.46.0
  - @elastic/esql-ast@4.46.0

## 4.45.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.45.0
  - @elastic/esql-ast@4.45.0

## 4.44.0

### Minor Changes

- [#302](https://github.com/elastic/esql-js/pull/302) [`d66fcc9`](https://github.com/elastic/esql-js/commit/d66fcc94ae3d6f0097d34968e3cfafea038556a7) Thanks [@momovdg](https://github.com/momovdg)! - Support the `DESCRIBE` processing command in ES|QL parsing, traversal, formatting, and syntax highlighting.

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.44.0
  - @elastic/esql-ast@4.44.0

## 4.43.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.43.0
  - @elastic/esql-ast@4.43.0

## 4.42.0

### Minor Changes

- [#296](https://github.com/elastic/esql-js/pull/296) [`a35d0cb`](https://github.com/elastic/esql-js/commit/a35d0cb48532276e42bbbe3f4de8ac1b524e57a5) Thanks [@momovdg](https://github.com/momovdg)! - Add `FILLNULL` command support, including a new `verbatim` flag on identifier AST nodes used for the `DEFAULT` value.

### Patch Changes

- Updated dependencies [[`a35d0cb`](https://github.com/elastic/esql-js/commit/a35d0cb48532276e42bbbe3f4de8ac1b524e57a5)]:
  - @elastic/esql-types@4.42.0
  - @elastic/esql-ast@4.42.0

## 4.41.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.41.0
  - @elastic/esql-ast@4.41.0

## 4.40.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.40.0
  - @elastic/esql-ast@4.40.0

## 4.39.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.39.0
  - @elastic/esql-ast@4.39.0

## 4.38.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.38.0
  - @elastic/esql-ast@4.38.0

## 4.37.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.37.0
  - @elastic/esql-ast@4.37.0

## 4.36.0

### Minor Changes

- [#276](https://github.com/elastic/esql-js/pull/276) [`132c85d`](https://github.com/elastic/esql-js/commit/132c85d1dac47171a08a163579a066d879de7249) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Add `TS_COLLAPSE` command support

### Patch Changes

- Updated dependencies [[`132c85d`](https://github.com/elastic/esql-js/commit/132c85d1dac47171a08a163579a066d879de7249)]:
  - @elastic/esql-ast@4.36.0
  - @elastic/esql-types@4.36.0

## 4.35.0

### Patch Changes

- Updated dependencies [[`e87f09c`](https://github.com/elastic/esql-js/commit/e87f09c76a9010d37bb6fa93442a727bcb4af404)]:
  - @elastic/esql-types@4.35.0
  - @elastic/esql-ast@4.35.0

## 4.34.0

### Minor Changes

- [#277](https://github.com/elastic/esql-js/pull/277) [`4c6302c`](https://github.com/elastic/esql-js/commit/4c6302c760927348ef2a0bffa1bb1b635b4eb77c) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Add a `lambda` AST node (`ESQLLambda`) for lambda function arguments such as `MV_FILTER(arr, v -> v > 1)`. Adds `Builder.expression.lambda`, `is.isLambda` and `Walker`, and `visitLambda` in `Visitor`.

### Patch Changes

- Updated dependencies [[`4c6302c`](https://github.com/elastic/esql-js/commit/4c6302c760927348ef2a0bffa1bb1b635b4eb77c)]:
  - @elastic/esql-types@4.34.0
  - @elastic/esql-ast@4.34.0

## 4.33.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.33.0
  - @elastic/esql-ast@4.33.0

## 4.32.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.32.0
  - @elastic/esql-ast@4.32.0

## 4.31.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.31.0
  - @elastic/esql-ast@4.31.0

## 4.30.0

### Minor Changes

- [#259](https://github.com/elastic/esql-js/pull/259) [`225b6f5`](https://github.com/elastic/esql-js/commit/225b6f57c804a33c022742a0318602cc60f597fc) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Switch monorepo and all packages to PNPM (from Yarn)

### Patch Changes

- Updated dependencies [[`225b6f5`](https://github.com/elastic/esql-js/commit/225b6f57c804a33c022742a0318602cc60f597fc)]:
  - @elastic/esql-types@4.30.0
  - @elastic/esql-ast@4.30.0

## 4.29.0

### Patch Changes

- Updated dependencies [[`41cc219`](https://github.com/elastic/esql-js/commit/41cc219723c3e700a97a4ca7a0a20cc134dfdd30)]:
  - @elastic/esql-types@4.29.0
  - @elastic/esql-ast@4.29.0

## 4.28.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.28.0
  - @elastic/esql-ast@4.28.0

## 4.27.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.27.0
  - @elastic/esql-ast@4.27.0

## 4.26.0

### Patch Changes

- Updated dependencies [[`18334b7`](https://github.com/elastic/esql-js/commit/18334b7338f24afdb8957a094f19cd97c662720e)]:
  - @elastic/esql-types@4.26.0
  - @elastic/esql-ast@4.26.0

## 4.25.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.25.0
  - @elastic/esql-ast@4.25.0

## 4.24.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.24.0
  - @elastic/esql-ast@4.24.0

## 4.23.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.23.0
  - @elastic/esql-ast@4.23.0

## 4.22.0

### Minor Changes

- [#232](https://github.com/elastic/esql-js/pull/232) [`bbf69c0`](https://github.com/elastic/esql-js/commit/bbf69c0148dfad620d7603e0cc0c030b28da7545) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Extract the parser and the AST visitor out of `@elastic/esql` into the packages that own them.

  `@elastic/esql-parser` now holds the ES|QL parser (`parse`, `Parser`, `ParseOptions`, `ParseResult`, `ESQLErrorListener`), the PromQL parser (`PromQLParser`, `PromQLErrorListener`, `PromQLCstToAstConverter`), the ANTLR token helpers (`getPosition`, `findTokens`, `findFirstToken`, `findVisibleToken`, `findPunctuationToken`, `isLikelyPunctuation`), and the parser constants (`DEFAULT_CHANNEL`, `HIDDEN_CHANNEL`, `HEADER_COMMANDS`, `SOURCE_COMMANDS`). It also declares the runtime dependencies it needs (`antlr4`, `@elastic/esql-ast`, `@elastic/esql-definitions`, `@elastic/esql-promql-grammar`, `@elastic/esql-traversal`, `@elastic/esql-types`); previously it declared none, so its CommonJS build inlined the ANTLR runtime and failed to load under `require`.

  `@elastic/esql-traversal` now holds the AST `Visitor` together with its visitor contexts, and `printAst`.

  `@elastic/esql` re-exports all of the above, so its public API is unchanged.

- [#234](https://github.com/elastic/esql-js/pull/234) [`2e9ed09`](https://github.com/elastic/esql-js/commit/2e9ed09869b154b16fa7f7ad57e4fa165e233d3d) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Add `DENSE_VECTOR` command parsing and traversal support

### Patch Changes

- Updated dependencies [[`2e9ed09`](https://github.com/elastic/esql-js/commit/2e9ed09869b154b16fa7f7ad57e4fa165e233d3d)]:
  - @elastic/esql-types@4.22.0
  - @elastic/esql-ast@4.22.0

## 4.21.1

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.21.1
  - @elastic/esql-ast@4.21.1

## 4.21.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.21.0
  - @elastic/esql-ast@4.21.0

## 4.20.0

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.20.0
  - @elastic/esql-ast@4.20.0

## 4.19.2

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.19.2
  - @elastic/esql-ast@4.19.2

## 4.19.1

### Patch Changes

- Updated dependencies []:
  - @elastic/esql-types@4.19.1
  - @elastic/esql-ast@4.19.1

## 4.19.0

### Minor Changes

- [#211](https://github.com/elastic/esql-js/pull/211) [`d1f87cb`](https://github.com/elastic/esql-js/commit/d1f87cb9b67642665fbc29e57a3e55fd272a89ff) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Setup new `@elastic/esql-traversal` package

- [#211](https://github.com/elastic/esql-js/pull/211) [`d1f87cb`](https://github.com/elastic/esql-js/commit/d1f87cb9b67642665fbc29e57a3e55fd272a89ff) Thanks [@vadimkibana](https://github.com/vadimkibana)! - Move `Walker` to `@elastic/esql-traversal` and `Builder` to `@elastic/esql-ast`

  `Walker` (and `walk`) now live in `@elastic/esql-traversal`, and the ES|QL
  `Builder` — along with the `TIME_DURATION_UNITS`, `DATE_PERIOD_UNITS` and
  `TIME_SPAN_UNITS` constants — now lives in `@elastic/esql-definitions`.

  `@elastic/esql` re-exports all of them, so its public API is unchanged.

### Patch Changes

- Updated dependencies [[`8771d0c`](https://github.com/elastic/esql-js/commit/8771d0c408d6f943f30bb7b9b608130aac78cbf9), [`d1f87cb`](https://github.com/elastic/esql-js/commit/d1f87cb9b67642665fbc29e57a3e55fd272a89ff), [`d1f87cb`](https://github.com/elastic/esql-js/commit/d1f87cb9b67642665fbc29e57a3e55fd272a89ff)]:
  - @elastic/esql-types@4.19.0
  - @elastic/esql-ast@4.19.0
