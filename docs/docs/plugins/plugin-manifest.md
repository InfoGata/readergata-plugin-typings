---
sidebar_position: 1
---

# Plugin Manifest

Plugins must have a `manifest.json` file in the plugin's root folder.

Example:

```json title=manifest.json
{
  "id": "xxxxxxxxxxx",
  "alias": "pluginname",
  "name": "PluginName",
  "description": "description",
  "version": "1.1.1",
  "script": "dist/script.js",
  "options": "dist/options.html",
  "updateUrl": "https://example.com/manifest.json",
  "homepage": "https://example.com"
}
```

## id?: string

The plugin's unique id. If no id is provided, a random id will be used instead.

## alias?: string

Optional short, readable name used in ReaderGata urls, for example
`/s/opds/feed`. This is only a request. Plugin ids remain the identity
everywhere; ReaderGata assigns the alias locally at install time and will pick a
different one if this alias is already taken, or if the user renames it. If no
alias is provided, one is derived from `name`.

## name: string

Name of plugin

## description?: string

Description of plugin.

## version?: string

Version number of plugin.

## script: string

Javascript file containing the plugin code.

## options?: string | object

Optional HTML file for the plugin's options page.

It can also be an object, which additionally lets you control the origin of the
options iframe:

```json title=manifest.json
{
  "options": {
    "page": "dist/options.html",
    "sameOrigin": true
  }
}
```

- `page: string` — the HTML file, same as the string form.
- `sameOrigin?: boolean` — when true, the options iframe's origin is
  `pluginId.readergata.com` rather than `null`. This may be useful for running
  some libraries on the options page.

## updateUrl?: string

Optional url to get future updated versions of the manifest.json file.

## homepage?: string

Optional URL for the plugin's home page.

## siteMatch?: string[]

Optional list of url match patterns for the sites this plugin provides content
for, for example `["*://archive.org/details/*"]`. The
[InfoGata extension](https://github.com/InfoGata/infogata-extension) uses these
to offer opening a matching page in ReaderGata.

## authentication?: object

Optional block describing how the user logs in to the site this plugin reads
from. When present, `application.isLoggedIn()` becomes meaningful and captured
headers are automatically sent with `application.networkRequest` calls.

```json title=manifest.json
{
  "authentication": {
    "loginUrl": "https://example.com/login",
    "cookiesToFind": ["session_id"],
    "completionUrl": "https://example.com/library"
  }
}
```

- `loginUrl: string` — the page to open for the user to log in.
- `cookiesToFind?: string[]` — cookie names that indicate a successful login.
- `headersToFind?: string[]` — request header names to capture.
- `domainHeadersToFind?: Record<string, string[]>` — header names to capture,
  keyed by the domain they are sent to.
- `loginButton?: string` — selector for the login button.
- `completionUrl?: string` — url that indicates login has finished.
