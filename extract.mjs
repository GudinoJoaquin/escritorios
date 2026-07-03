import { PDFParse } from 'pdf-parse';
import fs from 'fs';

const buf = fs.readFileSync('referemcia/catalogo gione.pdf');
const arr = new Uint8Array(buf);
const p = new PDFParse(arr);
await p.load();
const text = await p.getText(1);
console.log(text);
