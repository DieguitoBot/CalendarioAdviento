import {readFileSync,existsSync,readdirSync,statSync,mkdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve,relative} from 'node:path';
const root=resolve(import.meta.dirname,'..');
const manifest=JSON.parse(readFileSync(resolve(root,'design/ASSETS_MANIFEST.json'),'utf8'));
const entries=[];function walk(value){if(Array.isArray(value))value.forEach(walk);else if(value&&typeof value==='object'){if(value.path)entries.push(value);else Object.values(value).forEach(walk);}}walk(manifest.assets);
const missing=entries.filter(item=>!existsSync(resolve(root,item.path))).map(item=>item.path);
const wrongDimensions=[];const wrongSizes=[];
for(const item of entries){if(missing.includes(item.path))continue;const buffer=readFileSync(resolve(root,item.path));if(buffer.length!==item.sizeBytes)wrongSizes.push(item.path);if(item.format==='svg'){const box=buffer.toString().match(/viewBox="([^"]+)"/);if(box&&box[1]!==item.viewBox)wrongDimensions.push(item.path);}}
const hashes=new Map();for(const item of entries){if(missing.includes(item.path))continue;const digest=createHash('sha256').update(readFileSync(resolve(root,item.path))).digest('hex');hashes.set(digest,[...(hashes.get(digest)||[]),item.path]);}
const pending=[...manifest.pending.characters,...manifest.pending.days,...manifest.pending.interactions].filter(p=>!existsSync(resolve(root,p)));
const result={originalFiles:entries.length,missing,wrongDimensions,wrongSizes,duplicates:[...hashes.values()].filter(paths=>paths.length>1),pendingIllustrations:pending,originalBytes:entries.reduce((n,item)=>n+(existsSync(resolve(root,item.path))?statSync(resolve(root,item.path)).size:0),0)};
console.log(JSON.stringify(result,null,2));mkdirSync(resolve(root,'reports'),{recursive:true});writeFileSync(resolve(root,'reports/assets-audit.json'),JSON.stringify(result,null,2)+'\n');if(missing.length||wrongDimensions.length)process.exitCode=1;
