/* global console */
import sharp from 'sharp'; import {mkdir} from 'node:fs/promises';
await mkdir('public',{recursive:true}); await sharp('public/favicon.svg').resize(180,180).png().toFile('public/apple-touch-icon.png'); console.log('generated public/apple-touch-icon.png from public/favicon.svg');
