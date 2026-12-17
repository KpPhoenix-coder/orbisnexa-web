// Produce smaller renditions from the local originals. Never replace the originals.
const {readdir, mkdir} = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const root = path.join(__dirname, '..', 'public');

async function render(file, name, width, quality = 82) {
  await sharp(path.join(root, file)).resize({width, withoutEnlargement: true})
    .webp({quality, effort: 5}).toFile(path.join(root, 'responsive', name + '-' + width + '.webp'));
}

async function generate() {
  await mkdir(path.join(root, 'responsive'), {recursive: true});
  // Rasterize the SVG filters once at build time instead of on each visitor's device.
  await sharp(path.join(root, 'scene-particles.svg')).webp({lossless: true})
    .toFile(path.join(root, 'responsive', 'scene-particles.webp'));
  await render('logo.png', 'orbisnest-logo', 360, 94);
  await render('hero-services.webp', 'hero-services', 784);
  for (const name of ['laborbis', 'aamstar']) {
    await render('portfolio/' + name + '.webp', name, 960, 86);
  }
  await render('logo.png', 'orbisnest-logo', 540, 94);
  for (const name of ['hero-services', 'why-orbisnest']) {
    await render(name + '.webp', name, 672);
  }
  for (const file of await readdir(path.join(root, 'portfolio'))) {
    if (file.endsWith('.webp')) await render('portfolio/' + file, file.slice(0, -5), 720, 86);
  }
  for (const file of await readdir(path.join(root, 'blog'))) {
    if (file.endsWith('-1440.webp')) await render('blog/' + file, file.slice(0, -10), 320);
  }
}
generate().catch(error => {console.error(error); process.exitCode = 1;});
