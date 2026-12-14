# Interface: Publication

## Properties

### apiId?

> `optional` **apiId?**: `string`

Id from third party service this Publication was retrieved from.

Set it to give the publication a url of its own: it is both what
ReaderGata links to and the value it hands back to
`onGetPublicationDetails`.

***

### authors?

> `optional` **authors?**: [`Author`](Author.md)[]

List of Publication authors

***

### categories?

> `optional` **categories?**: [`Category`](Category.md)[]

Subjects, genres or shelves the publication belongs to.

***

### identifiers?

> `optional` **identifiers?**: [`Identifier`](Identifier.md)[]

Identifiers this publication is known by elsewhere, such as ISBNs.

***

### images?

> `optional` **images?**: [`ImageInfo`](ImageInfo.md)[]

Images associated with publication

***

### languages?

> `optional` **languages?**: `string`[]

Languages of the publication. BCP 47 tags where the source provides
them, otherwise whatever the source calls them ("English", "eng").

***

### originalUrl?

> `optional` **originalUrl?**: `string`

Url that points to third party service where the publication was retrieved from

***

### pageCount?

> `optional` **pageCount?**: `number`

Number of pages, when the source knows.

***

### pluginId?

> `optional` **pluginId?**: `string`

Plugin Id of plugin where Publication was retrieved from. Set by ReaderGata.

***

### published?

> `optional` **published?**: `string`

Publication date as an ISO 8601 string: "2019", "2019-04-02" or a full
timestamp. A string rather than a `Date` because values cross the plugin
frame's postMessage boundary, which a `Date` does not survive intact.

***

### publisher?

> `optional` **publisher?**: `string`

Name of the publisher.

***

### rating?

> `optional` **rating?**: `number`

Average rating, on a 0 to 5 scale.

***

### rights?

> `optional` **rights?**: `string`

Licence or copyright statement, as free text.

***

### series?

> `optional` **series?**: [`Series`](Series.md)

Series this publication is part of.

***

### sources?

> `optional` **sources?**: [`PublicationSource`](PublicationSource.md)[]

***

### subtitle?

> `optional` **subtitle?**: `string`

Secondary title, shown under the title.

***

### summary?

> `optional` **summary?**: `string`

Summary of publication. May contain html, which ReaderGata sanitizes
before rendering.

***

### title

> **title**: `string`

Title of publication
