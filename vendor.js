// Copia three.js y pako desde node_modules a vendor/ para que la app funcione sin CDN (offline).
//   npm install && npm run vendor
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const jobs = [
  ['node_modules/three/build/three.min.js', 'vendor/three.min.js'],
  ['node_modules/pako/dist/pako.min.js',    'vendor/pako.min.js'],
];
fs.mkdirSync(path.join(root, 'vendor'), { recursive: true });
for (const [from, to] of jobs) {
  const src = path.join(root, from);
  if (!fs.existsSync(src)) { console.error('Falta ' + from + ' — ejecuta primero: npm install'); process.exit(1); }
  fs.copyFileSync(src, path.join(root, to));
  console.log('OK  ' + to);
}
