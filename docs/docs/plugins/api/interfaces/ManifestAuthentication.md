# Interface: ManifestAuthentication

## Properties

### completionUrl?

> `optional` **completionUrl?**: `string`

***

### cookiesToFind?

> `optional` **cookiesToFind?**: `string`[]

***

### domainHeadersToFind?

> `optional` **domainHeadersToFind?**: `Record`\<`string`, `string`[]\>

Headers to capture per domain, keyed by domain. Captured headers are
sent with `networkRequest` calls to that domain.

***

### headersToFind?

> `optional` **headersToFind?**: `string`[]

***

### loginButton?

> `optional` **loginButton?**: `string`

***

### loginUrl

> **loginUrl**: `string`
