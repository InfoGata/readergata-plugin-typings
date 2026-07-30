---
id: "Manifest"
title: "Interface: Manifest"
sidebar_label: "Manifest"
sidebar_position: 0
custom_edit_url: null
---

## Properties

### alias

• `Optional` **alias**: `string`

Short, readable name requested for use in ReaderGata urls,
for example `/s/opds/feed`. Only a request: plugin ids remain the
identity, and ReaderGata may assign a different alias if this one is
already taken or the user renames it.

___

### authentication

• `Optional` **authentication**: [`ManifestAuthentication`](ManifestAuthentication.md)

___

### description

• `Optional` **description**: `string`

___

### homepage

• `Optional` **homepage**: `string`

___

### id

• `Optional` **id**: `string`

___

### name

• **name**: `string`

___

### options

• `Optional` **options**: `string` \| [`ManifestOptions`](ManifestOptions.md)

___

### script

• **script**: `string`

___

### siteMatch

• `Optional` **siteMatch**: `string`[]

Url match patterns for the sites this plugin provides content for.
Used by the InfoGata extension to offer opening a matching page
in ReaderGata.

___

### updateUrl

• `Optional` **updateUrl**: `string`

___

### version

• `Optional` **version**: `string`
