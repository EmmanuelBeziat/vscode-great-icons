import { existsSync, readdirSync } from 'node:fs'
import { join, posix } from 'node:path'
import type { Generated } from './generator'

export interface Report {
	errors: string[]
	warnings: string[]
}

const listFiles = (dir: string, base = ''): string[] =>
	readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
		? listFiles(join(dir, entry.name), `${base}${entry.name}/`)
		: [`${base}${entry.name}`])

/**
 * Checks a generated theme against the icon files.
 *
 * @param generated - Output of `generate()`
 * @param root - Repository root
 * @returns Errors (missing files, undefined defaults, conflicts) and warnings (unused icons, orphan files)
 */
export const validate = ({ theme, conflicts }: Generated, root: string): Report => {
	const defs = theme.iconDefinitions
	const singles = [theme.file, theme.folder, theme.folderExpanded, theme.rootFolder, theme.rootFolderExpanded]
	const maps = [theme.folderNames, theme.folderNamesExpanded, theme.fileExtensions, theme.fileNames, theme.languageIds]
	const used = new Set([...singles, ...maps.flatMap(Object.values)])
	const referenced = new Set(Object.values(defs).map(def => posix.relative('./icons', def.iconPath)))

	return {
		errors: [
			...Object.entries(defs)
				.filter(([, def]) => !existsSync(join(root, def.iconPath)))
				.map(([id, def]) => `Missing file for ${id}: ${def.iconPath}`),
			...singles.filter(id => !defs[id]).map(id => `Undefined default icon: ${id}`),
			...conflicts.map(c => `${c.map} "${c.name}" claimed by ${c.icons.join(' and ')}`),
		],
		warnings: [
			...Object.keys(defs).filter(id => !used.has(id)).map(id => `Unused icon: ${id}`),
			...listFiles(join(root, 'icons')).filter(file => !referenced.has(file)).map(file => `Orphan file: icons/${file}`),
		],
	}
}
