// images.mjs — gera as versões responsivas (AVIF, WebP e JPEG) das fotografias oficiais com o sharp local.
// Origem: src/assets/img/official/ (originais intocados). Saída: dist/assets/img/o/<key>-<largura>.<ext>.
// Cache em .cache/img para não recodificar em cada build.
import sharp from 'sharp';
import { mkdirSync, existsSync, copyFileSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { images } from '../src/images.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src', 'assets', 'img', 'official');
const CACHE = join(ROOT, '.cache', 'img');
export const WIDTHS = [480, 800, 1200, 1600, 2400];
const FORMATS = { avif: { avif: { quality: 52, effort: 3 } }, webp: { webp: { quality: 74 } }, jpg: { jpeg: { quality: 78, mozjpeg: true } } };

// Larguras disponíveis para uma fonte de largura w: as do conjunto que cabem + a largura nativa (nunca amplia).
export const widthsFor = (w) => {
  const set = WIDTHS.filter((x) => x < w * 0.92);
  set.push(w);
  return [...new Set(set)].sort((a, b) => a - b);
};

export async function buildImages(distDir) {
  mkdirSync(CACHE, { recursive: true });
  const out = join(distDir, 'assets', 'img', 'o');
  mkdirSync(out, { recursive: true });
  const meta = {};
  const jobs = [];
  for (const [key, info] of Object.entries(images)) {
    const file = join(SRC, info.file);
    if (!existsSync(file)) throw new Error(`Fotografia em falta: ${info.file} (${key})`);
    const m = await sharp(file).metadata();
    if (m.orientation > 4) [m.width, m.height] = [m.height, m.width]; // EXIF: as versões geradas saem já rodadas
    const ws = widthsFor(m.width);
    meta[key] = { width: m.width, height: m.height, widths: ws };
    const stamp = `${statSync(file).mtimeMs}-${statSync(file).size}-${JSON.stringify(info.grade ?? '')}`;
    for (const w of ws) for (const [ext, opt] of Object.entries(FORMATS)) {
      const name = `${key}-${w}.${ext}`;
      const stampFile = join(CACHE, name + '.stamp');
      const cached = join(CACHE, name);
      jobs.push(async () => {
        const fresh = existsSync(cached) && existsSync(stampFile) && readFileSync(stampFile, 'utf8') === stamp;
        if (!fresh) {
          const src = sharp(file).rotate().resize({ width: w, withoutEnlargement: true });
          await (info.grade ? src.modulate(info.grade) : src).toFormat(Object.keys(opt)[0], Object.values(opt)[0]).toFile(cached);
          writeFileSync(stampFile, stamp);
        }
        copyFileSync(cached, join(out, name));
      });
    }
  }
  // concorrência limitada
  const queue = [...jobs];
  await Promise.all(Array.from({ length: 4 }, async () => { for (let j; (j = queue.shift());) await j(); }));
  return meta;
}

// Logótipo, favicons e imagem Open Graph (derivados dos ficheiros oficiais).
export async function buildBrandAssets(distDir) {
  const img = join(distDir, 'assets', 'img');
  mkdirSync(img, { recursive: true });
  copyFileSync(join(SRC, 'baliboLogoWhite.png'), join(img, 'logo-white.png'));
  const fav = await sharp(join(SRC, 'favBalibo2.png')).resize({ width: 120 }).toBuffer();
  for (const [size, name] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png']]) {
    const inner = Math.round(size * 0.72);
    const emblem = await sharp(fav).resize({ width: inner, height: inner, fit: 'inside' }).toBuffer();
    await sharp({ create: { width: size, height: size, channels: 4, background: '#191b18' } })
      .composite([{ input: emblem, gravity: 'centre' }]).png().toFile(join(img, name));
  }
  // OG 1200×630: fotografia oficial sobre o soco, com o logótipo oficial
  const photo = await sharp(join(SRC, 'trust/IMG_1683-full.jpg')).rotate().extract({ left: 0, top: 850, width: 2000, height: 1050 }).resize(1200, 630).modulate({ brightness: 0.7, saturation: 0.8 }).toBuffer();
  const logo = await sharp(join(SRC, 'baliboLogoWhite.png')).resize({ width: 380 }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#191b18' } })
    .composite([{ input: photo, left: 0, top: 0 }, { input: logo, left: 48, top: 40 }]).jpeg({ quality: 84 }).toFile(join(img, 'og-default.jpg'));
}
