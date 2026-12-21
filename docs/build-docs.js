import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { remark } from 'remark';
import remarkHtml from 'remark-html';
import rehypeSlug from 'rehype-slug'
//import remarkPrism from 'remark-prism';
import remarkGfm from 'remark-gfm';
import remarkFrontmatter from 'remark-frontmatter';
import chokidar from 'chokidar';
import { copyFileSync, mkdirSync, rmSync } from 'fs';



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// The Markdown ships in the installed Sutairu package (its docs/ folder), so
// the pages always describe the version the site uses. The real path is used
// so that watch mode follows an `npm link`ed checkout. SUTAIRU_DOCS can point
// to another folder of Markdown pages.
const PACKAGE = fs.realpathSync(path.join(__dirname, '..', 'node_modules', '@merlin-chatou', 'sutairu'));
const SRC = process.env.SUTAIRU_DOCS ? path.resolve(process.env.SUTAIRU_DOCS) : path.join(PACKAGE, 'docs');
// The package has no version level: add it back (/docs/v1/…) from its major version
const { version: packageVersion } = JSON.parse(fs.readFileSync(path.join(PACKAGE, 'package.json'), 'utf-8'));
const VERSION = `v${packageVersion.split('.')[0]}`;

// Output, relative to this script file
const DIST = path.join(__dirname, 'dist');
const STATIC = path.join(__dirname, '..', 'static', 'docs');

if (!fs.existsSync(SRC)) {
  console.error(
    `No docs found at ${SRC}.\n` +
      `@merlin-chatou/sutairu ${packageVersion} does not ship them: install a version that does, ` +
      `or link a local checkout (npm link ../sutairu).`,
  );
  process.exit(1);
}

const manifest = {};

// Clean previous build
rmSync(DIST, { recursive: true, force: true });
rmSync(STATIC, { recursive: true, force: true });

async function buildFile(srcPath) {
  try {
    // Page path inside the package (layout/flex.md), then under the version level
    const page = path.relative(SRC, srcPath);
    const rel = path.join(VERSION, page);
    const outDist = path.join(DIST, rel.replace(/\.md$/, '.html'));
    const outStatic = path.join(STATIC, rel.replace(/\.md$/, '.html'));

    mkdirSync(path.dirname(outDist), { recursive: true });
    mkdirSync(path.dirname(outStatic), { recursive: true });

    const md = fs.readFileSync(srcPath, 'utf-8');

    const file = await remark()
      .use(remarkFrontmatter)
      .use(rehypeSlug)  // Add heading IDs
      .use(remarkGfm)   // For tables
      .use(remarkHeadingClasses) // For adding .hx to <hx>
      .use(remarkNoRelativeLinks) // Pages open in a modal: no links between them yet
      .use(remarkHtml, { sanitize: false })
      .process(md);

    const html = String(file);

    fs.writeFileSync(outDist, html);
    fs.writeFileSync(outStatic, html);

    // Update manifest for navigation
    const slug = page.split(path.sep).join('/').replace(/\.md$/, '');
    manifest[VERSION] ??= [];
    // Watch mode rebuilds a page on every change: list it only once
    if (!manifest[VERSION].includes(slug)) manifest[VERSION].push(slug);
    fs.writeFileSync(path.join(DIST, 'manifest.json'), JSON.stringify(manifest, null, 2));

    console.log('Built:', outStatic);
  } catch (err) {
    console.error('Error building', srcPath, err);
    process.exitCode = 1;
  }
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir)) {
    console.log (entry)
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (full.endsWith('.md')) buildFile(full);
  }
}

// Initial build
walk(SRC);

// Watch mode
if (process.argv.includes('--watch')) {
  chokidar.watch(SRC, { ignoreInitial: true }).on('all', (event, pathChanged) => {
    if (pathChanged.endsWith('.md')) {
      console.log(`[${event}]`, pathChanged);
      buildFile(pathChanged);
    }
  });
  console.log('Watching Markdown files...');
}


function remarkHeadingClasses() {
  return (tree) => {
    const visit = (node) => {
      if (node.type === 'heading') {
        const level = node.depth; // 1..6
        node.data ??= {};
        node.data.hProperties ??= {};
        node.data.hProperties.className = [`h${level}`];
      }

      if (node.children) {
        node.children.forEach(visit);
      }
    };

    visit(tree);
  };
}


// Documentation pages are shown one at a time in DocumentationModal, which
// cannot follow a link to another page. The package writes those links as
// relative .md paths (../layout/flex.md): refuse them until the modal can.
function remarkNoRelativeLinks() {
  const isRelative = (url) => !/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(url);
  return (tree, file) => {
    const found = [];
    const visit = (node) => {
      if ((node.type === 'link' || node.type === 'definition') && isRelative(node.url)) found.push(node.url);
      if (node.type === 'html') {
        for (const [, url] of node.value.matchAll(/href="([^"]*)"/g)) if (isRelative(url)) found.push(url);
      }
      node.children?.forEach(visit);
    };
    visit(tree);
    if (found.length) throw new Error(`relative links are not supported yet: ${found.join(', ')}`);
  };
}
