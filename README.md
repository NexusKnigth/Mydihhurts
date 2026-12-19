# Mundo · 4.399 km

Mundo 3D interactivo (Three.js + WebGL): terreno procedural, reinos, ciudades, guerras, clima, estaciones y atlas geográfico.

## Estructura

```
index.html          Página y HUD
css/styles.css      Estilos
js/main.js          Motor y lógica del mundo
js/ui-menu.js       Menú móvil / reorganización de botones
data/world-map.js   Planos raster del terreno + metadatos (reinos, ciudades)
data/atlas-assets.js  Iconos, fondos y banderas
data/war-data.js    Datos de guerra
scripts/vendor.js   Copia three.js y pako a vendor/ (modo offline)
.github/workflows/pages.yml   Despliegue automático a GitHub Pages
```

## Ejecutar en local

No se puede abrir con doble clic en algunos navegadores si bloquean scripts locales; lo más fiable es un servidor estático:

```bash
npm start            # http://localhost:8080
# o bien
python3 -m http.server 8080
```

Por defecto `three.js` y `pako` se cargan desde CDN (cdnjs / jsDelivr). Para usarlos sin internet:

```bash
npm install
npm run vendor       # crea vendor/three.min.js y vendor/pako.min.js
```

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub y sube todo el contenido de esta carpeta (rama `main`).
2. En **Settings → Pages**, elige **Source: GitHub Actions**.
3. Cada `git push` a `main` despliega la app; la URL aparece en la pestaña **Actions**.

```bash
git init -b main
git add .
git commit -m "Mundo 4.399 km"
git remote add origin https://github.com/TU_USUARIO/mundo-4399km.git
git push -u origin main
```

## Cambios de esta versión

- **Terreno limpio:** se eliminaron las líneas de frontera que estaban grabadas dentro de las capas de bioma (producían rejillas y manchas verdes sueltas), las motas aisladas y los huecos circulares; los biomas (selva, pantano, sabana, magma, desierto, nieve) son ahora regiones continuas con bordes suaves. Los árboles solo aparecen dentro de su bioma.
- **Hierba más uniforme:** menos contraste en el ruido de color del suelo, para que no se vean manchas verdes aleatorias al mirar el mapa completo.
- **Lago:** la etiqueta del lago pasó del laguito del cráter (493, 14) al lago alargado con islas y bahías al final del río Montcortia, cerca de Novo (474, 84).

## Cambios de terreno de esta versión

- **Mapa y mar originales intactos** (896×896, mismo océano que el archivo original).
- **Istmo cortado:** Bulgarvia queda separada de Spikgdor por un canal de mar abierto en el borde este.
- **Pysiland:** se cortaron los caminos finos de tierra que unían las islas del archipiélago.
- **Cordilleras más altas:** factor `MTF` en `js/main.js` (1,65; pon 1.0 para la altura anterior).
- **Rendimiento en móvil:** sin antialias, resolución interna reducida, 30 fps, menos árboles.

## Ciudades y rendimiento (v4)

- **Detalle urbano al acercarte:** las manzanas se construyen ordenadas por distancia (primero lo que tienes delante), en tandas con presupuesto de tiempo y sin cancelarse a cada paso; no se reconstruye mientras vuelas a velocidad de crucero (>4,5 km/s), solo al frenar.
- **Menos calor en móvil:** radio de detalle 1,7 km (3,4 km en escritorio), sin microdetalles (balcones, toldos, cornisas), menos coches/peatones (actualizados a ~15 Hz) y subida a la GPU solo de lo usado y cada 3 tandas, en vez de ~30 MB por fotograma.
- **Resplandor nocturno:** se desvanece al entrar en la ciudad (antes dibujaba sprites gigantes sin parar).
- Ajustes en `LOWD`, `URB_RN` y `URB_STEP` (`js/main.js`, junto a `regenB`).

## Simulador de desastres (v5)

- **🌋 Desastres:** terremoto, tsunami, meteorito, volcán, tornado, huracán, inundación e incendio. Eliges **intensidad** y **tamaño**, y el **lugar**: delante de la cámara, una ciudad de la lista o **🎯 Tocar mapa** (en el mundo 3D o en el minimapa). **🎲 Aleatorio** y **♾ Auto** lanzan desastres solos.
- **Efectos en ciudades:** cada manzana acumula daño (los edificios bajan de altura, se oscurecen, aparecen escombros, llamas y humo). Un parte en el panel resume daño % y víctimas estimadas por ciudad. **🧱 Reconstruir** lo restaura todo.
- **Cicatrices en el terreno:** suelo quemado/ceniza y lodo (cuarta textura `uT4`); los árboles no vuelven a crecer en zonas calcinadas. El volcán pinta magma nuevo.
- **🏔 Terreno:** pinceles de pradera, bosque, taiga, nieve, selva, sabana, desierto, pantano, magma, volcán, montaña, cumbre nevada, colinas, aplanar, tierra, mar y restaurar. Radio y fuerza ajustables; también se pinta sobre el minimapa.
- **Realismo:** ciclo día/noche continuo (**🕒 Ciclo**), viento en árboles, playa húmeda y estratos de roca en pendientes.
- Todo el código nuevo está en `js/main.js`, bloque «SIMULADOR v5» (tras el menú de desastres antiguo).

## Novedades v6

