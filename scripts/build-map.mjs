/**
 * Р“РµРЅРµСЂР°С†РёСЏ СЃС‚РёР»РёР·РѕРІР°РЅРЅРѕР№ РєР°СЂС‚С‹ Р•РІСЂРѕРїС‹ РґР»СЏ СЂР°Р·РґРµР»Р° В«РњР°СЂС€СЂСѓС‚В».
 * РСЃС‚РѕС‡РЅРёРє Р±РµСЂРµРіРѕРІРѕР№ Р»РёРЅРёРё: Natural Earth 1:50m land (public domain).
 * Р—Р°РїСѓСЃРє: node scripts/build-map.mjs
 */
import fs from 'node:fs';

const W = 1000;
const H = 650;
const PAD = 26;
const LON0 = -9;
const LON1 = 41;
const LAT0 = 41;
const LAT1 = 61;
const COS = Math.cos((52 * Math.PI) / 180);

const raw = JSON.parse(fs.readFileSync('scripts/geo/ne_50m_land.geojson', 'utf8'));

const projectRaw = ([lon, lat]) => [(lon - LON0) * COS, LAT1 - lat];
const corners = [projectRaw([LON0, LAT0]), projectRaw([LON1, LAT1])];
const minX = Math.min(...corners.map((c) => c[0]));
const maxX = Math.max(...corners.map((c) => c[0]));
const minY = Math.min(...corners.map((c) => c[1]));
const maxY = Math.max(...corners.map((c) => c[1]));
const scale = Math.min((W - PAD * 2) / (maxX - minX), (H - PAD * 2) / (maxY - minY));
const offX = (W - (maxX - minX) * scale) / 2;
const offY = (H - (maxY - minY) * scale) / 2;

const project = ([lon, lat]) => {
  const [x, y] = projectRaw([lon, lat]);
  return [offX + (x - minX) * scale, offY + (y - minY) * scale];
};

function rdp(points, eps) {
  if (points.length < 3) return points;
  let maxD = 0;
  let idx = 0;
  const [x1, y1] = points[0];
  const [x2, y2] = points[points.length - 1];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const den = Math.hypot(dx, dy) || 1;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i];
    const d = Math.abs(dy * px - dx * py + x2 * y1 - y2 * x1) / den;
    if (d > maxD) {
      maxD = d;
      idx = i;
    }
  }
  if (maxD > eps) {
    return [...rdp(points.slice(0, idx + 1), eps).slice(0, -1), ...rdp(points.slice(idx), eps)];
  }
  return [points[0], points[points.length - 1]];
}

function ringPath(ring, eps = 1.15) {
  let projected = ring.map(project);
  // РЈ Р·Р°РєСЂС‹С‚РѕРіРѕ РєРѕР»СЊС†Р° РїРµСЂРІР°СЏ Рё РїРѕСЃР»РµРґРЅСЏСЏ С‚РѕС‡РєР° СЃРѕРІРїР°РґР°СЋС‚ вЂ” РґР»СЏ RDP СѓР±РёСЂР°РµРј РґСѓР±Р»СЊ.
  if (
    projected.length > 1 &&
    projected[0][0] === projected[projected.length - 1][0] &&
    projected[0][1] === projected[projected.length - 1][1]
  ) {
    projected = projected.slice(0, -1);
  }
  const simplified = rdp(projected, eps);
  if (simplified.length < 3) return '';
  return (
    'M' +
    simplified.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L') +
    'Z'
  );
}

const parts = [];
for (const feature of raw.features) {
  const geom = feature.geometry;
  if (!geom) continue;
  const polygons = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  for (const poly of polygons) {
    for (const ring of poly) {
      const d = ringPath(ring);
      if (d) parts.push(d);
    }
  }
}
const landPath = parts.join('');

const lonLines = [];
for (let lon = -5; lon <= 40; lon += 5) {
  const [x1, y1] = project([lon, LAT0]);
  const [x2, y2] = project([lon, LAT1]);
  lonLines.push(`M${x1.toFixed(1)},${y1.toFixed(1)}L${x2.toFixed(1)},${y2.toFixed(1)}`);
}
const latLines = [];
for (let lat = 42; lat <= 60; lat += 4) {
  const [x1, y1] = project([LON0, lat]);
  const [x2, y2] = project([LON1, lat]);
  latLines.push(`M${x1.toFixed(1)},${y1.toFixed(1)}L${x2.toFixed(1)},${y2.toFixed(1)}`);
}

const cities = {
  moscow: [37.62, 55.75],
  riga: [24.1, 56.95],
  mitau: [23.72, 56.65],
  libau: [21.0, 56.5],
  konigsberg: [20.5, 54.71],
  pillau: [19.94, 54.64],
  coppenbrugge: [9.42, 52.12],
  amsterdam: [4.9, 52.37],
  zaandam: [4.83, 52.44],
  utrecht: [5.12, 52.09],
  london: [-0.13, 51.51],
  deptford: [-0.02, 51.48],
  portsmouth: [-1.09, 50.8],
  vienna: [16.37, 48.21],
  rawa: [23.62, 50.23],
  berlin: [13.4, 52.52],
  dresden: [13.74, 51.05],
  prague: [14.42, 50.08],
  leipzig: [12.37, 51.34],
  paris: [2.35, 48.86],
  copenhagen: [12.57, 55.68],
  stockholm: [18.07, 59.33],
  warsaw: [21.01, 52.23],
};

const cityPoints = Object.fromEntries(
  Object.entries(cities).map(([key, [lon, lat]]) => {
    const [x, y] = project([lon, lat]);
    return [key, { x: +x.toFixed(1), y: +y.toFixed(1) }];
  }),
);

const out = `// РЎРіРµРЅРµСЂРёСЂРѕРІР°РЅРѕ scripts/build-map.mjs. РќРµ СЂРµРґР°РєС‚РёСЂРѕРІР°С‚СЊ РІСЂСѓС‡РЅСѓСЋ.
// Р‘РµСЂРµРіРѕРІР°СЏ Р»РёРЅРёСЏ: Natural Earth 1:50m land (public domain).
export const MAP_WIDTH = ${W};
export const MAP_HEIGHT = ${H};
export const LAND_PATH = ${JSON.stringify(landPath)};
export const LON_LINES = ${JSON.stringify(lonLines.join(''))};
export const LAT_LINES = ${JSON.stringify(latLines.join(''))};
export const CITY_POINTS = ${JSON.stringify(cityPoints, null, 2)} as const;
`;

fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/map-geometry.ts', out, 'utf8');
console.log('map-geometry.ts:', (out.length / 1024).toFixed(1), 'KB');
console.log(cityPoints);

