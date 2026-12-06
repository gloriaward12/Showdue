const fs=require('node:fs'),path=require('node:path');
const root=__dirname;
const tags=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"]+)"><\/script>/g)];
module.exports=tags.map(m=>fs.readFileSync(path.join(root,m[1]),'utf8')).join('\n');