- **Ciudades que se generan al acercarte**: el detalle se prepara en segundo plano, mira hacia donde vuelas y reemplaza al bloque lejano con un fundido (ya no hay huecos ni edificios que se deshacen).
- **🏆 Juego** (botón en el menú): puntos, 21 logros, 8 misiones, presupuesto 🪙, defensa (evacuar, dique, cortafuegos, escudo) y alertas con cuenta atrás.
- **Desastres nuevos**: ⚡ tormenta eléctrica, 🌫 invierno volcánico, ☢ pandemia, 🦖 criatura gigante, 🌡 ola de calor y 🧊 era glacial.
- **Consecuencias**: reconstrucción automática con ruinas que quedan de recuerdo, países más golpeados y noticias que reaccionan en el panel «Noticias / Mundo».
- **Guardado**: 3 ranuras + autoguardado, exportar/importar archivo y ⏪ deshacer desastre. Guarda daños, ruinas, víctimas, puntos, logros, defensas, cámara, estación y ediciones del terreno.
- **Sonido** sintetizado (sin archivos): cada desastre suena distinto y la música de tensión sube de tono con el caos.

## v8
- Micro-estados títere (Ducado de Laire, etc.) y cayos independientes; ciudades costeras en todos los países; bases militares (mín. 3 por país, 10 en superpotencias).
- Biomas del archivo .wbox: pantano, yermo, hongos y lava (`data/extras.js`), más pantano costero en Paragrol.
- Cayo Paragrino separado por un canal, con puente de carretera y puertos en toda su costa.
- Anillo de Avian circular; aldeas convertidas en ciudades pequeñas con rascacielos.
- Ola visible de tsunami, grieta en terremotos, marejada de huracán, camiones de carga entre ciudades.
- Noticias sin "undefined" y con parte meteorológico; botones 💾 Guardar / 📂 Cargar.

## v11 · Rendimiento
- Eliminados los camiones de carga (se mantiene el puente de Cayo Paragrino).
- Móvil: resolución interna más baja (0,7× con mínimo adaptativo 0,45×), efectos a ~30 fps, minimapa menos frecuente.
- El juego se pausa por completo cuando la pestaña/app está en segundo plano.
- Fugas de memoria corregidas: caminos rurales que se acumulaban al moverte, geometrías/texturas de combates, ciudades, barcos y ejércitos que no se liberaban; autoguardado cada 5 min en reposo.
- v13 (móvil, GPU): malla de terreno 96×96 en vez de 144×144, sombras del terreno con 6 pasos en vez de 16, nubes con 10 pasos en vez de 22 y agua con profundidad barata (sin ruido por píxel).
- v14: etiquetas más pequeñas y translúcidas (se desvanecen con la distancia); menús/paneles a la derecha (no tapan el centro); lejanía más suave (sin ruido fino del terreno a distancia y más bruma a gran altura).
- v15: bruma y opacidad de etiquetas más moderadas.

## Novedades v17

- Calidad: Baja / Media / Alta / Auto (cambia sola según los FPS).
- 🔎 Buscar lugar: ciudades y pueblos (vuela hasta allí).
- 🏷 Etiquetas (todas / ciudades / ocultas) y 🔠 tamaño.
- 📍 Fichas al acercarte a un pueblo o ciudad.
- ✏ Renombrar el lugar más cercano (se guarda en el navegador).
- 📸 Modo foto, 📊 contador de FPS.
- 🔈 Sonido ambiente (viento, olas, campanas, aves, grillos) y 🎶 música según la estación.
- Más vida: aves, caravanas entre ciudades, más animales y barcos según la calidad; la gente duerme de noche.

## Historia real (v18)

Las fichas usan `data/historia.js`, resumido de las 15 crónicas. Cada ciudad con historia propia la muestra;
si no la tiene, muestra la historia de su país; y si tampoco hay, dice «Sin crónicas registradas».
Para añadir más: edita `cities` (clave = nombre original sin acentos y en minúsculas) o `countries`.

## v18.1 · Fichas de ciudad

- **Fichas visibles al acercarte:** antes la ficha de una ciudad solo aparecía si estabas a menos de ~1,25 × su radio y por debajo de 2.500 m de altura. Ahora aparece al acercarte desde una distancia y altura normales de vuelo (hasta ~2,2 × radio y ~1,2 × radio de altura, con mínimo de 6 km y 2,5 km).
- Las fichas de pueblo siguen apareciendo solo a poca altura.
- Las crónicas citan 18 ciudades por su nombre. Las demás muestran la historia de su país (si aparece en las crónicas) o «Sin crónicas registradas».

## v18.2 · Historia de todas las ciudades

- `data/historia-ciudades.js`: texto para las 289 ciudades, por índice (`cityIdx`), y 42 países nuevos.
- Las 19 ciudades citadas en las crónicas usan el texto original (`data/historia.js`).
- Las 270 restantes tienen historia escrita para encajar con el lore; las crónicas no las nombran, así que son extensiones de canon y pueden revisarse.
- Los pueblos muestran la historia de su país en vez del texto aleatorio anterior.


## Android (Capacitor)

El workflow `.github/workflows/apk.yml` prepara el sitio completo en `www/`,
copia Three.js y pako a `vendor/` para uso sin CDN y compila un APK debug.
En local: `npm install`, `npm run vendor`, `npm run build:mobile`,
`npx cap add android`, `npx cap sync android` y desde `android/`
`./gradlew assembleDebug`.

El registro de errores de arranque muestra ahora archivo, línea, columna y stack
cuando el navegador detecta una excepción, para localizar fallos reales en Android.
