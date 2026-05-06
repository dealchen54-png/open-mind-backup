const fs = require('fs');
const pdf = require('pdf-parse');

const filePath = 'D:\\whitman\\西餐类书籍\\综合西餐类书籍\\the complete book of butchering.pdf';

let dataBuffer = fs.readFileSync(filePath);

pdf(dataBuffer).then(function(data) {
    const text = data.text;
    const totalChars = text.length;
    
    // Extract the section from 15% to 35% where cattle butchering content is
    const start = Math.floor(totalChars * 0.15);
    const end = Math.floor(totalChars * 0.35);
    const section = text.substring(start, end);
    
    console.log('Section length:', section.length);
    
    // Find key sections
    const primalIdx = section.toLowerCase().indexOf('primal');
    const chuckIdx = section.toLowerCase().indexOf('chuck');
    const roundIdx = section.toLowerCase().indexOf('round');
    const loinIdx = section.toLowerCase().indexOf('loin');
    const ribIdx = section.toLowerCase().indexOf('rib');
    
    console.log('Key term positions:');
    console.log('  primal:', primalIdx);
    console.log('  chuck:', chuckIdx);
    console.log('  round:', roundIdx);
    console.log('  loin:', loinIdx);
    console.log('  rib:', ribIdx);
    
    // Extract from where beef content starts to end of section
    // Look for "Beef, Bison" which starts Chapter 3
    const beefStart = section.indexOf('Beef, Bison');
    console.log('Beef, Bison start:', beefStart);
    
    if (beefStart !== -1) {
        const ch3and4 = section.substring(beefStart);
        fs.writeFileSync('chapter3_4_full.txt', ch3and4);
        console.log('\nSaved chapter 3&4 content, length:', ch3and4.length);
        
        // Show portion around primal cuts
        console.log('\n=== Text around primal cuts ===');
        console.log(ch3and4.substring(primalIdx - 500, primalIdx + 3000));
    }
    
}).catch(err => {
    console.error('Error:', err.message);
});
