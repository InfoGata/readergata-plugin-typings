# Interface: Manifest

## Properties

### alias?

> `optional` **alias?**: `string`

Short, readable name requested for use in ReaderGata urls,
for example `/s/opds/feed`. Only a request: plugin ids remain the
identity, and ReaderGata may assign a different alias if this one is
already taken or the user renames it.

***

### authentication?

> `optional` **authentication?**: [`ManifestAuthentication`](ManifestAuthentication.md)

***

### description?

> `optional` **description?**: `string`

***

### homepage?

> `optional` **homepage?**: `string`

***

### id?

> `optional` **id?**: `string`

***

### name

> **name**: `string`

***

### options?

> `optional` **options?**: `string` \| [`ManifestOptions`](ManifestOptions.md)

***

### script

> **script**: `string`

***

### siteMatch?

> `optional` **siteMatch?**: `string`[]

Url match patterns for the sites this plugin provides content for.
Used by the InfoGata extension to offer opening a matching page
in ReaderGata.

***

### updateUrl?

> `optional` **updateUrl?**: `string`

***

### version?

> `optional` **version?**: `string`
