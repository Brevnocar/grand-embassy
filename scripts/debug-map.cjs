const fs=require('fs');
const raw=JSON.parse(fs.readFileSync('scripts/geo/ne_50m_land.geojson','utf8'));
const f=raw.features.find(f=>f.geometry&&f.geometry.type==='Polygon'&&f.geometry.coordinates[0].length>1000);
console.log('found',!!f,f?.geometry.coordinates[0].length);
const ring=f.geometry.coordinates[0];console.log(ring.slice(0,3));
function rdp(points,eps){if(points.length<3)return points;let maxD=0,idx=0;const[x1,y1]=points[0],[x2,y2]=points[points.length-1];const dx=x2-x1,dy=y2-y1;const den=Math.hypot(dx,dy)||1;for(let i=1;i<points.length-1;i++){const[px,py]=points[i];const d=Math.abs(dy*px-dx*py+x2*y1-y2*x1)/den;if(d>maxD){maxD=d;idx=i}}if(maxD>eps){return [...rdp(points.slice(0,idx+1),eps).slice(0,-1),...rdp(points.slice(idx),eps)];}return[points[0],points[points.length-1]]}
console.log('rdp len',rdp(ring.map(([a,b])=>[a,b]),0.55).length);
