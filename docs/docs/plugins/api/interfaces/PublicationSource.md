---
id: "PublicationSource"
title: "Interface: PublicationSource"
sidebar_label: "PublicationSource"
sidebar_position: 0
custom_edit_url: null
---

## Properties

### acquisitionType

• `Optional` **acquisitionType**: [`AcquisitionType`](../#acquisitiontype)

How this source is obtained. Treated as "open-access" when unset.

___

### currency

• `Optional` **currency**: `string`

ISO 4217 code for `price`, for example "USD".

___

### name

• `Optional` **name**: `string`

Label of publication

___

### price

• `Optional` **price**: `number`

Cost of acquiring this source, in `currency`. Leave unset when free.

___

### size

• `Optional` **size**: `number`

Size of the file in bytes.

___

### source

• **source**: `string`

Url the publication can be retrieved from, or any token the plugin can
resolve: ReaderGata treats it as opaque and hands it straight back to
`onGetPublicationSource`.

___

### type

• `Optional` **type**: `string`

Type of publication. for example, ebook, pdf, etc.
