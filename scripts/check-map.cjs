const fs=require('fs');const t=fs.readFileSync('src/data/map-geometry.ts','utf8');const m=t.match(/LAND_PATH = "(.*)";/);console.log('path chars',m?m[1].length:0);
