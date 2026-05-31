import fs from 'fs';
import * as cheerio from 'cheerio';
const html = fs.readFileSync('temp.html', 'utf8');
const $ = cheerio.load(html);
$('img').each((i, el) => {
  const img = $(el);
  const alt = img.attr('alt') || '';
  const src = img.attr('data-src') || img.attr('src') || '';
  console.log(alt + ' ::: ' + src);
});
