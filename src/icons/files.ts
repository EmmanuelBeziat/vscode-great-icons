import type { FileIcon } from '../types'

export const files: Record<string, FileIcon> = {
	abelljs: {
		icon: 'abell.svg',
		extensions: ['abell'],
	},
	actionscript: {
		icon: 'actionscript.png',
		extensions: ['as'],
	},
	android: {
		fileNames: ['androidmanifest.xml'],
	},
	angular: {
		languageIds: ['ng-template'],
	},
	apache: {
		extensions: ['htaccess', 'htaccess_local', 'htaccess_notlive', 'htpasswd'],
		languageIds: ['apache', 'apacheconf'],
	},
	applescript: {},
	arduino: {
		extensions: ['ino'],
		fileNames: ['blink.ino'],
	},
	asciidoc: {
		extensions: ['adoc', 'asciidoc'],
	},
	asp: {
		icon: 'dotnet.svg',
		extensions: ['asp', 'asa', 'aspx', 'asax', 'ascx'],
	},
	assembly: {
		extensions: ['asm', 's', 'ld'],
		languageIds: ['assembly'],
	},
	audio: {
		icon: 'audio.png',
		extensions: ['mp3', 'wav', 'flac', 'm4a', 'aiff', 'wma'],
	},
	autoit: {
		extensions: ['au3'],
		languageIds: ['autoit'],
	},
	avalonia: {
		extensions: ['axaml', 'axaml.cs'],
	},
	axure: {
		icon: 'axure.png',
		extensions: ['rp'],
	},
	babel: {
		extensions: ['babelrc'],
		fileNames: ['.babelrc', '.babelrc.json', 'babel.config.json'],
	},
	bicep: {
		icon: 'bicep.png',
		fileNames: ['.bicep'],
	},
	binary: {
		icon: 'binary.png',
		extensions: ['bin', 'o', 'lib', 'dll', 'obj', 'a', 'so', 'pyc'],
	},
	blade: {
		extensions: ['blade.php'],
	},
	bower: {
		extensions: ['bowerrc'],
		fileNames: ['bower.json'],
	},
	brainfuck: {
		extensions: ['bf', 'b'],
		languageIds: ['brainfuck'],
	},
	browserlist: {
		extensions: ['browserlistrc', 'browserslistrc'],
		fileNames: ['.browserlistrc', '.browserslistrc'],
	},
	brunch: {
		fileNames: ['brunch-config.js', 'brunch-config.cjs', 'brunch-config.ts', 'brunch-config.coffee'],
	},
	bucklescript: {
		icon: 'buckle.png',
		fileNames: ['bsconfig.json', '.bsb.lock'],
	},
	c: {
		icon: 'c.png',
		extensions: ['c'],
		languageIds: ['c'],
	},
	'c-h': {
		icon: 'c-h.png',
		extensions: ['h'],
	},
	cake: {
		icon: 'cake.png',
		extensions: ['cake'],
	},
	cakephp: {
		extensions: ['ctp'],
	},
	certificate: {
		icon: 'certificate.png',
		extensions: ['cer'],
	},
	cfc: {
		icon: 'cfc.png',
	},
	cfm: {
		icon: 'cfm.png',
		extensions: ['cfc', 'cfm', 'cfml'],
	},
	clojure: {
		extensions: ['clj', 'cljs', 'cljc', 'edn'],
		languageIds: ['clojure'],
	},
	cmake: {
		extensions: ['cmake', 'cmakelists.txt'],
		fileNames: ['cmakelists.txt'],
	},
	cocos: {
		extensions: ['prefab', 'scene'],
		fileNames: ['.prefab', '.scene'],
	},
	codekit: {
		extensions: ['kit'],
	},
	coffeescript: {
		extensions: ['coffee'],
		languageIds: ['coffeescript'],
	},
	coldfusion: {
		icon: 'coldfusion.png',
		extensions: ['lucee'],
	},
	contributing: {
		icon: 'contributing.png',
	},
	cpp: {
		extensions: ['cc', 'cpp', 'cxx'],
		languageIds: ['cpp'],
	},
	'cpp-h': {
		icon: 'cpp-h.png',
		extensions: ['hpp', 'hh'],
	},
	crystal: {
		extensions: ['cr'],
	},
	csharp: {
		extensions: ['cs'],
		languageIds: ['csharp'],
	},
	css: {
		extensions: ['css'],
		languageIds: ['css'],
	},
	cuda: {
		extensions: ['cu'],
		languageIds: ['cuda'],
	},
	cue: {
		extensions: ['cue'],
		languageIds: ['cue'],
	},
	cursor: {
		icon: 'cursor.png',
		fileNames: ['.cursorrules'],
	},
	cypress: {
		extensions: ['cy.js', 'cy.ts', 'cy.jsx'],
		fileNames: [
			'cypress.json',
			'cypress.config.js',
			'cypress.config.ts',
			'cypress.config.jsx',
			'cypress.env.json',
		],
		languageIds: ['cypress'],
	},
	cython: {
		extensions: ['pyx', 'pxd'],
		languageIds: ['cython'],
	},
	d: {
		icon: 'd.png',
		extensions: ['d', 'di'],
		fileNames: ['dub.json'],
	},
	dart: {
		extensions: ['dart'],
		languageIds: ['dart'],
	},
	database: {
		extensions: ['sql', 'myd', 'myi', 'ibd', 'trn', 'mysql_hystory', 'rdl', 'sqlbook'],
		languageIds: ['sql', 'sqlbook'],
	},
	database2: {
		extensions: ['sqlite', 'sqlite2', 'sqlite3', 'db', 'db2', 'db3'],
	},
	denizen: {
		icon: 'denizen.png',
		extensions: ['dsc'],
		languageIds: ['dsc'],
	},
	dhall: {
		extensions: ['dhall'],
	},
	docker: {
		extensions: [
			'containerignore',
			'dockerignore',
			'dockerfile',
			'dockerfile.environment',
			'environment.dockerfile',
			'docker-compose.dev.yml',
			'docker-compose-dev.yml',
			'docker-compose.prod.yml',
			'docker-compose-prod.yml',
			'docker-compose.dist.yml',
			'docker-compose-dist.yml',
			'dockerfile.dev',
			'dockerfile.prod',
			'dockerfile.dist',
		],
		fileNames: [
			'docker-compose.yml',
			'compose.yml',
			'compose.yaml',
			'docker.yml',
			'docker.yaml',
			'dockerfile',
			'dockerfile.environment',
			'environment.dockerfile',
			'nginx.dockerfile',
		],
		languageIds: ['docker', 'dockerfile', 'dockercompose'],
	},
	docz: {
		icon: 'docz.png',
		fileNames: ['doczrc.js'],
	},
	dotenv: {
		extensions: [
			'env',
			'env.example',
			'env.development',
			'env.production',
			'env.production.example',
			'env.development.local',
			'env.production.local',
			'env.local',
			'env.local.example',
			'env.test',
			'env.accept',
			'env.acceptance',
			'env.staging',
			'env.staging.example',
			'env.dev',
		],
		fileNames: ['envvars'],
		languageIds: ['dotenv', 'env'],
	},
	dust: {
		icon: 'dust.png',
		extensions: ['dust'],
	},
	editorconfig: {
		icon: 'editorconfig.png',
		extensions: ['editorconfig'],
		fileNames: ['.editorconfig'],
		languageIds: ['editorconfig'],
	},
	ejs: {
		extensions: ['ejs'],
	},
	elixir: {
		extensions: ['ex', 'exs', 'eex', 'leex', 'heex'],
		languageIds: ['elixir'],
	},
	elm: {
		extensions: ['elm'],
		languageIds: ['elm'],
	},
	erlang: {
		icon: 'erlang.png',
		extensions: ['erl', 'hrl', 'emakefile', 'emakerfile'],
		languageIds: ['erlang'],
	},
	eslint: {
		extensions: [
			'eslintignore',
			'eslintrc',
			'eslintrc.js',
			'eslintrc.yml',
			'eslintrc.yaml',
			'eslintrc.json',
		],
		fileNames: [
			'.eslintrc',
			'.eslintrc.js',
			'.eslintrc.yml',
			'.eslintrc.yaml',
			'.eslintrc.json',
			'.eslintrc.ts',
			'.eslintrc.cjs',
			'.eslintrc.mjs',
			'eslint.config.js',
			'eslint.config.ts',
			'eslint.config.cjs',
			'eslint.config.mjs',
		],
	},
	excalidraw: {
		extensions: [
			'excalidraw',
			'excalidraw.png',
			'excalidraw.jpg',
			'excalidraw.jpeg',
			'excalidraw.svg',
			'excalidraw.webp',
			'excalidraw.avif',
		],
		languageIds: ['excalidraw'],
	},
	excel: {
		extensions: ['xla', 'xlam', 'xls', 'xlsb', 'xlsm', 'xlsx', 'xlt', 'xltm', 'xltx', 'csv', 'tsv'],
	},
	exe: {
		icon: 'exe.png',
		extensions: ['exe', 'prg'],
	},
	favicon: {},
	figma: {
		extensions: ['fig'],
	},
	firebase: {
		fileNames: ['.firebaserc', 'firebase.json', 'firebase.js', 'firebase.ts', 'firebase.cjs'],
	},
	flowtyped: {
		icon: 'flow.svg',
		fileNames: ['flow-typed.config.json'],
	},
	font: {
		extensions: ['woff', 'woff2', 'ttf', 'otf', 'eot', 'pfa', 'pfb'],
	},
	fortran: {
		extensions: ['f', 'for', 'f90', 'f95', 'ftn', 'fpp'],
	},
	foxpro: {
		icon: 'foxpro.png',
		extensions: ['fxp'],
		languageIds: ['foxpro'],
	},
	fsharp: {
		extensions: ['fs', 'fsx', 'fsi'],
		languageIds: ['fsharp'],
	},
	gherkin: {
		icon: 'gherkin.png',
		extensions: ['feature'],
	},
	git: {
		extensions: ['gitattributes', 'gitmodules', 'gitkeep'],
		fileNames: ['.gitkeep', '.gitignore'],
		languageIds: ['git', 'git-commit', 'git-rebase', 'diff', 'ignore'],
	},
	gitlab: {
		extensions: ['gitlab-ci.yaml', 'gitlab-ci.yml'],
		fileNames: ['.gitlab-ci.yaml', '.gitlab-ci.yml'],
	},
	gnu: {},
	go: {
		extensions: ['go'],
		fileNames: ['go.mod'],
		languageIds: ['go'],
	},
	godot: {
		extensions: ['gd'],
	},
	godotconfig: {
		extensions: ['godot'],
	},
	godotshader: {
		extensions: ['gdshader', 'gdshaderinc'],
	},
	godottres: {
		extensions: ['tres'],
	},
	godottscn: {
		extensions: ['tscn'],
	},
	godotuid: {
		extensions: ['gd.uid', 'gdshader.uid', 'gdshaderinc.uid'],
	},
	gradle: {
		extensions: ['gradle'],
	},
	graphql: {
		extensions: ['gql', 'graphql'],
	},
	graphqls: {
		extensions: ['gqls', 'graphqls'],
	},
	graphviz: {
		icon: 'graphviz.png',
	},
	groovy: {
		extensions: ['groovy'],
		languageIds: ['groovy'],
	},
	grunt: {
		fileNames: ['gruntfile.js', 'gruntfile.cjs', 'gruntfile.mjs', 'gruntfile.ts', 'gruntfile.coffee'],
	},
	gulp: {
		fileNames: [
			'gulpfile.js',
			'gulpfile.cjs',
			'gulpfile.mjs',
			'gulpfile.ts',
			'gulpfile.coffee',
			'gulpfile.esm.js',
			'gulpfile.esm.cjs',
			'gulpfile.esm.ts',
			'gulpfile.esm.coffee',
			'gulpfile.babel.js',
			'gulpfile.babel.cjs',
			'gulpfile.babel.ts',
			'gulpfile.babel.coffee',
		],
	},
	haml: {
		icon: 'haml.png',
		extensions: ['haml'],
		languageIds: ['haml'],
	},
	handlebars: {
		extensions: ['hbs', 'hbs.html'],
		languageIds: ['handlebars'],
	},
	harbour: {
		extensions: ['hbp', 'hbc'],
		languageIds: ['harbour'],
	},
	haskell: {
		extensions: ['has', 'hs', 'lhs', 'lit', 'gf'],
	},
	haxe: {
		extensions: ['hx', 'hxml'],
		languageIds: ['haxe', 'hxml'],
	},
	html: {
		extensions: ['htm', 'html'],
		languageIds: ['html'],
	},
	icon: {
		icon: 'icon.png',
		extensions: ['ico'],
	},
	illustrator: {
		extensions: ['ai'],
	},
	image: {
		icon: 'image.png',
		extensions: ['jpeg', 'jpg', 'gif', 'png', 'bmp', 'webp'],
	},
	jade: {
		extensions: ['jade'],
	},
	'jar-cart': {
		fileNames: ['jar-cart.json', 'jar-cart.xml'],
	},
	java: {
		extensions: ['java', 'jar'],
		languageIds: ['java'],
	},
	'java-alt': {
		extensions: ['class'],
	},
	javascript: {
		extensions: ['js', 'es6'],
		languageIds: ['javascript', 'javascriptreact'],
	},
	jenkinsfile: {
		icon: 'jenkins.svg',
		extensions: ['jenkinsfile'],
		fileNames: ['jenkinsfile'],
	},
	jest: {
		fileNames: [
			'jest.config.js',
			'jest.config.ts',
			'jest.config.cjs',
			'.jest.config.js',
			'.jest.config.ts',
			'.jest.config.cjs',
		],
	},
	jinja: {
		extensions: ['j2', 'jinja', 'jinja2'],
	},
	json: {
		extensions: ['json'],
		fileNames: ['jsconfig.json', 'tsconfig.json'],
		languageIds: ['json', 'jsonl'],
	},
	json5: {
		extensions: ['json5'],
	},
	julia: {
		extensions: ['jl'],
		languageIds: ['julia', 'juliamarkdown'],
	},
	jupyter: {
		extensions: ['ipynb'],
	},
	karma: {
		fileNames: ['karma.conf.js', 'karma.conf.cjs', 'karma.conf.ts', 'karma.conf.coffee'],
	},
	key: {
		icon: 'key.png',
		extensions: ['key', 'pub', 'pem', 'asc', 'ppk'],
		fileNames: ['license', 'license_mit', 'license_apache', 'licence', 'license.md', 'licence.md'],
	},
	keystone: {
		fileNames: ['keystone.ts'],
		languageIds: ['keystone'],
	},
	kotlin: {
		extensions: ['kt', 'kts'],
	},
	less: {
		extensions: ['less'],
		languageIds: ['less'],
	},
	liquid: {
		extensions: ['liquid'],
	},
	lit: {
		extensions: ['lit.js', 'lit.ts', 'lit.cjs', 'lit.jsx'],
		languageIds: ['lit'],
	},
	livescript: {
		extensions: ['ls'],
	},
	log: {
		extensions: ['log'],
		fileNames: ['error_log'],
		languageIds: ['log'],
	},
	lua: {
		extensions: ['lua'],
		languageIds: ['lua'],
	},
	markdown: {
		extensions: ['md', 'markdown'],
		languageIds: ['markdown'],
	},
	marko: {
		extensions: ['marko'],
		languageIds: ['marko'],
	},
	matlab: {
		extensions: [
			'mat',
			'mex',
			'mexn',
			'mexrs6',
			'mn',
			'mum',
			'mx',
			'mx3',
			'rwd',
			'slx',
			'slddc',
			'smv',
			'tikz',
			'xvc',
		],
		languageIds: ['matlab'],
	},
	'matlab-alt': {
		icon: 'matlab-red.svg',
		extensions: ['m'],
	},
	mdx: {
		extensions: ['mdx'],
	},
	mjml: {
		extensions: ['mjml'],
	},
	mocha: {
		extensions: ['mocha.js', 'mocha.ts', 'mocha.cjs'],
		fileNames: ['mocha.opts'],
	},
	model: {
		extensions: ['model.ts', 'interface.ts', 'model.js'],
	},
	moleculer: {
		extensions: ['service.js', 'service.ts'],
		fileNames: ['moleculer.config.js', 'moleculer.config.json', 'moleculer.config.ts'],
	},
	mustache: {
		icon: 'mustache.png',
		extensions: ['mst'],
	},
	mwb: {
		icon: 'mysql-workbench.svg',
		extensions: ['mwb', 'mwb.beforefix', 'mwb.bak'],
	},
	nextflow: {
		icon: 'nextflow.png',
		extensions: ['nf'],
	},
	nextjs: {
		fileNames: ['next.config.js', 'next.config.ts', 'next.config.cjs', 'next.config.mjs'],
	},
	nginx: {
		extensions: ['nconf'],
		languageIds: ['nginx'],
	},
	nim: {
		extensions: ['nim'],
		languageIds: ['nim'],
	},
	nix: {
		extensions: ['nix'],
	},
	node: {
		extensions: ['webmanifest'],
	},
	notepad: {
		extensions: ['txt'],
		languageIds: ['plaintext'],
	},
	npm: {
		extensions: ['npmignore', 'npmrc'],
		fileNames: ['package.json', 'package-lock.json', 'npm-debug.log', '.npmrc'],
	},
	nsis: {
		extensions: ['nsi', 'nsh'],
	},
	nuget: {
		extensions: ['nuspec', 'nupkg'],
	},
	nunjucks: {
		extensions: ['nunjucks', 'nunjs', 'nj', 'njhtml', 'njk'],
		languageIds: ['nunjucks'],
	},
	nvidia: {
		extensions: ['cl'],
		languageIds: ['opencl'],
	},
	objectivec: {
		languageIds: ['objective-c'],
	},
	objectivecpp: {
		extensions: ['mm'],
		languageIds: ['objective-cpp'],
	},
	ocaml: {
		extensions: ['ml', 'mll', 'mli', 'mly', 'ocamlmakefile', 'merlin'],
	},
	opengl: {
		extensions: ['glsl', 'geom', 'comp', 'tesc', 'tese', 'vs', 'frag', 'vert', 'rchit', 'task'],
	},
	oso: {
		icon: 'oso.png',
		extensions: ['polar'],
	},
	paket: {
		icon: 'paket.png',
		fileNames: ['paket.references', 'paket.dependencies', 'paket.lock', 'paket.local'],
	},
	pascal: {
		icon: 'pascal.png',
		extensions: ['pas'],
		languageIds: ['pascal'],
	},
	pascalproject: {
		icon: 'pascal-project.svg',
		extensions: ['dpr', 'lpr'],
	},
	pdf: {
		extensions: ['pdf'],
	},
	perl: {
		icon: 'perl.png',
		extensions: ['perl', 'pl', 'pm'],
		languageIds: ['perl', 'perl6'],
	},
	phalcon: {
		extensions: ['volt'],
	},
	photoshop: {
		extensions: ['psd'],
	},
	php: {
		extensions: [
			'php',
			'php1',
			'php2',
			'php3',
			'php4',
			'php5',
			'php6',
			'phps',
			'phpsa',
			'phpt',
			'phtml',
			'phar',
		],
		languageIds: ['php'],
	},
	plantuml: {
		extensions: ['puml', 'plantuml'],
		languageIds: ['plantuml'],
	},
	pnpm: {
		fileNames: [
			'pnpm-workspace.yaml',
			'pnpm-workspace.js',
			'pnpm-lock.yaml',
			'pnpm-lock.js',
			'pnpmfile.js',
			'pnpmfile.ts',
			'pnpmfile.cjs',
		],
	},
	postcss: {
		extensions: ['postcss', 'postcssrc', 'pcss', 'sss'],
		fileNames: [
			'postcss.config.js',
			'postcss.config.ts',
			'postcss.config.cjs',
			'postcss.config.mjs',
			'postcss.config.json',
		],
	},
	powerpoint: {
		extensions: ['ppt', 'pptx', 'pptm', 'pot', 'potm', 'potx', 'pps', 'ppsm', 'ppsx', 'ppa', 'ppam'],
	},
	powershell: {
		icon: 'powershell.png',
		extensions: ['ps1', 'psc1', 'psm1', 'ps1xml', 'psd1', 'pssc'],
		languageIds: ['powershell'],
	},
	prettier: {
		fileNames: [
			'.prettierrc',
			'.prettierignore',
			'.prettierrc.js',
			'.prettierrc.ts',
			'.prettierrc.cjs',
			'.prettierrc.json',
			'.prettierrc.yml',
			'.prettierrc.yaml',
			'.prettierrc.toml',
			'prettier.config.js',
			'prettier.config.cjs',
			'prettier.config.ts',
			'prettier.config.coffee',
		],
	},
	prisma: {
		extensions: ['prisma'],
	},
	prolog: {
		icon: 'swi-prolog.svg',
		extensions: ['pro'],
		languageIds: ['prolog'],
	},
	proto: {
		extensions: ['proto'],
	},
	prql: {
		icon: 'database2.svg',
		languageIds: ['prql'],
	},
	pug: {
		icon: 'pug.png',
		extensions: ['pug'],
		languageIds: ['pug', 'jade'],
	},
	puppet: {
		extensions: ['pp'],
		languageIds: ['puppet'],
	},
	purescript: {
		extensions: ['purs', 'purescript'],
	},
	pylite: {
		icon: 'python-lite.svg',
		extensions: ['pyl'],
		languageIds: ['pylite'],
	},
	python: {
		extensions: ['py', 'pyw'],
		languageIds: ['python'],
	},
	racket: {
		extensions: ['rkt'],
	},
	razor: {
		icon: 'razor.png',
		extensions: ['cshtml', 'razor'],
		languageIds: ['razor'],
	},
	react: {
		extensions: ['jsx'],
		languageIds: ['react'],
	},
	react_alt: {
		icon: 'react-alt.svg',
		extensions: ['tsx'],
	},
	reason: {
		extensions: ['re', 'rei'],
	},
	rescript: {
		extensions: ['res', 'resi'],
	},
	rlang: {
		icon: 'rlang.png',
		extensions: ['r', 'R', 'RData', 'rda', 'rds', 'rprofile', 'Rprofile'],
		languageIds: ['r'],
	},
	rollup: {
		fileNames: [
			'rollup.config.js',
			'rollup.config.ts',
			'rollup.config.cjs',
			'rollup.config.mjs',
			'rollup.config.coffee',
		],
	},
	rst: {
		icon: 'rst.png',
		extensions: ['rst'],
	},
	rstudio: {
		extensions: ['rproj'],
	},
	ruby: {
		extensions: ['rb', 'rbs', 'erb', 'gemfile', 'gemspec', 'rake', 'rakefile'],
		fileNames: ['rakefile', 'gemfile', 'gemfile.lock', 'Steepfile'],
		languageIds: ['ruby'],
	},
	rust: {
		extensions: ['rs'],
		languageIds: ['rust'],
	},
	sass: {
		extensions: ['sass', 'scss'],
		languageIds: ['sass', 'scss'],
	},
	scala: {
		extensions: ['scala'],
		languageIds: ['scala'],
	},
	scheme: {
		extensions: ['scm', 'sch', 'ss'],
	},
	sentry: {
		extensions: ['sentryclirc'],
		fileNames: [
			'sentry.client.js',
			'sentry.client.ts',
			'sentry.client.cjs',
			'sentry.server.js',
			'sentry.server.ts',
			'sentry.server.cjs',
			'sentry.properties',
		],
	},
	sequelize: {
		extensions: ['sequelizerc'],
		fileNames: ['.sequelizerc'],
	},
	server: {
		icon: 'server.png',
		extensions: ['http'],
	},
	serverless: {
		icon: 'serverless.png',
		fileNames: ['serverless.yml', 'serverless.yaml'],
	},
	settings: {
		extensions: [
			'ini',
			'conf',
			'properties',
			'load',
			'opt',
			'cnf',
			'config',
			'props',
			'targets',
			'htmlhintrc',
		],
		languageIds: ['ini'],
	},
	'settings-red': {
		extensions: ['makefile', 'mk'],
		fileNames: ['makefile'],
		languageIds: ['makefile'],
	},
	shell: {
		icon: 'shell.png',
		extensions: ['bat', 'sh', 'cmd', 'bash', 'zsh', 'fish'],
		languageIds: ['bat', 'shellscript'],
	},
	signalstore: {
		icon: 'ngrx.svg',
		extensions: [
			'actions.ts',
			'actions.js',
			'actions.jsx',
			'actions.cjs',
			'reducer.ts',
			'reducer.js',
			'reducer.jsx',
			'reducer.cjs',
			'selectors.ts',
			'selectors.js',
			'selectors.jsx',
			'selectors.cjs',
			'effects.ts',
			'effects.js',
			'effects.jsx',
			'effects.cjs',
		],
	},
	singularity: {
		extensions: ['def'],
		fileNames: ['Singularity'],
	},
	sketch: {
		extensions: ['sketch'],
	},
	slim: {
		extensions: ['slim', 'slm'],
	},
	smarty: {
		icon: 'smarty.png',
		languageIds: ['smarty'],
	},
	snowpackjs: {
		fileNames: ['snowpack.config.js', 'snowpack.config.ts', 'snowpack.config.cjs'],
	},
	solidity: {
		extensions: ['sol'],
	},
	source: {
		extensions: ['xml', 'axml', 'xaml', 'pex'],
		languageIds: ['xml'],
	},
	storybook: {
		extensions: [
			'story.js',
			'story.jsx',
			'story.ts',
			'story.tsx',
			'stories.js',
			'stories.jsx',
			'stories.ts',
			'stories.tsx',
			'storybook',
		],
	},
	stylelint: {
		icon: 'stylelint.png',
		extensions: ['stylelintrc', 'stylelintignore', 'stylelintcache'],
		fileNames: [
			'.stylelintrc',
			'.stylelintrc.js',
			'.stylelintrc.ts',
			'.stylelintrc.cjs',
			'.stylelintrc.mjs',
			'.stylelintrc.yml',
			'.stylelintrc.yaml',
			'.stylelintrc.json',
		],
	},
	stylus: {
		extensions: ['styl', 'stylus'],
		languageIds: ['stylus'],
	},
	sublime: {
		extensions: ['sublime-project', 'sublime-workspace'],
	},
	svelte: {
		extensions: ['svelte', 'svelte.js', 'svelte.ts'],
		fileNames: ['svelte.config'],
		languageIds: ['svelte'],
	},
	svg: {
		extensions: ['svg'],
	},
	swift: {
		extensions: ['swift'],
		languageIds: ['swift'],
	},
	symfony: {
		fileNames: ['symfony.lock'],
	},
	tailwind: {
		fileNames: [
			'tailwind.js',
			'tailwind.ts',
			'tailwind.cjs',
			'tailwind.config.js',
			'tailwind.config.ts',
			'tailwind.config.cjs',
		],
	},
	tarkine: {
		extensions: ['tark'],
		languageIds: ['tarkine'],
	},
	taskfile: {
		fileNames: [
			'Taskfile.yml',
			'taskfile.yml',
			'Taskfile.yaml',
			'taskfile.yaml',
			'Taskfile.dev.yml',
			'taskfile.dev.yml',
			'Taskfile.dev.yaml',
			'taskfile.dev.yaml',
			'Taskfile.dist.yml',
			'taskfile.dist.yml',
			'Taskfile.dist.yaml',
			'taskfile.dist.yaml',
		],
	},
	tcl: {
		icon: 'tcl.png',
		extensions: ['tcl'],
	},
	terraform: {
		extensions: ['tf', 'tfvars'],
	},
	tests: {
		icon: 'test.svg',
		extensions: [
			'test.ts',
			'tests.ts',
			'test.tsx',
			'tests.tsx',
			'test-d.ts',
			'test-d.tsx',
			'spec.ts',
			'spec.tsx',
			'unit.ts',
			'unit.tsx',
		],
	},
	testsjs: {
		icon: 'testjs.svg',
		extensions: [
			'test.js',
			'tests.js',
			'test.cjs',
			'tests.cjs',
			'test.jsx',
			'tests.jsx',
			'test.mjs',
			'tests.mjs',
			'test-d.js',
			'test-d.cjs',
			'spec.js',
			'spec.cjs',
			'unit.js',
		],
	},
	tex: {
		extensions: ['texi', 'tex', 'bib'],
		languageIds: ['tex'],
	},
	textile: {
		icon: 'textile.png',
		extensions: ['textile'],
	},
	todo: {
		extensions: ['todo'],
	},
	toml: {
		icon: 'toml.png',
		extensions: ['toml'],
		fileNames: ['@.toml', 'poetry.lock'],
	},
	tslint: {
		fileNames: ['tslint.js', 'tslint.ts', 'tslint.cjs', 'tslint.json'],
	},
	turborepo: {
		fileNames: ['turbo.json'],
		languageIds: ['turbo'],
	},
	twig: {
		icon: 'twig.png',
		extensions: ['twig'],
		languageIds: ['twig'],
	},
	typescript: {
		extensions: ['ts'],
		languageIds: ['typescript', 'typescriptreact'],
	},
	typst: {
		extensions: ['typ'],
		languageIds: ['typst'],
	},
	unity: {},
	unocss: {
		fileNames: ['uno.config.js', 'uno.config.ts', 'uno.config.mjs', 'uno.config.mts'],
		languageIds: ['unocss'],
	},
	url: {
		icon: 'url.png',
	},
	valgrind: {
		extensions: ['supp'],
	},
	vercel: {
		fileNames: ['vercel.json'],
	},
	verilog: {
		extensions: ['verilog', 'v', 'vlg', 'vo', 'vh', 'vhd', 'vhdl'],
	},
	verilog_sys: {
		icon: 'verilog-sys.svg',
		extensions: ['sv', 'svh'],
	},
	video: {
		icon: 'video.png',
		extensions: [
			'mov',
			'webm',
			'mp4',
			'mpg',
			'mpeg',
			'mkv',
			'flv',
			'vob',
			'ogv',
			'ogg',
			'avi',
			'm4v',
			'qt',
			'mp2',
		],
	},
	vim: {
		extensions: ['vim'],
		fileNames: ['.gvimrc', '.vimrc'],
	},
	visualbasic: {
		extensions: ['vb', 'cls', 'frm', 'bas', 'doccls'],
		languageIds: ['visualbasic', 'vb'],
	},
	visualstudio: {
		extensions: [
			'csproj',
			'fsproj',
			'sln',
			'suo',
			'proj',
			'jsproj',
			'sqlproj',
			'vbproj',
			'vcxproj',
			'wixproj',
			'dbproj',
			'lsproj',
			'modelproj',
			'vcproj',
			'wwaproj',
		],
	},
	visualstudiocode: {
		extensions: ['msbuild', 'vscodeignore'],
		fileNames: [
			'vscodeignore.json',
			'extensions.json',
			'launch.json',
			'settings.json',
			'tasks.json',
			'.vscodeignore',
		],
	},
	vitejs: {
		fileNames: [
			'vite.config.js',
			'vite.config.ts',
			'vite.config.cjs',
			'vite.config.cts',
			'vite.config.mjs',
			'vite.config.mts',
		],
	},
	vitest: {
		fileNames: [
			'vitest.config.js',
			'vitest.config.ts',
			'vitest.config.cjs',
			'vitest.config.cts',
			'vitest.config.mjs',
			'vitest.config.mts',
			'vitest-base.config.js',
			'vitest-base.config.ts',
			'vitest-base.config.cjs',
			'vitest-base.config.cts',
			'vitest-base.config.mjs',
			'vitest-base.config.mts',
		],
		languageIds: ['vitest'],
	},
	vr: {
		extensions: ['vr.js', 'vr.ts', 'vr.jsx', 'vr.cjs'],
	},
	vue: {
		extensions: ['vue'],
		languageIds: [
			'vue',
			'vue-directives',
			'vue-sfc-style-variable-injection',
			'vue-interpoloations',
			'vue-injection-markdown',
		],
	},
	webassembly: {
		icon: 'wasm.svg',
		extensions: ['wasm'],
		languageIds: ['webassembly'],
	},
	webpack: {
		fileNames: [
			'webpack.js',
			'webpack.cjs',
			'webpack.ts',
			'webpack.config.js',
			'webpack.config.cjs',
			'webpack.config.mjs',
			'webpack.config.ts',
			'webpack.dev.js',
			'webpack.dev.cjs',
			'webpack.dev.ts',
			'webpack.prod.js',
			'webpack.prod.cjs',
			'webpack.prod.ts',
			'webpack.common.js',
			'webpack.common.cjs',
			'webpack.common.ts',
			'webpack.conf.js',
			'webpack.conf.cjs',
			'webpack.conf.ts',
			'webpack.base.conf.js',
			'webpack.base.conf.cjs',
			'webpack.base.conf.ts',
			'webpack.dev.conf.js',
			'webpack.dev.conf.cjs',
			'webpack.dev.conf.ts',
			'webpack.prod.conf.js',
			'webpack.prod.conf.cjs',
			'webpack.prod.conf.ts',
			'webpack.base.js',
			'webpack.base.cjs',
			'webpack.base.ts',
			'webpack.config.common.js',
			'webpack.config.common.cjs',
			'webpack.config.common.ts',
			'webpack.config.common.babel.js',
			'webpack.config.common.babel.cjs',
			'webpack.config.common.babel.ts',
			'webpack.config.dev.js',
			'webpack.config.dev.cjs',
			'webpack.config.dev.ts',
			'webpack.config.dev.babel.js',
			'webpack.config.dev.babel.cjs',
			'webpack.config.dev.babel.ts',
			'webpack.config.production.babel.js',
			'webpack.config.production.babel.cjs',
			'webpack.config.production.babel.ts',
			'webpack.config.prod.babel.js',
			'webpack.config.prod.babel.cjs',
			'webpack.config.prod.babel.ts',
			'webpack.config.prod.js',
			'webpack.config.prod.cjs',
			'webpack.config.prod.ts',
			'webpack.config.production.js',
			'webpack.config.production.cjs',
			'webpack.config.production.ts',
			'webpack.config.staging.js',
			'webpack.config.staging.cjs',
			'webpack.config.staging.ts',
			'webpack.config.base.js',
			'webpack.config.base.cjs',
			'webpack.config.base.ts',
			'webpack.config.babel.js',
			'webpack.config.babel.cjs',
			'webpack.config.babel.ts',
			'webpack.config.base.babel.js',
			'webpack.config.base.babel.ts',
			'webpack.config.base.babel.cjs',
			'webpack.config.staging.babel.js',
			'webpack.config.staging.babel.ts',
			'webpack.config.staging.babel.cjs',
			'webpack.config.parts.js',
			'webpack.config.parts.ts',
			'webpack.config.parts.cjs',
			'webpack.config.coffee',
			'webpack.config.test.js',
			'webpack.config.test.ts',
			'webpack.config.test.cjs',
			'webpack.test.js',
			'webpack.test.ts',
			'webpack.test.cjs',
			'webpackfile.js',
			'webpackfile.ts',
			'webpackfile.cjs',
		],
	},
	word: {
		extensions: ['doc', 'docm', 'docx', 'dot', 'dotm', 'dotx', 'rtf'],
	},
	xaml: {
		icon: 'xaml.png',
	},
	xi: {
		extensions: ['xi'],
		languageIds: ['xi'],
	},
	yaml: {
		icon: 'yml.svg',
		extensions: ['yml', 'yaml'],
		languageIds: ['yaml'],
	},
	yarn: {
		extensions: ['yarnclean'],
		fileNames: ['yarn.lock', 'yarn-error.log'],
	},
	zephir: {
		extensions: ['zep'],
	},
	zig: {
		extensions: ['zig'],
		languageIds: ['zig'],
	},
	zip: {
		extensions: ['zip', 'rar', '7z', 'tar', 'gz', 'bzip2', 'xz', 'bz2'],
	},
}
