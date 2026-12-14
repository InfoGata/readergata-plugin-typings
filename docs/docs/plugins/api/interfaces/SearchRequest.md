# Interface: SearchRequest

## Properties

### apiId?

> `optional` **apiId?**: `string`

***

### filters?

> `optional` **filters?**: `Record`\<`string`, `string`\>

Filter values the user chose, keyed by `Filter.id`. Only ids the feed
advertised in its `filterInfo` appear here.

***

### pageInfo?

> `optional` **pageInfo?**: [`PageRequest`](PageRequest.md)

Current page to search.

***

### query

> **query**: `string`

***

### searchInfo?

> `optional` **searchInfo?**: `string`
