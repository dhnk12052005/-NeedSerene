// Module src/props/common.js: cac ham duoc tach tu main.js de de bao tri.

// Banana-phone moi tang: vo chuoi vang phat sang va chi tiet dong co.
function createBananaPhone() {
  const group = new THREE.Group();
  group.name = 'antique copper glowing banana-phone';
  const peelMat = standardMaterial(0xffdd4f, {
    emissive: 0xffc12e,
    emissiveIntensity: 1.05,
    roughness: 0.45,
  });
  const banana = addMesh(group, new THREE.TorusGeometry(0.28, 0.055, 12, 28, Math.PI * 1.22), peelMat, [0, 0, 0], [1, 0.82, 1], [0, 0, -0.45]);
  banana.name = 'glowing yellow banana peel receiver';
  addMesh(group, new THREE.SphereGeometry(0.07, 12, 8), materials.copper, [0.22, -0.18, 0.0], [1, 0.7, 1]);
  addMesh(group, new THREE.SphereGeometry(0.07, 12, 8), materials.copper, [-0.22, 0.18, 0.0], [1, 0.7, 1]);
  addMesh(group, new THREE.CylinderGeometry(0.025, 0.025, 0.58, 10), materials.copper, [0.03, 0.0, -0.07], [1, 1, 1], [0.85, 0.2, -0.5]);
  group.userData.peelMaterial = peelMat;
  return group;
}

// Bang order dung go, co nhieu note giay dang cho xu ly.


// Bang order dung go, co nhieu note giay dang cho xu ly.
function createOrderBoard(title, noteCount) {
  const group = new THREE.Group();
  group.name = `${title} board`;
  addMesh(group, new THREE.BoxGeometry(1.15, 0.8, 0.08), materials.woodDark, [0, 0, 0]);
  addMesh(group, new THREE.BoxGeometry(1.02, 0.64, 0.04), standardMaterial(0x3b251b, { roughness: 0.95 }), [0, -0.03, 0.05]);
  const label = createTextPanel(title, 0.9, 0.16, {
    font: "bold 42px 'Trebuchet MS', sans-serif",
    fill: '#ffdf8b',
    stroke: '#2d130d',
    bg: 'rgba(0,0,0,0)',
  });
  label.position.set(0, 0.29, 0.09);
  group.add(label);

  for (let i = 0; i < noteCount; i += 1) {
    addMesh(
      group,
      new THREE.BoxGeometry(0.2, 0.14, 0.014),
      i % 2 ? materials.warningPaper : materials.paper,
      [-0.38 + (i % 4) * 0.25, 0.09 - Math.floor(i / 4) * 0.2, 0.09],
      [1, 1, 1],
      [0, 0, i % 2 ? -0.06 : 0.05],
    );
  }
  return group;
}


// Tao shelf cho scene potion shop.
function createShelf(width, height, tiers) {
  const group = new THREE.Group();
  addMesh(group, new THREE.BoxGeometry(width, 0.08, 0.24), materials.wood, [0, -height / 2, 0]);
  addMesh(group, new THREE.BoxGeometry(width, 0.08, 0.24), materials.wood, [0, height / 2, 0]);
  addMesh(group, new THREE.BoxGeometry(0.08, height, 0.24), materials.woodDark, [-width / 2, 0, 0]);
  addMesh(group, new THREE.BoxGeometry(0.08, height, 0.24), materials.woodDark, [width / 2, 0, 0]);
  for (let i = 1; i < tiers; i += 1) {
    addMesh(group, new THREE.BoxGeometry(width, 0.06, 0.23), materials.wood, [0, -height / 2 + (height / tiers) * i, 0]);
  }
  return group;
}


