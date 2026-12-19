// Prepara una copia completa del sitio para Capacitor.
// Mantiene la estructura relativa usada por index.html y carga Three.js/pako en local.
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');

function copyTree(from, to) {
  if (!fs.existsSync(from)) throw new Error('No existe la carpeta/archivo requerido: ' + path.relative(root, from));
  const stat = fs.statSync(from);
  if (stat.isDirectory()) {
    fs.mkdirSync(to, { recursive: true });
    for (const name of fs.readdirSync(from)) {
      if (name === 'node_modules' || name === 'www' || name === 'android' || name === '.git') continue;
      copyTree(path.join(from, name), path.join(to, name));
    }
  } else {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
  }
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const name of ['index.html', 'css', 'js', 'data', 'vendor']) {
  copyTree(path.join(root, name), path.join(out, name));
}

for (const name of ['index.html', 'css/styles.css', 'js/main.js', 'js/ui-menu.js',
                    'data/world-map.js', 'data/atlas-assets.js', 'data/war-data.js',
                    'data/extras.js', 'data/historia.js', 'data/historia-ciudades.js',
                    'vendor/three.min.js', 'vendor/pako.min.js']) {
  const file = path.join(out, name);
  if (!fs.existsSync(file)) throw new Error('Falta recurso necesario para Android: ' + name);
}

console.log('Web móvil preparada en www/ con todos los módulos y datos originales.');
