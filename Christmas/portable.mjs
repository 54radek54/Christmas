import {readFile,writeFile} from 'node:fs/promises';
const [page,bundle,license]=await Promise.all(['index.html','evening.js','Three-LICENSE.txt'].map(p=>readFile(p,'utf8')));
await writeFile('Christmas_story.html',page.replace('<script src="evening.js"></script>',()=>`<!-- ${license} -->\n<script>${bundle.replace(/<\/script/gi,'<\\/script')}</script>`));
