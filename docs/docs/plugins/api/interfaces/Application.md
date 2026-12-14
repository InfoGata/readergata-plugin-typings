# Interface: Application

## Properties

### networkRequest

> **networkRequest**: (`input`, `init?`) => `Promise`\<`Response`\>

Make a networkRequest from parent ReaderGata frame rather from plugin frame.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

#### Parameters

##### input

`RequestInfo` \| `URL`

##### init?

`RequestInit`

#### Returns

`Promise`\<`Response`\>

## Methods

### createNotification()

> **createNotification**(`notification`): `Promise`\<`void`\>

Show user a notification on the bottom left of the screen

#### Parameters

##### notification

[`NotificationMessage`](NotificationMessage.md)

#### Returns

`Promise`\<`void`\>

***

### getCorsProxy()

> **getCorsProxy**(): `Promise`\<`string` \| `undefined`\>

Get cors proxy configured in settings.

#### Returns

`Promise`\<`string` \| `undefined`\>

***

### getTheme()

> **getTheme**(): `Promise`\<[`Theme`](../type-aliases/Theme.md)\>

Returns the user's current theme

#### Returns

`Promise`\<[`Theme`](../type-aliases/Theme.md)\>

***

### isLoggedIn()

> **isLoggedIn**(): `Promise`\<`boolean`\>

Returns true if thec user has been to logged in based in what is in
authentication in the manifest

#### Returns

`Promise`\<`boolean`\>

***

### isNetworkRequestCorsDisabled()

> **isNetworkRequestCorsDisabled**(): `Promise`\<`boolean`\>

Used to determine whether requests from networkRequest are restricted by CORs.

#### Returns

`Promise`\<`boolean`\>

***

### onChangeTheme()?

> `optional` **onChangeTheme**(`theme`): `Promise`\<`void`\>

Callback method that is called after a users changes theme

#### Parameters

##### theme

[`Theme`](../type-aliases/Theme.md)

#### Returns

`Promise`\<`void`\>

***

### onGetFeed()?

> `optional` **onGetFeed**(`request`): `Promise`\<[`Feed`](../type-aliases/Feed.md)\>

Callback method to retreive catalogs and lists of publications

#### Parameters

##### request

[`GetFeedRequest`](GetFeedRequest.md)

#### Returns

`Promise`\<[`Feed`](../type-aliases/Feed.md)\>

***

### onGetPublicationDetails()?

> `optional` **onGetPublicationDetails**(`request`): `Promise`\<[`Publication`](Publication.md)\>

Callback method to get the full metadata of a single publication from
its `apiId`.

Implement it to give each publication a page of its own that can be
linked to directly. Without it a publication is only ever as complete as
the feed that listed it, and a link to one does not survive being shared:
ReaderGata has no other way to turn an `apiId` back into a `Publication`.

#### Parameters

##### request

[`GetPublicationDetailsRequest`](GetPublicationDetailsRequest.md)

#### Returns

`Promise`\<[`Publication`](Publication.md)\>

***

### onGetPublicationSource()?

> `optional` **onGetPublicationSource**(`request`): `Promise`\<[`GetPublicationSourceResponse`](GetPublicationSourceResponse.md)\>

Callback method to resolve a `PublicationSource` the user chose into the
bytes or url ReaderGata opens.

#### Parameters

##### request

[`GetPublicationSourceRequest`](GetPublicationSourceRequest.md)

#### Returns

`Promise`\<[`GetPublicationSourceResponse`](GetPublicationSourceResponse.md)\>

***

### onPostLogin()?

> `optional` **onPostLogin**(): `Promise`\<`void`\>

Callback method that is called after the user has logged in

#### Returns

`Promise`\<`void`\>

***

### onPostLogout()?

> `optional` **onPostLogout**(): `Promise`\<`void`\>

Callback method that is called after the user has logged out

#### Returns

`Promise`\<`void`\>

***

### onSearch()?

> `optional` **onSearch**(`request`): `Promise`\<[`Feed`](../type-aliases/Feed.md)\>

Callback method to search for publications

#### Parameters

##### request

[`SearchRequest`](SearchRequest.md)

#### Returns

`Promise`\<[`Feed`](../type-aliases/Feed.md)\>

***

### onUiMessage()?

> `optional` **onUiMessage**(`message`): `Promise`\<`void`\>

Callback method that recieves parent.postMessage requests from UI frames.

#### Parameters

##### message

`any`

#### Returns

`Promise`\<`void`\>

***

### postUiMessage()

> **postUiMessage**(`msg`): `Promise`\<`void`\>

Sends a message to ui frames like `options` in `manifest.json`.

#### Parameters

##### msg

`any`

#### Returns

`Promise`\<`void`\>
