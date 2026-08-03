---
id: "Application"
title: "Interface: Application"
sidebar_label: "Application"
sidebar_position: 0
custom_edit_url: null
---

## Properties

### networkRequest

• **networkRequest**: (`input`: `RequestInfo` \| `URL`, `init?`: `RequestInit`) => `Promise`<`Response`\>

#### Type declaration

▸ (`input`, `init?`): `Promise`<`Response`\>

Make a networkRequest from parent ReaderGata frame rather from plugin frame.

##### Parameters

| Name | Type |
| :------ | :------ |
| `input` | `RequestInfo` \| `URL` |
| `init?` | `RequestInit` |

##### Returns

`Promise`<`Response`\>

## Methods

### createNotification

▸ **createNotification**(`notification`): `Promise`<`void`\>

Show user a notification on the bottom left of the screen

#### Parameters

| Name | Type |
| :------ | :------ |
| `notification` | [`NotificationMessage`](NotificationMessage.md) |

#### Returns

`Promise`<`void`\>

___

### getCorsProxy

▸ **getCorsProxy**(): `Promise`<`undefined` \| `string`\>

Get cors proxy configured in settings.

#### Returns

`Promise`<`undefined` \| `string`\>

___

### getTheme

▸ **getTheme**(): `Promise`<[`Theme`](../#theme)\>

Returns the user's current theme

#### Returns

`Promise`<[`Theme`](../#theme)\>

___

### isLoggedIn

▸ **isLoggedIn**(): `Promise`<`boolean`\>

Returns true if thec user has been to logged in based in what is in
authentication in the manifest

#### Returns

`Promise`<`boolean`\>

___

### isNetworkRequestCorsDisabled

▸ **isNetworkRequestCorsDisabled**(): `Promise`<`boolean`\>

Used to determine whether requests from networkRequest are restricted by CORs.

#### Returns

`Promise`<`boolean`\>

___

### onChangeTheme

▸ `Optional` **onChangeTheme**(`theme`): `Promise`<`void`\>

Callback method that is called after a users changes theme

#### Parameters

| Name | Type |
| :------ | :------ |
| `theme` | [`Theme`](../#theme) |

#### Returns

`Promise`<`void`\>

___

### onGetFeed

▸ `Optional` **onGetFeed**(`request`): `Promise`<[`Feed`](../#feed)\>

Callback method to retreive catalogs and lists of publications

#### Parameters

| Name | Type |
| :------ | :------ |
| `request` | [`GetFeedRequest`](GetFeedRequest.md) |

#### Returns

`Promise`<[`Feed`](../#feed)\>

___

### onGetPublicationDetails

▸ `Optional` **onGetPublicationDetails**(`request`): `Promise`<[`Publication`](Publication.md)\>

Callback method to get the full metadata of a single publication from
its `apiId`.

Implement it to give each publication a page of its own that can be
linked to directly. Without it a publication is only ever as complete as
the feed that listed it, and a link to one does not survive being shared:
ReaderGata has no other way to turn an `apiId` back into a `Publication`.

#### Parameters

| Name | Type |
| :------ | :------ |
| `request` | [`GetPublicationDetailsRequest`](GetPublicationDetailsRequest.md) |

#### Returns

`Promise`<[`Publication`](Publication.md)\>

___

### onGetPublicationSource

▸ `Optional` **onGetPublicationSource**(`request`): `Promise`<[`GetPublicationSourceResponse`](GetPublicationSourceResponse.md)\>

Callback method to resolve a `PublicationSource` the user chose into the
bytes or url ReaderGata opens.

#### Parameters

| Name | Type |
| :------ | :------ |
| `request` | [`GetPublicationSourceRequest`](GetPublicationSourceRequest.md) |

#### Returns

`Promise`<[`GetPublicationSourceResponse`](GetPublicationSourceResponse.md)\>

___

### onPostLogin

▸ `Optional` **onPostLogin**(): `Promise`<`void`\>

Callback method that is called after the user has logged in

#### Returns

`Promise`<`void`\>

___

### onPostLogout

▸ `Optional` **onPostLogout**(): `Promise`<`void`\>

Callback method that is called after the user has logged out

#### Returns

`Promise`<`void`\>

___

### onSearch

▸ `Optional` **onSearch**(`request`): `Promise`<[`Feed`](../#feed)\>

Callback method to search for publications

#### Parameters

| Name | Type |
| :------ | :------ |
| `request` | [`SearchRequest`](SearchRequest.md) |

#### Returns

`Promise`<[`Feed`](../#feed)\>

___

### onUiMessage

▸ `Optional` **onUiMessage**(`message`): `Promise`<`void`\>

Callback method that recieves parent.postMessage requests from UI frames.

#### Parameters

| Name | Type |
| :------ | :------ |
| `message` | `any` |

#### Returns

`Promise`<`void`\>

___

### postUiMessage

▸ **postUiMessage**(`msg`): `Promise`<`void`\>

Sends a message to ui frames like `options` in `manifest.json`.

#### Parameters

| Name | Type |
| :------ | :------ |
| `msg` | `any` |

#### Returns

`Promise`<`void`\>
