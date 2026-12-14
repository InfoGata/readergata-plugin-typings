# Type Alias: FeedInfo

> **FeedInfo** = `object`

## Properties

### filterInfo?

> `optional` **filterInfo?**: [`FilterInfo`](../interfaces/FilterInfo.md)

Filters this feed supports. Set this to let ReaderGata show filter
controls for this feed. The chosen values come back on the next
`GetFeedRequest` or `SearchRequest` as `filters`.

***

### hasSearch?

> `optional` **hasSearch?**: `boolean`

***

### pageInfo?

> `optional` **pageInfo?**: [`PageInfo`](../interfaces/PageInfo.md)

Page that was returned. Set this to let ReaderGata show
next/previous page controls for this feed.

***

### searchInfo?

> `optional` **searchInfo?**: `string`
