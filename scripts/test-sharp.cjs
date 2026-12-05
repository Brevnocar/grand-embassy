const sharp=require('sharp');
(async()=>{const m=await sharp('_source/peter-kneller.jpg').metadata();console.log(m.width,m.height,m.format);})();
