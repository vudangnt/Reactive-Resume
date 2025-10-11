// Test pdf-parse version 2.2.4 với cách khác
const fs = require('fs');

// Load thủ công
const pdfParsePath = './node_modules/.pnpm/pdf-parse@2.2.4/node_modules/pdf-parse';
delete require.cache[require.resolve(pdfParse Path)];

try {
  // Try require trực tiếp file chính
  const pdfParse = require(pdfParsePath + '/index.js');
  console.log('Loaded:', typeof pdfParse, Object.keys(pdfParse));
  
  const dataBuffer = fs.readFileSync('_Tuấn_Nguyễn_Ngọc.pdf');
  
  if (pdfParse.PDFParse) {
    const { PDFParse } = pdfParse;
    console.log('Using PDFParse class');
    const parser = new PDFParse({ verbosity: 0 });
    parser.getText(dataBuffer).then(text => {
      console.log('Text length:', text.length);
    }).catch(e => console.error('Error:', e.message));
  }
} catch (e) {
  console.error('Load error:', e.message);
}
