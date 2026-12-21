# `@elastic/esql-definitions`

Shared definitions for the ES|QL and PromQL languages — commands, functions,
operators, settings, and their metadata.

## Install

```bash
npm install @elastic/esql-definitions
```

## Usage

The main entry holds the hand-maintained name lists and the definition
TypeScript types:

```ts
import { commandsNames, functionNames } from '@elastic/esql-definitions';
import type { FunctionDefinition } from '@elastic/esql-definitions';
```

`METADATA_FIELDS` lists the metadata fields accepted by the `METADATA` option
of source commands (`FROM index METADATA _id, _index`):

```ts
import { METADATA_FIELDS } from '@elastic/esql-definitions';
```

The full definition metadata (synced from the `elasticsearch` repo) is exposed
via subpath exports:

```ts
import { commandDefinitions } from '@elastic/esql-definitions/commands';
import { functionDefinitions } from '@elastic/esql-definitions/functions';
import { operatorDefinitions } from '@elastic/esql-definitions/operators';
import { settingDefinitions } from '@elastic/esql-definitions/settings';
import { inlineCasts } from '@elastic/esql-definitions/inline-cast';
import { timeSeriesAggregates } from '@elastic/esql-definitions/time-series-aggregates';
import { implicitUnionCasts } from '@elastic/esql-definitions/implicit-union-casts';
import { promqlFunctionDefinitions } from '@elastic/esql-definitions/promql-functions';
import { promqlOperatorDefinitions } from '@elastic/esql-definitions/promql-operators';
```

The ES|QL profile response schema is published as a dereferenced JSON Schema
Draft 7 document:

```ts
import { esqlProfileResponseSchema } from '@elastic/esql-definitions/profile-schema';
```

The source schema is synced from Elasticsearch with its local `$ref` pointers
intact. Package generation expands those references so consumers can pass
`esqlProfileResponseSchema` directly to JSON Schema validators and converters
that do not resolve references themselves.

`timeSeriesAggregates` maps each field type to the implicit aggregate ES|QL
inserts for a bare column in a time-series `STATS`, and to the type the
outer aggregate sees. `counter_double` becomes `double`, `counter_integer`
becomes `integer`, `counter_long` becomes `long`, and `text` becomes
`keyword`. The other entries (`double`, `keyword`, `exponential_histogram`,
…) keep the same type.

```ts
timeSeriesAggregates.counter_double;
// { function: 'last_over_time', returnType: 'double' }
```

`implicitUnionCasts` lists the conversions ES|QL applies implicitly when a
function is called on a field mapped as `aggregate_metric_double` in some
indices and as a plain numeric type in others. Without the conversion such a
field is reported as `unsupported` with several original types. An entry
applies when its `function` is called on a field whose original types are
`inputType` plus one or more numeric types and nothing else. The field is then
read as `unionType`.

```ts
implicitUnionCasts.find((cast) => cast.function === 'avg');
// { function: 'avg', inputType: 'aggregate_metric_double', unionType: 'double' }
```

Documentation (descriptions, examples, notes, parameter docs) is split
into parallel docs modules keyed by definition name:

```ts
import { functionDocs } from '@elastic/esql-definitions/function-docs';
import { operatorDocs } from '@elastic/esql-definitions/operator-docs';
import { promqlFunctionDocs } from '@elastic/esql-definitions/promql-function-docs';
import { promqlOperatorDocs } from '@elastic/esql-definitions/promql-operator-docs';

functionDocs.bucket.description;
functionDocs.bucket.params?.field; // ES|QL param docs live here, not in signatures
```

One asymmetry to know about: ES|QL parameter descriptions are identical across
all signatures of a definition, so they live in `docs.params` keyed by
parameter name. PromQL parameter descriptions vary per signature (e.g. `lhs`
is "Instant vector." in one overload and "Scalar." in another).

## How the definitions are synced

- `elasticsearch/` — the machine-readable language definitions that
  Elasticsearch publishes for Kibana, copied verbatim from
  `docs/reference/query-languages/{esql,promql}/kibana/generated/` in the
  `elasticsearch` repo by the grammar sync CI job
  (`.buildkite/scripts/esql_grammar_sync.sh`).
- `src/generated/` — TypeScript modules generated from `elasticsearch/` by
  `scripts/generate.ts`.
  ```bash
  pnpm --filter @elastic/esql-definitions generate
  ```
- `src/definition_types.ts` — hand-written TypeScript shapes of the raw JSON,
  used by the codegen script and exported from the main entry.


Note: the synced `commands/` data does not cover all commands (e.g. `FROM`,
`ROW`, `JOIN` variants are missing upstream), so the hand-maintained
`commandsNames` and `functionNames` lists remain the source of truth for name
lists.
