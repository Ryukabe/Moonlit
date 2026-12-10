// Moonlit build script
// Compiles src/scss/index.scss -> theme.css (minified, for release)
// and ml.css (unminified, for reading). If OBSIDIAN_PATH is set in .env,
// theme.css and manifest.json are also copied into your vault for live reload.

const fs = require('fs');
const path = require('path');
const sass = require('sass');

const root = __dirname;
const srcDir = path.join(root, 'src');
const entry = path.join(srcDir, 'scss', 'index.scss');
const settingsFile = path.join(srcDir, 'style-settings.css');
const watch = process.argv.includes('--watch');

function loadEnv() {
  const envPath = path.join(root, '.env');
  if (!fs.existsSync(envPath)) return {};
  const env = {};
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !line.trim().startsWith('#')) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return env;
}

function build() {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  const banner =
    `/* ${manifest.name} v${manifest.version} - ${manifest.author}\n` +
    `   MIT License. https://github.com/Ryukabe/Moonlit */\n`;
  const settings = fs.existsSync(settingsFile) ? fs.readFileSync(settingsFile, 'utf8').trim() + '\n' : '';

  const compiled = (style) => inlineAssets(sass.compile(entry, { style, loadPaths: [path.join(srcDir, 'scss')] }).css);

  // Inline src/assets/moon.svg wherever the stylesheet says url('ML_MOON_SVG').
  const moonSvg = fs.readFileSync(path.join(srcDir, 'assets', 'moon.svg'), 'utf8').replace(/\s+/g, ' ').replace(/> </g, '><').trim();
  const moonUri = 'data:image/svg+xml,' + encodeURIComponent(moonSvg).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%2F/g, '/').replace(/%3A/g, ':');
  const toUri = (svg) => 'data:image/svg+xml,' + encodeURIComponent(svg.replace(/\s+/g, ' ').replace(/> </g, '><').trim()).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%2F/g, '/').replace(/%3A/g, ':');
  const inlineAssets = (css) =>
    css
      .replace(/url\((['"]?)ML_MOON_SVG\1\)/g, () => `url("${moonUri}")`)
      // url('ML_ASSET:icons/name') inlines src/assets/icons/name.svg
      .replace(/url\((['"]?)ML_ASSET:([^'")]+)\1\)/g, (_, _q, name) =>
        `url("${toUri(fs.readFileSync(path.join(srcDir, 'assets', name + '.svg'), 'utf8'))}")`);

  // The Style Settings block is added verbatim (Sass would strip it from minified output).
  fs.writeFileSync(path.join(root, 'theme.css'), banner + settings + compiled('compressed') + '\n');
  fs.writeFileSync(path.join(root, 'ml.css'), banner + settings + compiled('expanded') + '\n');

  const dest = loadEnv().OBSIDIAN_PATH;
  if (dest) {
    fs.mkdirSync(dest, { recursive: true });
    fs.copyFileSync(path.join(root, 'theme.css'), path.join(dest, 'theme.css'));
    fs.copyFileSync(path.join(root, 'manifest.json'), path.join(dest, 'manifest.json'));
    console.log(`Built and copied to ${dest}`);
  } else {
    console.log('Built theme.css and ml.css (set OBSIDIAN_PATH in .env to copy into your vault)');
  }
}

function safeBuild() {
  try { build(); } catch (err) { console.error(err.message); }
}

safeBuild();

if (watch) {
  let timer;
  fs.watch(srcDir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(safeBuild, 100);
  });
  console.log('Watching src/ for changes...');
}
