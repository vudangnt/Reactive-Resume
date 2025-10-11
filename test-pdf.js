const pdf = require('pdf-parse');
const fs = require('fs');

const dataBuffer = fs.readFileSync('_Tuấn_Nguyễn_Ngọc.pdf');

console.log('Module:', typeof pdf, pdf.constructor.name);
console.log('Keys:', Object.keys(pdf));

// Try direct call
try {
  pdf(dataBuffer).then(data => {
    console.log('SUCCESS: Extracted', data.text.length, 'chars');
    console.log('First 100 chars:', data.text.substring(0, 100));
  }).catch(e => console.error('ERROR:', e.message));
} catch(e) {
  console.error('SYNC ERROR:', e.message);
}
