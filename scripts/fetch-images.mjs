/**
 * Загрузка исходников изображений с Wikimedia Commons.
 * Запуск: node scripts/fetch-images.mjs
 *
 * Скрипт скачивает только выбранные файлы в _source/ (не в public/).
 * Метаданные лицензий хранятся в IMAGE_SOURCES.md и src/lib/images.ts.
 * Перед повторным запуском убедитесь, что условия лицензий не изменились.
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('_source');
fs.mkdirSync(OUT, { recursive: true });

const UA = 'GrandEmbassySchoolProject/1.0 (educational non-commercial site)';

// title — точное имя файла на Commons; width — желаемая ширина превью.
const FILES = [
  ['peter-kneller', 'File:Peter I by Kneller.jpg', 1600],
  ['peter-russian-dress', 'File:Peter I in russian dress during Grand Embassy.jpg', 1200],
  ['peter-holland', 'File:Peter I in Holland.jpg', 900],
  ['peter-saardam', 'File:Peter I in Saardam.jpg', 900],
  ['route-map-1699', 'File:Peter I in 1697-98.jpg', 1100],
  ['embassy-amsterdam', 'File:Grand Embassy arrives in Amsterdam.jpg', 1100],
  ['embassy-storck', 'File:Abraham Storck - Bezoek van het Moskovisch gezantschap aan Amsterdam, 1697.jpg', 2400],
  ['practice-fight', 'File:Practice fight of the Dutch Fleet in the honour of Tzar Peter the Great, 1 Sept 1697 by Abrakham Storck (fragment 1).JPG', 1600],
  ['deptford-maclise', 'File:Peter the Great at Deptford Dockyard.png', 2200],
  ['deptford-plan', 'File:Pierre-Charles Canot - Geometrical Plan of his Majesty\'s Dockyard, Deptford - B1978.43.277 - Yale Center for British Art.jpg', 1800],
  ['zaandam-interior', 'File:Interieur van het huis van Peter I de Grote, tsaar van Rusland, te Zaandam, RP-P-1905-4086.jpg', 1800],
  ['wildianum', 'File:Tsaar Peter de Grote bezoekt het Museum Wildianum Museum Wildianum (titel op object), RP-P-1938-1300.jpg', 2200],
  ['open-list', 'File:Open list - Peter I (Petr Mikhailov)\'s journey (1697, RGADA).jpg', 1053],
  ['krekshin-hague', 'File:History of Peter I (Krekshin) - Russian Embassy in Hague.jpg', 1500],
  ['krekshin-return', 'File:History of Peter I (Krekshin) - Return to Moscow.jpg', 1500],
  ['lefort', 'File:Lefort Musscher 1698.jpg', 1000],
  ['golovin', 'File:Портрет графа Федора Алексеевича Головина. грав.Шенк Петер 1706.jpg', 1000],
  ['william-iii', 'File:King William III of England.jpg', 900],
  ['leopold-i', 'File:Portrait paintings of Leopold I, Holy Roman Emperor, Ambras Castle.jpg', 1400],
  ['augustus-ii', 'File:Portrait of Augustus II the Strong.jpg', 900],
  ['sophia-hanover', 'File:Jan Frans van Douven - Bildnis der Sophie von der Pfalz, Kurfürstin von Hannover, Herzogin von Braunschweig-Lüneburg (1630-1714) - 4089 - Bavarian State Painting Collections.jpg', 1000],
  ['sophia-charlotte', 'File:Weidemann - Sophia Charlotte of Hannover.png', 800],
  ['amsterdam-micker', 'File:Jan Micker - Bird\'s Eye View of Amsterdam (ca. 1652).jpg', 1600],
  ['amsterdam-ij', 'File:The Y at Amsterdam viewed from Mussel Pier.jpg', 1800],
  ['shipyard', 'File:Admiraliteits Scheepswerf Amsterdam.jpg', 2400],
  ['london-hollar', 'File:17th century map of London (W.Hollar).jpg', 2400],
  ['vienna', 'File:Vienna austriae detail.jpg', 2400],
  ['konigsberg', 'File:Städte Königsbergs (1626).jpg', 1800],
  ['riga', 'File:Riga - btv1b53235809g (1 of 2).jpg', 1800],
  ['europe-ortelius', 'File:Abraham Ortelius Map of Europe.jpg', 2000],
  ['medal-grand-embassy', 'File:Grand Embassy of Peter the Great\'s medal.jpg', 1000],
  ['medal-voyage', 'File:Medal - Peter I\'s first voyage, 1697.jpg', 1400],
  ['audience-hague', 'File:Audience of Russian ambassadors in The Hague (fragment).jpg', 470],
  ['menshikov', 'File:Aleksander Danilovich Menshikov (1698) 01.jpg', 1000],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(title, width) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&titles=' +
    encodeURIComponent(title) +
    `&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=${width}&format=json`;
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    const text = await res.text();
    if (text.startsWith('{')) return JSON.parse(text);
    await sleep(4000 * (attempt + 1));
  }
  throw new Error('Commons API rate limit: ' + title);
}

for (const [key, title, width] of FILES) {
  const json = await api(title, width);
  const page = Object.values(json.query.pages)[0];
  if (!page.imageinfo) {
    console.warn('MISSING', key, title);
    continue;
  }
  const info = page.imageinfo[0];
  const src = info.thumburl || info.url;
  const ext = src.split('?')[0].split('.').pop().toLowerCase();
  const file = path.join(OUT, `${key}.${ext}`);
  const res = await fetch(src, { headers: { 'User-Agent': UA } });
  if (!res.ok) {
    console.warn('FAILED', key, res.status);
    continue;
  }
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  console.log('saved', key, info.width + 'x' + info.height, '->', path.basename(file));
  await sleep(1500);
}

console.log('Готово. Исходники в _source/.');
