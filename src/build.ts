/**
 * Generates and validates `icons.json`. Exits with code 1 on validation errors.
 *
 * @packageDocumentation
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { generate } from './generator'
import { validate } from './validate'

const root = join(__dirname, '..')
const generated = generate()
const { errors, warnings } = validate(generated, root)

warnings.forEach(warning => console.warn(`warning: ${warning}`))
errors.forEach(error => console.error(`error: ${error}`))

if (errors.length) {
	console.error(`\n${errors.length} error(s): icons.json not written.`)
	process.exit(1)
}

writeFileSync(join(root, 'icons.json'), `${JSON.stringify(generated.theme, null, '\t')}\n`)
console.log(`icons.json written: ${Object.keys(generated.theme.iconDefinitions).length} icons, ${warnings.length} warning(s).`)
