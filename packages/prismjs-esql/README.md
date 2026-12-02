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
import { esql, promql } from '@elastic/prismjs-esql';

refractor.register(esql);
refractor.register(promql);

const esqlSnippet = refractor.highlight('PROMQL rate(requests_total[5m]) | LIMIT 10', 'esql');
const promqlSnippet = refractor.highlight('rate(requests_total[5m])', 'promql');
```

### With Prism.js

```js
import Prism from 'prismjs';
import { esql, promql } from '@elastic/prismjs-esql';

esql(Prism);
promql(Prism);

const esqlHtml = Prism.highlight('PROMQL rate(requests_total[5m]) | LIMIT 10', Prism.languages.esql, 'esql');
const promqlHtml = Prism.highlight('rate(requests_total[5m])', Prism.languages.promql, 'promql');
```

Register `esql` to highlight expressions inside the ES|QL `PROMQL` command. Register `promql` to highlight standalone
expressions. Both use the same PromQL grammar and can be registered independently. Mixed-language highlighting uses
Prism’s tokenization hooks, which run through `Prism.highlight` and compatible renderers.

## Licence

MIT
