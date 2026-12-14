# Interface: PublicationSource

## Properties

### acquisitionType?

> `optional` **acquisitionType?**: [`AcquisitionType`](../type-aliases/AcquisitionType.md)

How this source is obtained. Treated as "open-access" when unset.

***

### currency?

> `optional` **currency?**: `string`

ISO 4217 code for `price`, for example "USD".

***

### name?

> `optional` **name?**: `string`

Label of publication

***

### price?

> `optional` **price?**: `number`

Cost of acquiring this source, in `currency`. Leave unset when free.

***

### size?

> `optional` **size?**: `number`

Size of the file in bytes.

***

### source

> **source**: `string`

Url the publication can be retrieved from, or any token the plugin can
resolve: ReaderGata treats it as opaque and hands it straight back to
`onGetPublicationSource`.

***

### type?

> `optional` **type?**: `string`

Type of publication. for example, ebook, pdf, etc.
