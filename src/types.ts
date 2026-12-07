/** File icon. Its id becomes `_f_<id>` in the theme. */
export interface FileIcon {
	/**
	 * File in `icons/`.
	 * @defaultValue `<id>.svg`
	 */
	icon?: string
	/** Extensions without the leading dot. Braces expand: `config.{js,ts}`. */
	extensions?: string[]
	/** Exact file names. Braces expand. */
	fileNames?: string[]
	/** VS Code language ids. */
	languageIds?: string[]
}

/** Folder icon pair. Its id becomes `_fd_<id>` and `_fd_<id>-open` in the theme. */
export interface FolderIcon {
	/**
	 * Base name in `icons/folders/`, without `.svg`.
	 * @defaultValue the id
	 */
	icon?: string
	/** Exact folder names. Braces expand. */
	names?: string[]
}

export interface IconDefinition {
	iconPath: string
}

export type Associations = Record<string, string>

export interface IconTheme {
	hidesExplorerArrows: boolean
	iconDefinitions: Record<string, IconDefinition>
	file: string
	folder: string
	folderExpanded: string
	rootFolder: string
	rootFolderExpanded: string
	folderNames: Associations
	folderNamesExpanded: Associations
	fileExtensions: Associations
	fileNames: Associations
	languageIds: Associations
}
