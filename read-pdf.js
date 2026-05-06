const fs = require('fs');
const pdf = require('pdf-parse');

const filePath = 'D:\\whitman\\西餐类书籍\\综合西餐类书籍\\the complete book of butchering.pdf';

let dataBuffer = fs.readFileSync(filePath);

pdf(dataBuffer).then(function(data) {
    console.log('=== PDF Info ===');
    console.log('Pages:', data.numpages);
    console.log('Info:', JSON.stringify(data.info, null, 2));
    console.log('\n=== First 15000 chars ===');
    console.log(data.text.substring(0, 15000));
}).catch(err => {
    console.error('Error:', err.message);
});
