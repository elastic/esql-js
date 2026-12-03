# `@elastic/prismjs-esql`

ES|QL and PromQL grammars for [Prism.js](https://prismjs.com/) and [refractor](https://github.com/wooorm/refractor).

## Install

```bash
npm install @elastic/prismjs-esql
```

## Usage

### With refractor

```js
import { refractor } from 'refractor';
import { esql } from '@elastic/prismjs-esql';

refractor.register(esql);

const esqlSnippet = refractor.highlight('PROMQL rate(requests_total[5m]) | LIMIT 10', 'esql');
const promqlSnippet = refractor.highlight('rate(requests_total[5m])', 'promql');
```

### With Prism.js

```js
import Prism from 'prismjs';
import { esql } from '@elastic/prismjs-esql';

esql(Prism);

const esqlHtml = Prism.highlight('PROMQL rate(requests_total[5m]) | LIMIT 10', Prism.languages.esql, 'esql');
const promqlHtml = Prism.highlight('rate(requests_total[5m])', Prism.languages.promql, 'promql');
```

Use `esql` for ES|QL. The expression of the `PROMQL` command is highlighted as PromQL; any other text is highlighted
as ES|QL. Use `promql` for standalone PromQL. An existing `promql` registration takes precedence.

PROMQL command highlighting uses Prism's tokenization hooks, which run through `Prism.highlight` and compatible
renderers.

## Licence

MIT
