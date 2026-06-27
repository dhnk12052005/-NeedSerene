import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// main.js chi con la file khoi dong: nap Three.js, nap cac module trong src/ roi goi init().
window.THREE = THREE;
window.OrbitControls = OrbitControls;

const MODULE_SCRIPTS = [
  "./src/config.js",
  "./src/utils/index.js",
  "./src/materials.js",
  "./src/environment.js",
  "./src/props/common.js",
  "./src/props/rooms.js",
  "./src/props/cauldron.js",
  "./src/props/shop.js",
  "./src/effects/lighting.js",
  "./src/effects/portal.js",
  "./src/effects/movement.js",
  "./src/rooms/basement.js",
  "./src/rooms/groundFloor.js",
  "./src/rooms/secondFloor.js",
  "./src/characters/parts.js",
  "./src/characters/cat.js",
  "./src/characters/dog.js",
  "./src/characters/duck.js",
  "./src/characters/frog.js",
  "./src/animation/update.js",
  "./src/main.js",
];

// Nap tung file JS thuong theo dung thu tu, de cac ham global san sang truoc khi init().
function loadClassicScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Cannot load ${src}`));
    document.head.appendChild(script);
  });
}

for (const src of MODULE_SCRIPTS) {
  await loadClassicScript(src);
}

window.init();
