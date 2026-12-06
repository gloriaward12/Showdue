const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const assets = {
  'festival-header.jpg': 'image/jpeg',
  'AFCRA_Funder_Event_Comparison.pdf': 'application/pdf',
  'Showdue_Presenter_Card.pdf': 'application/pdf'
};
function embed(source) {
  for (const [file, mime] of Object.entries(assets)) {
    const bytes = fs.readFileSync(path.join(root, file));
    // Embed URLs only. Download filenames are deliberately kept readable.
    source = source.replaceAll('href="'+file+'"', 'href="data:'+mime+';base64,'+bytes.toString('base64')+'"');
    source = source.replaceAll('url("'+file+'")', 'url("data:'+mime+';base64,'+bytes.toString('base64')+'")');
  }
  return source;
}
const html = read('index.html');
const tags = [...html.matchAll(/<script src="([^"]+\.js)"><\/script>/g)];
const scripts = tags.map(m => embed(read(m[1]))).join('\n');
const shell = html.slice(0,tags[0].index) + '<script>\n'+scripts+'\n</script>' + html.slice(tags.at(-1).index+tags.at(-1)[0].length);
const output = shell.replace('<link rel="stylesheet" href="styles.css">', () => '<style>'+embed(read('styles.css'))+'</style>');
fs.mkdirSync(path.join(root,'dist'),{recursive:true});
fs.writeFileSync(path.join(root,'dist','index.html'),output);