// Tao potion bottle cho scene potion shop.
function createPotionBottle(color, shape = 'round', scale = 1) {
  const group = new THREE.Group();
  group.name = `${shape} potion bottle`;
  const potionMat = standardMaterial(color, {
    emissive: color,
    emissiveIntensity: 1.0,
    roughness: 0.22,
    transparent: true,
    opacity: 0.72,
  });
  const glassMat = materials.glass;

  if (shape === 'round') {
    addMesh(group, new THREE.SphereGeometry(0.16 * scale, 20, 10), potionMat, [0, 0.16 * scale, 0], [1, 0.9, 1]);
    addMesh(group, new THREE.CylinderGeometry(0.055 * scale, 0.075 * scale, 0.18 * scale, 14), glassMat, [0, 0.33 * scale, 0]);
  } else if (shape === 'triangle') {
    addMesh(group, new THREE.ConeGeometry(0.18 * scale, 0.34 * scale, 3), potionMat, [0, 0.18 * scale, 0], [1, 1, 1], [0, 0, Math.PI / 3]);
    addMesh(group, new THREE.CylinderGeometry(0.05 * scale, 0.06 * scale, 0.16 * scale, 12), glassMat, [0, 0.42 * scale, 0]);
  } else if (shape === 'skull') {
    addMesh(group, new THREE.SphereGeometry(0.16 * scale, 18, 10), potionMat, [0, 0.2 * scale, 0], [1, 0.88, 1]);
    addMesh(group, new THREE.BoxGeometry(0.19 * scale, 0.1 * scale, 0.13 * scale), potionMat, [0, 0.06 * scale, 0]);
    addMesh(group, new THREE.SphereGeometry(0.026 * scale, 8, 6), materials.black, [-0.055 * scale, 0.22 * scale, 0.135 * scale]);
    addMesh(group, new THREE.SphereGeometry(0.026 * scale, 8, 6), materials.black, [0.055 * scale, 0.22 * scale, 0.135 * scale]);
  } else {
    addMesh(group, new THREE.CylinderGeometry(0.1 * scale, 0.12 * scale, 0.35 * scale, 16), potionMat, [0, 0.18 * scale, 0]);
    addMesh(group, new THREE.CylinderGeometry(0.05 * scale, 0.06 * scale, 0.18 * scale, 12), glassMat, [0, 0.43 * scale, 0]);
  }

  addMesh(group, new THREE.CylinderGeometry(0.055 * scale, 0.06 * scale, 0.07 * scale, 10), materials.wood, [0, 0.54 * scale, 0]);
  addMesh(group, new THREE.BoxGeometry(0.18 * scale, 0.07 * scale, 0.012 * scale), materials.paper, [0, 0.18 * scale, 0.16 * scale]);
  return group;
}


// Tao mushroom cho scene potion shop.
function createMushroom(scale = 1) {
  const group = new THREE.Group();
  group.name = 'glowing mushroom';
  addMesh(group, new THREE.CylinderGeometry(0.05 * scale, 0.07 * scale, 0.28 * scale, 10), standardMaterial(0xd8c6a3, { roughness: 0.9 }), [0, 0.14 * scale, 0]);
  addMesh(
    group,
    new THREE.SphereGeometry(0.14 * scale, 16, 8),
    standardMaterial(0x9b4dff, { emissive: 0x7d3aff, emissiveIntensity: 0.9, roughness: 0.7 }),
    [0, 0.29 * scale, 0],
    [1.1, 0.5, 1.1],
  );
  return group;
}


// Tao book cho scene potion shop.
function createBook(width, height, depth, color) {
  const group = new THREE.Group();
  addMesh(group, new THREE.BoxGeometry(width, height, depth), standardMaterial(color, { roughness: 0.8 }), [0, 0, 0]);
  addMesh(group, new THREE.BoxGeometry(width * 0.84, height * 1.12, depth * 0.78), materials.paper, [0.02, height * 0.1, 0], [1, 1, 1]);
  addMesh(group, new THREE.BoxGeometry(width * 0.12, height * 1.2, depth), materials.copper, [-width * 0.42, 0, 0], [1, 1, 1]);
  return group;
}


// Tao tiny scale cho scene potion shop.
function createTinyScale() {
  const group = new THREE.Group();
  group.name = 'tiny potion scale';
  addMesh(group, new THREE.CylinderGeometry(0.12, 0.16, 0.04, 20), materials.copper, [0, 0.02, 0]);
  addMesh(group, new THREE.CylinderGeometry(0.015, 0.018, 0.42, 12), materials.copper, [0, 0.24, 0]);
  addMesh(group, new THREE.BoxGeometry(0.58, 0.025, 0.025), materials.copper, [0, 0.46, 0]);
  for (const x of [-0.23, 0.23]) {
    addCylinderBetween(group, [x, 0.45, 0], [x, 0.31, 0], 0.006, materials.copper);
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.1, 0.025, 18), materials.copper, [x, 0.29, 0], [1, 1, 1]);
  }
  return group;
}


