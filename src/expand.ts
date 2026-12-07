/**
 * Expands brace groups into every combination.
 *
 * @param pattern - Name that may contain `{a,b}` groups
 * @returns Expanded names, or `[pattern]` without group
 *
 * @example
 * ```ts
 * expand('a.{b,c}.{d,e}') // ['a.b.d', 'a.b.e', 'a.c.d', 'a.c.e']
 * ```
 */
export const expand = (pattern: string): string[] => {
	const match = pattern.match(/\{([^{}]*)\}/)
	if (!match || match.index === undefined) return [pattern]
	const before = pattern.slice(0, match.index)
	const after = pattern.slice(match.index + match[0].length)
	return match[1].split(',').flatMap(option => expand(`${before}${option}${after}`))
}
