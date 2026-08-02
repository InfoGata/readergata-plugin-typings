---
id: "index"
title: "@infogata/readergata-plugin-typings"
sidebar_label: "Exports"
sidebar_position: 0.5
custom_edit_url: null
---

## Interfaces

- [Application](interfaces/Application.md)
- [Author](interfaces/Author.md)
- [Catalog](interfaces/Catalog.md)
- [Filter](interfaces/Filter.md)
- [FilterInfo](interfaces/FilterInfo.md)
- [FilterOption](interfaces/FilterOption.md)
- [GetFeedRequest](interfaces/GetFeedRequest.md)
- [GetPublicationRequest](interfaces/GetPublicationRequest.md)
- [GetPublicationResponse](interfaces/GetPublicationResponse.md)
- [ImageInfo](interfaces/ImageInfo.md)
- [Manifest](interfaces/Manifest.md)
- [ManifestAuthentication](interfaces/ManifestAuthentication.md)
- [ManifestOptions](interfaces/ManifestOptions.md)
- [NotificationMessage](interfaces/NotificationMessage.md)
- [PageInfo](interfaces/PageInfo.md)
- [PluginInfo](interfaces/PluginInfo.md)
- [Publication](interfaces/Publication.md)
- [PublicationSource](interfaces/PublicationSource.md)
- [SearchRequest](interfaces/SearchRequest.md)

## Type Aliases

### CatalogFeed

Ƭ **CatalogFeed**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `items` | [`Catalog`](interfaces/Catalog.md)[] |
| `type` | ``"catalog"`` |

___

### Feed

Ƭ **Feed**: [`CatalogFeed`](#catalogfeed) \| [`PublicationFeed`](#publicationfeed) & [`FeedInfo`](#feedinfo)

___

### FeedInfo

Ƭ **FeedInfo**: `Object`

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `filterInfo?` | [`FilterInfo`](interfaces/FilterInfo.md) | Filters this feed supports. Set this to let ReaderGata show filter controls for this feed. The chosen values come back on the next `GetFeedRequest` or `SearchRequest` as `filters`. |
| `hasSearch?` | `boolean` | - |
| `pageInfo?` | [`PageInfo`](interfaces/PageInfo.md) | Page that was returned. Set this to let ReaderGata show next/previous page controls for this feed. |
| `searchInfo?` | `string` | - |

___

### FilterType

Ƭ **FilterType**: ``"radio"`` \| ``"select"`` \| ``"text"``

___

### PublicationFeed

Ƭ **PublicationFeed**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `items` | [`Publication`](interfaces/Publication.md)[] |
| `type` | ``"publication"`` |

___

### SourceType

Ƭ **SourceType**: ``"url"`` \| ``"binary"``

___

### Theme

Ƭ **Theme**: ``"dark"`` \| ``"light"`` \| ``"system"``

## Variables

### application

• `Const` **application**: [`Application`](interfaces/Application.md)