// Tao crystal ball cho scene potion shop.
function createCrystalBall() {
  const group = new THREE.Group();
  group.name = 'crystal ball';
  addMesh(group, new THREE.CylinderGeometry(0.22, 0.28, 0.18, 18), materials.copper, [0, 0.09, 0]);
  addMesh(
    group,
    new THREE.SphereGeometry(0.28, 32, 16),
    standardMaterial(0x91eaff, { emissive: 0x3ccfff, emissiveIntensity: 0.85, transparent: true, opacity: 0.48, roughness: 0.05 }),
    [0, 0.42, 0],
  );
  return group;
}


// Tao tiny hat cho scene potion shop.
function createTinyHat(scale = 1) {
  const group = createWitchHat(0.2 * scale, 0.38 * scale, 0x331846, 0x9b4dff);
  group.name = 'small witch hat display';
  return group;
}


// Tao witch hat cho scene potion shop.
function createWitchHat(radius, height, color, bandColor) {
  const group = new THREE.Group();
  const hatMat = standardMaterial(color, { roughness: 0.82 });
  const bandMat = standardMaterial(bandColor, { roughness: 0.65, emissive: bandColor, emissiveIntensity: 0.18 });
  addMesh(group, new THREE.TorusGeometry(radius, radius * 0.12, 10, 32), hatMat, [0, 0, 0], [1.2, 1, 1], [Math.PI / 2, 0, 0]);
  addMesh(group, new THREE.ConeGeometry(radius * 0.72, height, 24), hatMat, [0, height * 0.46, 0], [1, 1, 1], [0.08, 0, -0.1]);
  addMesh(group, new THREE.TorusGeometry(radius * 0.48, radius * 0.055, 8, 20), bandMat, [0, height * 0.22, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
  return group;
}


// Tao bow cho scene potion shop.
function createBow(color) {
  const group = new THREE.Group();
  const mat = standardMaterial(color, { roughness: 0.7, emissive: color, emissiveIntensity: 0.12 });
  addMesh(group, new THREE.SphereGeometry(0.13, 16, 8), mat, [-0.12, 0, 0], [1.4, 0.8, 0.5], [0, 0, 0.25]);
  addMesh(group, new THREE.SphereGeometry(0.13, 16, 8), mat, [0.12, 0, 0], [1.4, 0.8, 0.5], [0, 0, -0.25]);
  addMesh(group, new THREE.SphereGeometry(0.06, 12, 8), mat, [0, 0, 0], [1, 1, 0.75]);
  return group;
}


// Tao drooping flower cho scene potion shop.
function createDroopingFlower() {
  const group = new THREE.Group();
  addMesh(group, new THREE.CylinderGeometry(0.012, 0.012, 0.28, 8), materials.leafLight, [0, -0.1, 0], [1, 1, 1], [0.45, 0, 0.2]);
  for (let i = 0; i < 5; i += 1) {
    addMesh(
      group,
      new THREE.SphereGeometry(0.035, 8, 6),
      standardMaterial(0xff80b7, { roughness: 0.65 }),
      [Math.cos(i / 5 * TAU) * 0.055, -0.24 + Math.sin(i / 5 * TAU) * 0.035, 0],
      [1.2, 0.7, 0.7],
    );
  }
  addMesh(group, new THREE.SphereGeometry(0.028, 8, 6), materials.glowYellow, [0, -0.24, 0]);
  return group;
}


// Tao text panel cho scene potion shop.
function createTextPanel(text, width, height, options = {}) {
  const texture = createLabelTexture(text, options);
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
}


// Tao label texture cho scene potion shop.
function createLabelTexture(text, options = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (options.bg) {
    ctx.fillStyle = options.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.font = options.font ?? "bold 92px 'Comic Sans MS', 'Trebuchet MS', cursive";
  ctx.strokeStyle = options.stroke ?? '#1a0d20';
  ctx.lineWidth = options.lineWidth ?? 10;
  ctx.strokeText(text, canvas.width / 2, canvas.height / 2 + 4);
  ctx.fillStyle = options.fill ?? '#d7ff89';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 4);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
