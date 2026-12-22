# `@elastic/highlightjs-promql`

[Highlight.js](https://highlightjs.org/) language syntax definitions for
[PromQL](https://prometheus.io/docs/prometheus/latest/querying/basics/).

## Usage

ESM:

```javascript
import hljs from 'highlight.js/lib/core';
import promql from '@elastic/highlightjs-promql';

hljs.registerLanguage('promql', promql);
```

CommonJS:

```javascript
const hljs = require('highlight.js/lib/core');
const { promql } = require('@elastic/highlightjs-promql');

hljs.registerLanguage('promql', promql);
```

Then highlight:

```javascript
const { value } = hljs.highlight('rate(http_requests_total[5m])', { language: 'promql' });
```

### CDN

Load after the highlight.js script; the language self-registers on the global
`hljs`:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.12.0/highlight.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@elastic/highlightjs-promql/lib/promql.min.js"></script>
```

Or as an ES module:

```html
<script type="module">
  import hljs from 'https://cdn.jsdelivr.net/npm/highlight.js/es/core.min.js';
  import promql from 'https://cdn.jsdelivr.net/npm/@elastic/highlightjs-promql/lib/promql.es.min.js';

  hljs.registerLanguage('promql', promql);
</script>
```

## License

MIT
