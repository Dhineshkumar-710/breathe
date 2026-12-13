/* global console */
import {readFile, readdir} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';

const html=await readFile('dist/index.html','utf8');
if(!html.includes('<div id="root"></div>')||!html.includes('type="module"')) throw new Error('dist/index.html is missing the app root or module script');
const referencedPaths=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1]);
const assetPaths=referencedPaths.filter(p=>p.includes('assets/'));
if(assetPaths.length===0||referencedPaths.some(p=>p.startsWith('/')&&!p.startsWith('//'))) throw new Error(`dist/index.html contains a root-absolute asset path: ${referencedPaths.join(', ')}`);
const files=await readdir('dist/assets'); const js=files.filter(f=>f.endsWith('.js'));
const sizes=await Promise.all(js.map(async f=>({f,size:gzipSync(await readFile(`dist/assets/${f}`)).byteLength})));
const main=sizes.filter(x=>!x.f.toLowerCase().includes('hero')).reduce((a,x)=>a+x.size,0);
if(main<50_000) throw new Error(`main bundle is only ${main} bytes gzipped`);
if(main>=250_000) throw new Error(`main bundle is ${main} bytes gzipped; budget is 250 kB`);
console.log(`build assertions passed: ${main} bytes gzipped main JS`);
