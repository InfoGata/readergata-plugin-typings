# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

`@infogata/readergata-plugin-typings` — the TypeScript ambient type declarations for [ReaderGata](https://github.com/InfoGata/readergata) plugins. There is no build step and no runtime code: `index.d.ts` is the entire package, and `index.js` is intentionally empty (`"main": ""` in package.json). Plugin authors consume it either via `"types": ["@infogata/readergata-plugin-typings"]` in tsconfig or a bare `import "@infogata/readergata-plugin-typings"`.

## Commands

```sh
npm test          # runs `tsc` (noEmit, strict) — the only check; type-checks index.d.ts
npm ci            # install devDependencies (typescript only)

cd docs && npm ci
cd docs && npm start    # docusaurus dev server; regenerates docs/docs/plugins/api/ from index.d.ts
cd docs && npm run build
```

There is no test suite, linter, or formatter — `tsc` is the whole verification story.

## Architecture

**`index.d.ts` is one big `declare global { ... }` block ending in `export {}`.** Everything is a global ambient declaration, not a module export, because plugin scripts run as bare scripts inside a ReaderGata iframe and reference `application` and the interfaces without importing anything. Consequences to respect when editing:

- Keep the `export {}` at the bottom; removing it turns the file into a script and breaks the `declare global`.
- New types go *inside* the global block, unexported (the one `export type Theme` inside the block is a historical quirk, not the pattern to copy).
- Names are unnamespaced globals (`Publication`, `Manifest`, `Feed`, …), so treat additions as claiming a global name.

**The `Application` interface is the plugin↔host contract and has two halves.** Non-optional members are host-provided capabilities the plugin *calls* (`networkRequest`, `createNotification`, `getTheme`, `postUiMessage`, `getCorsProxy`, `isLoggedIn`, `isNetworkRequestCorsDisabled`). Members prefixed `on*` are callbacks the plugin *assigns* and ReaderGata invokes (`onGetFeed`, `onSearch`, `onGetPublication`, `onUiMessage`, `onPostLogin`, `onPostLogout`, `onChangeTheme`). Plugin-implemented hooks should be optional (`?`) since a plugin only implements the ones it supports — note `onChangeTheme` is currently non-optional, which is inconsistent with the rest.

**Data model:** `Feed = (CatalogFeed | PublicationFeed) & FeedInfo` — a discriminated union on `type: "catalog" | "publication"`, intersected with search metadata. Both `onGetFeed` and `onSearch` return it. `Catalog`/`Publication` carry an `apiId` (the third-party service's id, set by the plugin) alongside `id`/`pluginId` (set by ReaderGata) — don't conflate them.

`Manifest` mirrors the plugin's on-disk `manifest.json`; `PluginInfo` is ReaderGata's internal record of an installed plugin (inlines the script/options HTML and embeds the `Manifest`). They overlap but are not the same shape.

## Docs site (`docs/`)

Docusaurus 3 site published to GitHub Pages at `https://infogata.github.io/readergata-plugin-typings/`. It has its own `package.json`/`node_modules` — an independent install from the root.

`docs/docs/plugins/api/**` is **generated** by `docusaurus-plugin-typedoc` from `../index.d.ts` (see the `plugins` array at the bottom of `docs/docusaurus.config.js`) and is committed to git. After changing `index.d.ts`, run `cd docs && npm start` (or `npm run build`) to regenerate those markdown files and commit them, otherwise the published API reference drifts from the types. Hand-written pages (`intro.md`, `plugins/installation.md`, `plugins/plugin-manifest.md`) are edited directly — `plugin-manifest.md` documents the `Manifest` fields prose-style and must be updated by hand alongside the interface. Deploy is manual via `npm run deploy`; no CI workflow builds the docs.

## Releasing

`.github/workflows/publish.yml` publishes on a pushed `v*` tag using npm OIDC trusted publishing (no `NPM_TOKEN`). The release flow is:

```sh
npm version <patch|minor|major>
git push --follow-tags
```

CI runs `npm ci` + `npm test`, verifies the tag matches `package.json` version, publishes, then cuts a GitHub Release. Don't hand-craft tags — the version-match guard will fail the run.

`.npmignore` contains `/docs`, so the published tarball is just `index.d.ts`, `index.js`, `package.json`, `README.md`, and `LICENSE`.
