import type { FolderIcon } from '../types'

export const folders: Record<string, FolderIcon> = {
	app: {
		names: ['app'],
	},
	assets: {
		names: ['asset', 'assets', '_assets'],
	},
	bench: {
		names: ['bench', 'benches'],
	},
	bower: {
		names: ['bower_components'],
	},
	build: {
		names: ['.build', '.out', 'build', 'utils', '_utils', 'out'],
	},
	components: {
		names: [
			'component',
			'components',
			'_component',
			'_components',
			'inc',
			'include',
			'includes',
			'_includes',
		],
	},
	cypress: {
		names: ['cypress'],
	},
	db: {
		names: ['db', '_data', 'data', 'database', 'databases', 'sql', 'sql_schema', 'sqlite'],
	},
	default: {},
	git: {
		names: ['.git', '.github', '.gitlab'],
	},
	i18n: {
		names: ['i18n', 'lang', 'language', 'languages'],
	},
	images: {
		names: ['images', 'icons', 'pictures', 'pics', 'img'],
	},
	jest: {
		names: ['__snapshots', '__tests__'],
	},
	layout: {
		names: ['layout', 'layouts', '_layout', '_layouts'],
	},
	next: {
		names: ['.next'],
	},
	node: {
		names: ['node_modules'],
	},
	root: {},
	save: {
		names: ['bak', 'backup', 'backups', 'save', 'saves'],
	},
	services: {
		names: ['service', 'services', '_service', '_services'],
	},
	src: {
		names: ['src', 'source', 'sources'],
	},
	tests: {
		names: ['__mocks__', 'mocks', 'stubs', 'test', 'tests'],
	},
	theme: {
		names: ['theme', 'themes', 'styles'],
	},
	views: {
		names: ['view', 'views'],
	},
	vscode: {
		icon: 'vsc',
		names: ['.vscode', '.vscode-test'],
	},
}
