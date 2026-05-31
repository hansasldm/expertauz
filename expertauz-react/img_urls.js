import fs from 'fs';
const html = fs.readFileSync('temp.html', 'utf8');
const matches = html.match(/<img[^>]+>/gi);
if(matches) matches.forEach(m => console.log(m));
