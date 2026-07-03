const pdf = require('pdf-parse');
const fs = require('fs');

const buf = fs.readFileSync('referemcia/catalogo gione.pdf');
new pdf.PDFParse(new Uint8Array(buf)).load().then(() => {
  return new pdf.PDFParse(new Uint8Array(buf)).getText({ partial: [] });
}).then(t => console.log(t)).catch(e => console.error(e));
