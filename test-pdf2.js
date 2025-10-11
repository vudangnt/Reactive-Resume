const { PDFParse } = require('pdf-parse');
const fs = require('fs');

const dataBuffer = fs.readFileSync('_Tuấn_Nguyễn_Ngọc.pdf');

console.log('PDFParse:', typeof PDFParse);
console.log('Is class?', PDFParse.prototype);
console.log('Methods:', Object.getOwnPropertyNames(PDFParse.prototype));

// Try as class
try {
  const parser = new PDFParse();
  console.log('Parser instance:', parser);
  console.log('Parser methods:', Object.getOwnPropertyNames(Object.getPrototypeOf(parser)));
  
  if (typeof parser.parse === 'function') {
    parser.parse(dataBuffer).then(data => {
      console.log('SUCCESS with .parse():', data.text.length, 'chars');
    }).catch(e => console.error('ERROR:', e.message));
  } else {
    console.log('No parse method');
  }
} catch(e) {
  console.error('Class instantiation error:', e.message);
}
