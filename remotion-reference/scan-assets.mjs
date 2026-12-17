// lists public/assets/* into src/assets.json so scenes can use supplied photos / b-roll
import fs from 'node:fs';
const files = fs.existsSync('public/assets') ? fs.readdirSync('public/assets') : [];
fs.writeFileSync('src/assets.json', JSON.stringify(files));
console.log('assets:', files.length ? files.join(', ') : '(none)');
