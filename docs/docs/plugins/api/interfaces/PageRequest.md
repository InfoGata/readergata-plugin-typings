---
id: "PageRequest"
title: "Interface: PageRequest"
sidebar_label: "PageRequest"
sidebar_position: 0
custom_edit_url: null
---

The page ReaderGata is asking a plugin for.

Only `offset` is certain. The page a user is on lives in the url, so a
link straight into the middle of a feed arrives with no page size in
hand: the plugin picks its own and reports it back in `PageInfo`.

## Properties

### offset

• **offset**: `number`

Offset into the total results of the first item wanted.

___

### resultsPerPage

• `Optional` **resultsPerPage**: `number`

Page size ReaderGata last saw this feed use, when it has seen one.
Advisory only.
