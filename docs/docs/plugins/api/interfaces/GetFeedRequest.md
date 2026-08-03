---
id: "GetFeedRequest"
title: "Interface: GetFeedRequest"
sidebar_label: "GetFeedRequest"
sidebar_position: 0
custom_edit_url: null
---

## Properties

### apiId

• `Optional` **apiId**: `string`

___

### filters

• `Optional` **filters**: `Record`<`string`, `string`\>

Filter values the user chose, keyed by `Filter.id`. Only ids the feed
advertised in its `filterInfo` appear here.

___

### pageInfo

• `Optional` **pageInfo**: [`PageRequest`](PageRequest.md)

Current page to retrieve.
