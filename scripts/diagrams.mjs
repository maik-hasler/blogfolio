// Renders the PlantUML sources in src/assets/diagrams to SVG files next to
// them, so the site serves committed SVGs instead of asking a PlantUML
// server at view time.
//
//   npm run diagrams          render every .puml to .svg
//   npm run diagrams -- --check   fail if an .svg is missing or stale
//
// Rendering needs Java. The PlantUML jar is downloaded once from Maven
// Central (pinned version, checked against its SHA-256) into
// node_modules/.cache. Layout uses PlantUML's built-in Smetana engine, so
// Graphviz isn't needed. Each SVG is stamped with the SHA-256 of its source;
// the check compares stamps, so it doesn't depend on fonts or Java versions.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DIAGRAM_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../src/assets/diagrams');
const PLANTUML_VERSION = '1.2025.4';
const PLANTUML_SHA256 = '1e7964277a6c3907c640af5d584364d42a2ec86aae7d608ea52d2f45fb281c13';
const PLANTUML_URL = `https://repo1.maven.org/maven2/net/sourceforge/plantuml/plantuml/${PLANTUML_VERSION}/plantuml-${PLANTUML_VERSION}.jar`;
const STAMP = /<!-- source-sha256: ([0-9a-f]{64}) -->/;

/** SHA-256 of a diagram source, with line endings normalised (Git on Windows may check out CRLF). */
export function sourceHash(source) {
  return createHash('sha256').update(source.replace(/\r\n/g, '\n')).digest('hex');
}

/** Puts the source hash into an SVG right after its opening tag. */
export function stamp(svg, hash) {
  const unstamped = svg.replace(STAMP, '');
  const end = unstamped.indexOf('>', unstamped.indexOf('<svg')) + 1;
  if (end === 0) throw new Error('not an SVG');
  return `${unstamped.slice(0, end)}<!-- source-sha256: ${hash} -->${unstamped.slice(end)}`;
}

/** The source hash an SVG was stamped with, or undefined. */
export function stampedHash(svg) {
  return svg.match(STAMP)?.[1];
}

/** Names (without extension) of all diagram sources. */
export function diagramNames(dir = DIAGRAM_DIR) {
  return readdirSync(dir).filter((file) => file.endsWith('.puml')).map((file) => file.slice(0, -5)).sort();
}

/** Diagrams whose SVG is missing or was rendered from another version of the source. */
export function staleDiagrams(dir = DIAGRAM_DIR) {
  return diagramNames(dir).filter((name) => {
    const svgPath = join(dir, `${name}.svg`);
    if (!existsSync(svgPath)) return true;
    return stampedHash(readFileSync(svgPath, 'utf8')) !== sourceHash(readFileSync(join(dir, `${name}.puml`), 'utf8'));
  });
}

async function plantumlJar() {
  const cacheDir = resolve(DIAGRAM_DIR, '../../../node_modules/.cache/plantuml');
  const jar = join(cacheDir, `plantuml-${PLANTUML_VERSION}.jar`);
  if (existsSync(jar)) return jar;
  console.log(`Downloading PlantUML ${PLANTUML_VERSION} ...`);
  const response = await fetch(PLANTUML_URL);
  if (!response.ok) throw new Error(`PlantUML download failed: HTTP ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (hash !== PLANTUML_SHA256) throw new Error(`PlantUML jar checksum mismatch: ${hash}`);
  mkdirSync(cacheDir, { recursive: true });
  writeFileSync(jar, bytes);
  return jar;
}

async function render() {
  const names = diagramNames();
  const jar = await plantumlJar();
  execFileSync(
    'java',
    ['-Djava.awt.headless=true', '-jar', jar, '-tsvg', '-Playout=smetana', '-nometadata', '-failfast2', ...names.map((name) => join(DIAGRAM_DIR, `${name}.puml`))],
    { stdio: 'inherit' },
  );
  for (const name of names) {
    const svgPath = join(DIAGRAM_DIR, `${name}.svg`);
    const hash = sourceHash(readFileSync(join(DIAGRAM_DIR, `${name}.puml`), 'utf8'));
    writeFileSync(svgPath, `${stamp(readFileSync(svgPath, 'utf8'), hash)}\n`);
  }
  console.log(`Rendered ${names.length} diagram(s).`);
}

function check() {
  const stale = staleDiagrams();
  if (stale.length) {
    console.error(`Stale or missing SVG for: ${stale.join(', ')}. Run "npm run diagrams".`);
    process.exit(1);
  }
  console.log('All diagram SVGs are up to date.');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--check')) check();
  else await render();
}
