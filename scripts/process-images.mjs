/**
 * Обработка исходников из _source/ в WebP для public/images/.
 * Запуск: node scripts/process-images.mjs
 * Требуется sharp (devDependency).
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT = path.resolve('public/images');
fs.mkdirSync(OUT, { recursive: true });

const VARIANTS = {
  'peter-kneller': [700, 1100],
  'peter-russian-dress': [700, 1000],
  'peter-holland': [700],
  'peter-saardam': [600, 850],
  'route-map-1699': [1010],
  'embassy-storck': [1000, 1600, 2200],
  'practice-fight': [900, 1400, 1600],
  'deptford-maclise': [900, 1400, 2000],
  'deptford-plan': [900, 1400],
  'zaandam-interior': [900, 1400],
  'wildianum': [1000, 1600, 2200],
  'lefort': [700, 1000],
  'leopold-i': [700, 1100],
  'amsterdam-ij': [900, 1400],
  'shipyard': [1000, 1600, 2200],
  'london-hollar': [1000, 1600, 2200],
  'vienna': [1000, 1600, 2200],
  'konigsberg': [900, 1400],
  'riga': [900, 1400],
  'medal-voyage': [700, 1100],
  'menshikov': [700, 1000],
  // Добавляются после повторной загрузки, если доступны:
  'embassy-amsterdam': [1000],
  'open-list': [1000],
  'krekshin-hague': [1000],
  'krekshin-return': [1000],
  'golovin': [700, 1000],
  'william-iii': [700],
  'augustus-ii': [700],
  'sophia-hanover': [700],
  'sophia-charlotte': [700],
  'amsterdam-micker': [1000, 1500],
  'europe-ortelius': [1200, 1800],
  'medal-grand-embassy': [1000],
  'audience-hague': [470],
};

const meta = {};

for (const [key, widths] of Object.entries(VARIANTS)) {
  const candidates = fs
    .readdirSync('_source')
    .filter((f) => f.startsWith(key + '.'))
    .sort((a, b) => (a.endsWith('.png') ? -1 : 1));
  if (!candidates.length) {
    console.log('skip (нет исходника):', key);
    continue;
  }
  const input = path.join('_source', candidates[0]);
  const image = sharp(input, { failOn: 'none' }).rotate();
  const m = await image.metadata();
  const sourceWidth = m.width || 0;
  const generated = [];

  for (const width of widths) {
    if (sourceWidth && sourceWidth < width * 0.85) continue;
    const filename = `${key}-${width}.webp`;
    const info = await sharp(input, { failOn: 'none' })
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(path.join(OUT, filename));
    generated.push({ width: info.width, height: info.height, file: filename });
    console.log('ok', filename, `${info.width}x${info.height}`);
  }

  // Если исходник меньше минимальной ширины, сохраняем один вариант в натуральную ширину.
  if (!generated.length) {
    const width = Math.min(sourceWidth || 1200, 1600);
    const filename = `${key}-${width}.webp`;
    const info = await sharp(input, { failOn: 'none' })
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toFile(path.join(OUT, filename));
    generated.push({ width: info.width, height: info.height, file: filename });
    console.log('ok (single)', filename, `${info.width}x${info.height}`);
  }

  meta[key] = {
    width: generated[generated.length - 1].width,
    height: generated[generated.length - 1].height,
    variants: generated,
  };
}

fs.writeFileSync('scripts/image-dimensions.json', JSON.stringify(meta, null, 2), 'utf8');
console.log('Готово. public/images/ и scripts/image-dimensions.json обновлены.');
