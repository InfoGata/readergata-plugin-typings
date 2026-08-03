---
id: "Publication"
title: "Interface: Publication"
sidebar_label: "Publication"
sidebar_position: 0
custom_edit_url: null
---

## Properties

### apiId

• `Optional` **apiId**: `string`

Id from third party service this Publication was retrieved from.

Set it to give the publication a url of its own: it is both what
ReaderGata links to and the value it hands back to
`onGetPublicationDetails`.

___

### authors

• `Optional` **authors**: [`Author`](Author.md)[]

List of Publication authors

___

### categories

• `Optional` **categories**: [`Category`](Category.md)[]

Subjects, genres or shelves the publication belongs to.

___

### identifiers

• `Optional` **identifiers**: [`Identifier`](Identifier.md)[]

Identifiers this publication is known by elsewhere, such as ISBNs.

___

### images

• `Optional` **images**: [`ImageInfo`](ImageInfo.md)[]

Images associated with publication

___

### languages

• `Optional` **languages**: `string`[]

Languages of the publication. BCP 47 tags where the source provides
them, otherwise whatever the source calls them ("English", "eng").

___

### originalUrl

• `Optional` **originalUrl**: `string`

Url that points to third party service where the publication was retrieved from

___

### pageCount

• `Optional` **pageCount**: `number`

Number of pages, when the source knows.

___

### pluginId

• `Optional` **pluginId**: `string`

Plugin Id of plugin where Publication was retrieved from. Set by ReaderGata.

___

### published

• `Optional` **published**: `string`

Publication date as an ISO 8601 string: "2019", "2019-04-02" or a full
timestamp. A string rather than a `Date` because values cross the plugin
frame's postMessage boundary, which a `Date` does not survive intact.

___

### publisher

• `Optional` **publisher**: `string`

Name of the publisher.

___

### rating

• `Optional` **rating**: `number`

Average rating, on a 0 to 5 scale.

___

### rights

• `Optional` **rights**: `string`

Licence or copyright statement, as free text.

___

### series

• `Optional` **series**: [`Series`](Series.md)

Series this publication is part of.

___

### sources

• `Optional` **sources**: [`PublicationSource`](PublicationSource.md)[]

___

### subtitle

• `Optional` **subtitle**: `string`

Secondary title, shown under the title.

___

### summary

• `Optional` **summary**: `string`

Summary of publication. May contain html, which ReaderGata sanitizes
before rendering.

___

### title

• **title**: `string`

Title of publication
