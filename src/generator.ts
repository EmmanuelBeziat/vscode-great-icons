import { expand } from './expand'
import { files } from './icons/files'
import { folders } from './icons/folders'
import type { Associations, IconTheme } from './types'

const FILE_PREFIX = '_f_'
const FOLDER_PREFIX = '_fd_'
const OPEN_SUFFIX = '-open'
const DEFAULT_FILE = { id: '_file', iconPath: './icons/file.png' }
const DEFAULT_FOLDER = 'default'
const ROOT_FOLDER = 'root'

/** Same name claimed by two icons in one association map. */
export interface Conflict {
	map: string
	name: string
	icons: [string, string]
}

export interface Generated {
	theme: IconTheme
	conflicts: Conflict[]
}

/**
 * Builds the icon theme from `src/icons`.
 *
 * @remarks
 * Names are compared lowercased, as VS Code matching is case-insensitive.
 *
 * @returns The theme, and the names claimed by two different icons
 */
export const generate = (): Generated => {
	const conflicts: Conflict[] = []
	const claimed = new Map<string, string>()

	const assign = (map: string, target: Associations, names: string[] | undefined, id: string) => {
		for (const name of (names ?? []).flatMap(expand)) {
			const key = `${map}:${name.toLowerCase()}`
			const owner = claimed.get(key)
			if (owner && owner !== id) conflicts.push({ map, name, icons: [owner, id] })
			claimed.set(key, id)
			target[name] = id
		}
	}

	const theme: IconTheme = {
		hidesExplorerArrows: false,
		iconDefinitions: { [DEFAULT_FILE.id]: { iconPath: DEFAULT_FILE.iconPath } },
		file: DEFAULT_FILE.id,
		folder: `${FOLDER_PREFIX}${DEFAULT_FOLDER}`,
		folderExpanded: `${FOLDER_PREFIX}${DEFAULT_FOLDER}${OPEN_SUFFIX}`,
		rootFolder: `${FOLDER_PREFIX}${ROOT_FOLDER}`,
		rootFolderExpanded: `${FOLDER_PREFIX}${ROOT_FOLDER}${OPEN_SUFFIX}`,
		folderNames: {},
		folderNamesExpanded: {},
		fileExtensions: {},
		fileNames: {},
		languageIds: {},
	}

	for (const [name, folder] of Object.entries(folders)) {
		const id = `${FOLDER_PREFIX}${name}`
		const file = folder.icon ?? name
		theme.iconDefinitions[id] = { iconPath: `./icons/folders/${file}.svg` }
		theme.iconDefinitions[`${id}${OPEN_SUFFIX}`] = { iconPath: `./icons/folders/${file}${OPEN_SUFFIX}.svg` }
		assign('folderNames', theme.folderNames, folder.names, id)
		assign('folderNamesExpanded', theme.folderNamesExpanded, folder.names, `${id}${OPEN_SUFFIX}`)
	}

	for (const [name, file] of Object.entries(files)) {
		const id = `${FILE_PREFIX}${name}`
		theme.iconDefinitions[id] = { iconPath: `./icons/${file.icon ?? `${name}.svg`}` }
		assign('fileExtensions', theme.fileExtensions, file.extensions, id)
		assign('fileNames', theme.fileNames, file.fileNames, id)
		assign('languageIds', theme.languageIds, file.languageIds, id)
	}

	return { theme, conflicts }
}
