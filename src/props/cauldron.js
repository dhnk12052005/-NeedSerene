// Module src/props/cauldron.js: cac ham duoc tach tu main.js de de bao tri.

// Tao noi thuoc. Neu hasPotion=true thi them mat nuoc va cac vong sang xoay ngang.
function createCauldron(hasPotion, scale = 1) {
  const group = new THREE.Group();
  group.name = hasPotion ? 'large glowing cauldron' : 'spare hanging cauldron';

  addMesh(group, new THREE.SphereGeometry(0.64 * scale, 32, 16), materials.black, [0, 0.35 * scale, 0], [1, 0.62, 1]);
  addMesh(group, new THREE.TorusGeometry(0.58 * scale, 0.065 * scale, 12, 36), materials.softBlack, [0, 0.66 * scale, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
  addMesh(group, new THREE.TorusGeometry(0.72 * scale, 0.035 * scale, 8, 28, Math.PI), materials.copper, [0, 0.48 * scale, 0], [1, 1, 1], [0, Math.PI / 2, 0]);

  for (let i = 0; i < 3; i += 1) {
    const angle = (i / 3) * TAU;
    addMesh(
      group,
      new THREE.CylinderGeometry(0.05 * scale, 0.07 * scale, 0.35 * scale, 8),
      materials.softBlack,
      [Math.cos(angle) * 0.45 * scale, 0.03 * scale, Math.sin(angle) * 0.45 * scale],
      [1, 1, 1],
      [0.25 * Math.sin(angle), 0, -0.25 * Math.cos(angle)],
    );
  }

  if (hasPotion) {
    // Mat nuoc doc duoc dat ngang trong noi; phan sang ben tren chi la hieu ung nuoc xoay.
    const potionMat = standardMaterial(0x33dd66, {
      emissive: 0x33dd66,
      emissiveIntensity: 2.3,
      roughness: 0.25,
      transparent: true,
      opacity: 0.82,
    });
    const surface = addMesh(
      group,
      new THREE.CylinderGeometry(0.5 * scale, 0.5 * scale, 0.035 * scale, 48),
      potionMat,
      [0, 0.71 * scale, 0],
    );
    surface.name = 'animated potion color mixing surface';
    animated.potion.surface = surface;
    animated.potion.material = potionMat;

    // Cac vong sang nam ngang tren mat nuoc, quay quanh truc Y de tao cam giac chat long dang xoay.
    for (let i = 0; i < 10; i += 1) {
      const ring = addMesh(
        group,
        new THREE.TorusGeometry((0.12 + i * 0.035) * scale, 0.006 * scale, 6, 24),
        basicMaterial(i % 2 ? 0xb35dff : 0x92ff64, { transparent: true, opacity: 0.65 }),
        [0, 0.735 * scale + i * 0.002, 0],
        [1, 1, 1],
        [Math.PI / 2, i * 0.35, 0],
      );
      animated.potion[`swirl${i}`] = ring;
    }
  }

  return group;
}


// Tao fire pit cho scene potion shop.
function createFirePit() {
  const group = new THREE.Group();
  group.name = 'wood fire under cauldron';

  for (let i = 0; i < 4; i += 1) {
    addMesh(
      group,
      new THREE.CylinderGeometry(0.055, 0.075, 0.9, 8),
      materials.wood,
      [0, 0.05, 0],
      [1, 1, 1],
      [Math.PI / 2, 0, (i / 4) * TAU],
    );
  }

  for (let i = 0; i < 5; i += 1) {
    const flame = addMesh(
      group,
      new THREE.ConeGeometry(0.15 - i * 0.012, 0.55 + i * 0.05, 12),
      standardMaterial(i % 2 ? 0xffd45a : 0xff6825, {
        emissive: i % 2 ? 0xffbb35 : 0xff3a00,
        emissiveIntensity: 1.7,
        roughness: 0.35,
        transparent: true,
        opacity: 0.85,
      }),
      [Math.cos(i) * 0.12, 0.32, Math.sin(i * 1.7) * 0.12],
      [1, 1, 1],
      [0.15 * Math.sin(i), 0, 0.15 * Math.cos(i)],
    );
    animated.fire.push({ mesh: flame, offset: i * 0.7, baseY: flame.scale.y });
  }

  return group;
}

// Tao ke nguyen lieu trong tang ham: lo, re cay va cac vat lieu pha che.


// Tao ke nguyen lieu trong tang ham: lo, re cay va cac vat lieu pha che.
function createIngredientShelf() {
  const group = createShelf(1.55, 1.35, 3);
  group.name = 'ingredient shelf';
  for (let i = 0; i < 12; i += 1) {
    const jar = createPotionBottle(i % 3 === 0 ? 0x65ff70 : i % 3 === 1 ? 0xa855ff : 0xffd84a, i % 2 ? 'tall' : 'round', 0.46);
    jar.position.set(-0.62 + (i % 4) * 0.4, -0.35 + Math.floor(i / 4) * 0.43, 0.04);
    group.add(jar);
  }

  for (let i = 0; i < 7; i += 1) {
    const root = addMesh(
      group,
      new THREE.CylinderGeometry(0.025, 0.04, 0.45, 7),
      standardMaterial(0x5b3721, { roughness: 0.92 }),
      [-0.62 + i * 0.2, 0.58, 0.12],
      [1, 1, 1],
      [0.7, 0.3 * i, 0.2],
    );
    root.name = 'root ingredient';
  }

  return group;
}

// Tao tu sach cu va cac quyen sach phep trong phong nau.


// Tao tu sach cu va cac quyen sach phep trong phong nau.
function createBookcase() {
  const group = createShelf(1.25, 1.45, 4);
  group.name = 'old bookcase';
  for (let i = 0; i < 18; i += 1) {
    const book = createBook(0.16 + (i % 3) * 0.02, 0.06, 0.32, i % 4 === 0 ? 0x6a2b83 : i % 4 === 1 ? 0x2f5e66 : i % 4 === 2 ? 0x8a5328 : 0x253250);
    book.position.set(-0.5 + (i % 6) * 0.18, -0.45 + Math.floor(i / 6) * 0.42, 0.1);
    book.rotation.z = (i % 2 ? -0.08 : 0.08);
    group.add(book);
  }
  return group;
}

// Tao khoi, bot bong va tia sang nho quanh noi thuoc.


// Tao khoi, bot bong va tia sang nho quanh noi thuoc.
function createBasementEffects(parent) {
  for (let i = 0; i < 16; i += 1) {
    const bubble = addMesh(
      parent,
      new THREE.SphereGeometry(0.045 + (i % 3) * 0.014, 12, 8),
      basicMaterial(i % 2 ? 0xb85cff : 0x69ff5e, { transparent: true, opacity: 0.72, depthWrite: false }),
      [-0.35 + Math.cos(i) * 0.35, 0.84 + (i % 4) * 0.05, 0.28 + Math.sin(i * 1.7) * 0.35],
    );
    animated.bubbles.push({ mesh: bubble, base: bubble.position.clone(), offset: i * 0.37, height: 0.8 + (i % 4) * 0.1 });
  }

  for (let i = 0; i < 12; i += 1) {
    const smoke = addMesh(
      parent,
      new THREE.SphereGeometry(0.13 + (i % 3) * 0.04, 16, 8),
      materials.smoke.clone(),
      [-0.45 + Math.cos(i * 1.3) * 0.38, 1.05 + (i % 5) * 0.12, 0.3 + Math.sin(i) * 0.28],
      [1.15, 0.75, 1.15],
    );
    animated.smoke.push({ mesh: smoke, base: smoke.position.clone(), offset: i * 0.52, height: 1.0 + i * 0.02 });
  }

  for (let i = 0; i < 14; i += 1) {
    const sparkle = addMesh(
      parent,
      new THREE.SphereGeometry(0.025, 8, 6),
      basicMaterial(i % 2 ? 0xe9a7ff : 0x9fff62, { transparent: true, opacity: 0.86, depthWrite: false }),
      [-0.35 + Math.cos(i) * 0.7, 0.85 + Math.sin(i * 0.8) * 0.25, 0.28 + Math.sin(i * 1.4) * 0.7],
    );
    animated.sparkles.push({ mesh: sparkle, base: sparkle.position.clone(), offset: i * 0.4 });
  }
}

// Tao quay kinh tang 1 va do luu niem ben trong.
