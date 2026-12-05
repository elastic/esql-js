# @elastic/highlightjs-promql

Register the PromQL grammar with Highlight.js to highlight Prometheus queries.

```js
import hljs from 'highlight.js/lib/core';
import promql from '@elastic/highlightjs-promql';

hljs.registerLanguage('promql', promql);
hljs.highlight('rate(http_requests_total[5m])', { language: 'promql' });
```
