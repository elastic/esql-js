# `@elastic/prismjs-esql`

ES|QL grammar for [Prism.js](https://prismjs.com/) and [refractor](https://github.com/wooorm/refractor).

## Install

```bash
npm install @elastic/prismjs-esql
```

## Usage

### With refractor

```js
import { refractor } from 'refractor';
import promql from 'refractor/promql';
import { esql } from '@elastic/prismjs-esql';

refractor.register(promql);
refractor.register(esql);

const esqlSnippet = refractor.highlight('PROMQL rate(requests_total[5m]) | LIMIT 10', 'esql');
const promqlSnippet = refractor.highlight('rate(requests_total[5m])', 'promql');
```

### With Prism.js

```js
import Prism from 'prismjs';
import { esql } from '@elastic/prismjs-esql';

// Load the PromQL grammar on this Prism instance before registering ES|QL.
globalThis.Prism = Prism;
await import('prismjs/components/prism-promql.js');
esql(Prism);

const html = Prism.highlight('PROMQL rate(requests_total[5m]) | LIMIT 10', Prism.languages.esql, 'esql');
```

Register PromQL before ES|QL to highlight PromQL expressions in the ES|QL `PROMQL` command.
The PromQL grammar is optional for regular ES|QL highlighting.

## Licence

MIT
