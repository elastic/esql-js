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
const promqlSnippet = refractor.highlight('rate(requests_total[5m])', 'esql');
```

### With Prism.js

```js
import Prism from 'prismjs';
import { esql } from '@elastic/prismjs-esql';

esql(Prism);

const esqlHtml = Prism.highlight('PROMQL rate(requests_total[5m]) | LIMIT 10', Prism.languages.esql, 'esql');
const promqlHtml = Prism.highlight('rate(requests_total[5m])', Prism.languages.esql, 'esql');
```

Use `esql` for ES|QL snippets, standalone PromQL expressions, and ES|QL pipelines that start with the `PROMQL` command.
Markdown renderers can also use `promql` as a fence label for the same highlighter. An existing `promql` registration
continues to take precedence for that label.

PromQL detection uses Prism’s tokenization hooks, which run through `Prism.highlight` and compatible renderers.

## Licence

MIT
