# Contributing

`icons.json` is **generated**: don't edit it, it is not versioned. Edit the sources in `src/icons/` instead.

## Add a file icon

1. Put the icon in `icons/` (SVG preferred).
2. Add an entry in `src/icons/files.ts`:

```ts
vitest: {
	icon: 'vitest.svg', // optional, defaults to '<id>.svg'
	extensions: ['vitest'], // without the leading dot
	fileNames: ['vitest.config.{js,ts,mjs}'], // braces expand to several names
	languageIds: ['vitest'],
},
```

## Add a folder icon

1. Put `<name>.svg` and `<name>-open.svg` in `icons/folders/`.
2. Add an entry in `src/icons/folders.ts`:

```ts
assets: {
	names: ['asset', 'assets', '_assets'],
},
```

## Build

```sh
npm ci
npm run build
```

The build writes `icons.json` and fails on missing icon files or on a name claimed by two icons. Unused icons and orphan files are reported as warnings.
