// Module src/environment.js: cac ham duoc tach tu main.js de de bao tri.

// Dung nen rung toi va mat dat lon de scene co cam giac shop nam trong rung ban dem.
function createEnvironment() {
  const env = new THREE.Group();
  env.name = 'dark forest backdrop';
  state.scene.add(env);

  // Mat dat co khoet mot o lon o khu vuc tang ham, de tang ham nam ben duoi nhung van thay duoc nhu mo hinh cat lop.
  const groundShape = new THREE.Shape();
  groundShape.absellipse(0, -0.5, 15, 6.75, 0, TAU, false, 0);
  const basementCutout = new THREE.Path();
  basementCutout.moveTo(-8.4, -2.65);
  basementCutout.lineTo(8.65, -2.65);
  basementCutout.lineTo(8.65, 2.55);
  basementCutout.lineTo(-8.4, 2.55);
  basementCutout.lineTo(-8.4, -2.65);
  groundShape.holes.push(basementCutout);

  const ground = addMesh(
    env,
    new THREE.ShapeGeometry(groundShape, 64),
    standardMaterial(0x0c1012, { roughness: 1 }),
    [0, -0.08, 0],
    [1, 1, 1],
    [Math.PI / 2, 0, 0],
  );
  ground.receiveShadow = true;

  for (let i = 0; i < 34; i += 1) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (5.2 + (i % 8) * 0.95);
    const z = -4.0 - (i % 5) * 0.45;
    const h = 2.8 + ((i * 13) % 9) * 0.18;
    const trunk = addMesh(
      env,
      new THREE.CylinderGeometry(0.08, 0.13, h, 8),
      materials.woodDark,
      [x, h / 2 - 0.05, z],
      [1, 1, 1],
      [0.05 * side, 0, 0.08 * side],
    );
    trunk.castShadow = false;
    addMesh(
      env,
      new THREE.ConeGeometry(0.75, 1.85, 8),
      standardMaterial(0x101f20, { roughness: 1 }),
      [x, h + 0.25, z],
      [1, 1, 1],
      [0.05 * side, 0, 0.04 * side],
    );
  }

  const moon = addMesh(
    env,
    new THREE.SphereGeometry(0.38, 32, 16),
    standardMaterial(0xcbdcff, {
      emissive: 0x7fb5ff,
      emissiveIntensity: 1.4,
      roughness: 0.35,
    }),
    [5.75, 7.15, -5.7],
    [1, 1, 0.08],
  );
  moon.name = 'far high moon outside second-floor window';
}

// Buc tuong trang tri phia sau gom cac vien da, ke do phu thuy, choi, mu, lo thuoc va rune phat sang.
// No nam sau cac phong nen khong che noi that, nhung van lap kin khoang trong theo phac thao.


// Buc tuong trang tri phia sau gom cac vien da, ke do phu thuy, choi, mu, lo thuoc va rune phat sang.
// No nam sau cac phong nen khong che noi that, nhung van lap kin khoang trong theo phac thao.
function createDecoratedWitchWall() {
  const wall = new THREE.Group();
  wall.name = 'decorated witch wall behind the shop floors';
  state.scene.add(wall);

  // Dat tuong sau sat mep sau cua nha de nhin nghieng khong bi ho thanh hai lop.
  const wallZ = -2.24;
  const decorZ = wallZ + 0.17;
  const wallBottom = FLOOR_POSITIONS.basement.y;
  const wallTop = FLOOR_POSITIONS.second.y + 2.28;
  const wallHeight = wallTop - wallBottom;
  const wallCenterY = wallBottom + wallHeight / 2;
  const wallLeftX = -8.08;
  const wallRightX = FLOOR_POSITIONS.second.x + 2.68;
  const wallCenterX = (wallLeftX + wallRightX) / 2;
  const wallWidth = wallRightX - wallLeftX;
  const lowerOpeningLeft = FLOOR_POSITIONS.basement.x + 2.65;
  const lowerOpeningTop = FLOOR_POSITIONS.ground.y + 0.1;
  const wallMat = standardMaterial(0x172235, { roughness: 0.98 });

  const addWallPanel = (left, right, bottom, top) => {
    const panelWidth = right - left;
    const panelHeight = top - bottom;
    addMesh(
      wall,
      new THREE.BoxGeometry(panelWidth, panelHeight, 0.14),
      wallMat,
      [(left + right) / 2, bottom + panelHeight / 2, wallZ],
    ).receiveShadow = true;
  };

  // Phan thap ben phai duoc de rong theo yeu cau, chi giu tuong khu ham trai va mang tuong cao phia tren.
  addWallPanel(wallLeftX, lowerOpeningLeft, wallBottom, lowerOpeningTop);
  addWallPanel(wallLeftX, wallRightX, lowerOpeningTop, wallTop);
  addMesh(wall, new THREE.BoxGeometry(0.2, wallHeight + 0.18, 0.28), wallMat, [wallCenterX - wallWidth / 2, wallCenterY, wallZ + 0.04]);
  addMesh(wall, new THREE.BoxGeometry(wallWidth + 0.16, 0.18, 0.28), wallMat, [wallCenterX, wallBottom + wallHeight, wallZ + 0.04]);
  addContinuousLeftSideWall(wall, wallBottom, wallTop, wallLeftX);
  addContinuousRightSideWall(wall, wallBottom, wallTop);
  addLeftWallWitchDecor(wall, wallBottom, wallTop, wallLeftX);

  // Do trang tri tung nam tren mang tuong ben duoc dua ve tuong sau de mat cat phong thoang hon.
  addRelocatedSideDecorToBackWall(wall, decorZ);

  // Cac vien da cung mau voi tuong, trai dai tu trai sang phai de doc thanh 1 buc tuong lien mach.
  for (let row = 0; row < 12; row += 1) {
    for (let col = 0; col < 22; col += 1) {
      const x = wallCenterX - wallWidth / 2 + 0.55 + col * 0.82 + (row % 2) * 0.24;
      const y = wallBottom + 0.36 + row * 0.55;
      const inLowerHallOpening = x > lowerOpeningLeft - 0.1 && y < lowerOpeningTop + 0.18;
      if (x > wallCenterX + wallWidth / 2 - 0.4 || y > wallBottom + wallHeight - 0.35) continue;
      if (inLowerHallOpening) continue;
      addMesh(
        wall,
        new THREE.BoxGeometry(0.58, 0.18, 0.035),
        wallMat,
        [x, y, wallZ + 0.08],
      ).castShadow = false;
    }
  }

  // Cac ke go nho gan vao tuong, chua lo doc, sach va mu phu thuy.
  const shelves = [
    { x: -6.2, y: 0.65, width: 1.35, colors: [0x67ff7a, 0xa75dff, 0xffce46] },
    { x: -5.35, y: 2.65, width: 1.55, colors: [0x55c7ff, 0xff5d79, 0xff8833] },
    { x: -2.9, y: 4.25, width: 1.7, colors: [0xbaff73, 0x77cfff, 0xc66bff] },
    { x: 1.25, y: 4.55, width: 1.9, colors: [0x92ff64, 0x9b4dff, 0xffdd4f] },
    { x: 4.35, y: 3.95, width: 1.65, colors: [0x55c7ff, 0xb35dff, 0xffdd44] },
    { x: 6.55, y: 2.95, width: 1.75, colors: [0xff8833, 0x67ff7a, 0xff5d79] },
  ];

  shelves.forEach((config, shelfIndex) => {
    const shelf = createShelf(config.width, 0.55, 2);
    shelf.position.set(config.x, config.y, decorZ);
    shelf.scale.set(0.95, 0.95, 0.72);
    wall.add(shelf);

    config.colors.forEach((color, i) => {
      const bottle = createPotionBottle(color, i % 2 ? 'triangle' : 'round', 0.42);
      bottle.position.set(config.x - config.width * 0.35 + i * (config.width * 0.34), config.y + 0.06, decorZ + 0.14);
      bottle.rotation.y = -0.25 + i * 0.2;
      wall.add(bottle);
    });

    if (shelfIndex % 2 === 0) {
      const hat = createTinyHat(0.34);
      hat.position.set(config.x + config.width * 0.34, config.y + 0.14, decorZ + 0.15);
      hat.rotation.y = 0.25;
      wall.add(hat);
    } else {
      const book = createBook(0.34, 0.09, 0.3, 0x5d2a86);
      book.position.set(config.x + config.width * 0.28, config.y - 0.14, decorZ + 0.13);
      book.rotation.z = -0.25;
      wall.add(book);
    }
  });

  addWallHangingCarpet(wall, -1.25, 3.15, decorZ, 1.05);
  addWallHangingCarpet(wall, 3.1, 2.35, decorZ, 0.78);
  addWallHangingCarpet(wall, 6.15, 4.1, decorZ, 0.82);
  for (let i = 0; i < 3; i += 1) {
    const hat = createTinyHat(0.32 + i * 0.04);
    hat.position.set(-0.25 + i * 0.45, 2.35 + (i % 2) * 0.28, decorZ + 0.15);
    hat.rotation.set(0.05, 0.2 - i * 0.16, -0.18 + i * 0.12);
    wall.add(hat);
  }

  // Hang choi va dua phep de lam ro chu de phu thuy tren mang tuong lon.
  addWallBroom(wall, -7.0, 3.3, decorZ, -0.62);
  addWallBroom(wall, -4.15, 1.35, decorZ, 0.52);
  for (let i = 0; i < 6; i += 1) {
    const wand = addMesh(
      wall,
      new THREE.CylinderGeometry(0.012, 0.018, 0.78, 8),
      i % 2 ? materials.wood : materials.woodDark,
      [-3.7 + i * 0.18, 3.18, decorZ + 0.12],
      [1, 1, 1],
      [0, 0, 0.75 + i * 0.08],
    );
    wand.name = 'wall mounted magic wand';
  }

  // Day pha trang va cac bua chu nho tao diem sang tren phan tuong cao.
  for (let i = 0; i < 7; i += 1) {
    const x = -6.25 + i * 0.35;
    const moon = addMesh(
      wall,
      new THREE.SphereGeometry(0.12, 16, 8),
      i % 3 === 1 ? materials.paper : materials.moonBlue,
      [x, 4.65, decorZ + 0.12],
      [1, 1, 0.08],
    );
    moon.name = 'moon phase wall charm';
    if (i % 3 !== 1) {
      addMesh(
        wall,
        new THREE.SphereGeometry(0.105, 16, 8),
        wallMat,
        [x + (i % 2 ? 0.045 : -0.045), 4.65, decorZ + 0.145],
        [1, 1, 0.08],
      ).name = 'moon phase shadow mask';
    }
  }

  for (let i = 0; i < 5; i += 1) {
    const x = 2.2 + i * 0.32;
    addCylinderBetween(wall, [x, 4.2, decorZ + 0.1], [x, 3.78, decorZ + 0.1], 0.005, materials.copper);
    const rune = addMesh(
      wall,
      new THREE.TorusGeometry(0.075, 0.008, 8, 18),
      materials.glowYellow,
      [x, 3.72, decorZ + 0.12],
      [1, 1, 1],
      [Math.PI / 2, 0, i * 0.35],
    );
    rune.name = 'hanging glowing wall rune';
    animated.runes.push({ mesh: rune, offset: i * 0.2 });
  }
}


// Them wall broom vao group/scene duoc truyen vao.
function addWallBroom(parent, x, y, z, angle) {
  const broom = new THREE.Group();
  broom.name = 'broom mounted on witch wall';
  broom.position.set(x, y, z + 0.13);
  broom.rotation.z = angle;
  addMesh(broom, new THREE.CylinderGeometry(0.025, 0.032, 1.38, 8), materials.wood, [0, 0, 0]);
  addMesh(
    broom,
    new THREE.ConeGeometry(0.17, 0.42, 12),
    standardMaterial(0x9a6a35, { roughness: 0.95 }),
    [0, -0.86, 0],
    [1, 1, 1],
    [Math.PI, 0, 0],
  );
  parent.add(broom);
}


// Them wall hanging carpet vao group/scene duoc truyen vao.
function addWallHangingCarpet(parent, x, y, z, scale) {
  const carpet = new THREE.Group();
  carpet.name = 'witch carpet hanging on wall';
  carpet.position.set(x, y, z + 0.13);
  carpet.rotation.z = -0.04;
  addMesh(carpet, new THREE.BoxGeometry(0.92 * scale, 0.58 * scale, 0.035), materials.velvetPurple, [0, 0, 0]);
  addMesh(carpet, new THREE.BoxGeometry(0.68 * scale, 0.36 * scale, 0.04), standardMaterial(0x2b713d, { roughness: 0.75 }), [0, 0, 0.02]);
  addMesh(carpet, new THREE.BoxGeometry(0.78 * scale, 0.035 * scale, 0.05), materials.glowYellow, [0, 0.22 * scale, 0.04]);
  addMesh(carpet, new THREE.BoxGeometry(0.78 * scale, 0.035 * scale, 0.05), materials.glowYellow, [0, -0.22 * scale, 0.04]);
  for (let i = 0; i < 5; i += 1) {
    addMesh(
      carpet,
      new THREE.CylinderGeometry(0.005 * scale, 0.005 * scale, 0.14 * scale, 6),
      materials.glowYellow,
      [-0.34 * scale + i * 0.17 * scale, -0.36 * scale, 0.05],
      [1, 1, 1],
      [Math.PI / 2, 0, 0],
    );
  }
  parent.add(carpet);
}


// Them continuous right side wall vao group/scene duoc truyen vao.
function addContinuousRightSideWall(parent, bottomY, topY) {
  const height = topY - bottomY;
  const rightWallX = FLOOR_POSITIONS.second.x + 5.45 / 2;
  const wall = addMesh(
    parent,
    new THREE.BoxGeometry(0.18, height, ROOM_DEPTH),
    materials.stoneDark,
    [rightWallX, bottomY + height / 2, ROOM_CENTER_Z],
  );
  wall.name = 'single continuous right side wall';
  wall.receiveShadow = true;
}


// Them continuous left side wall vao group/scene duoc truyen vao.
function addContinuousLeftSideWall(parent, bottomY, topY, leftWallX) {
  const height = topY - bottomY;
  const wall = addMesh(
    parent,
    new THREE.BoxGeometry(0.18, height, ROOM_DEPTH),
    materials.stoneDark,
    [leftWallX, bottomY + height / 2, ROOM_CENTER_Z],
  );
  wall.name = 'single continuous left side wall';
  wall.receiveShadow = true;
}


// Them left wall witch decor vao group/scene duoc truyen vao.
function addLeftWallWitchDecor(parent, bottomY, topY, leftWallX) {
  const faceX = leftWallX + 0.13;
  const frontZ = ROOM_BACK_Z + ROOM_DEPTH - 0.72;
  const midZ = ROOM_CENTER_Z + 0.25;
  const backZ = ROOM_BACK_Z + 0.85;

  const addSideShelf = (y, z, width, colors) => {
    addMesh(parent, new THREE.BoxGeometry(0.16, 0.075, width), materials.wood, [faceX + 0.07, y, z]);
    addMesh(parent, new THREE.BoxGeometry(0.055, 0.42, width + 0.08), materials.woodDark, [faceX + 0.03, y + 0.18, z]);
    colors.forEach((color, i) => {
      const bottle = createPotionBottle(color, i % 2 ? 'triangle' : 'round', 0.34);
      bottle.position.set(faceX + 0.18, y + 0.12, z - width * 0.34 + i * (width * 0.34));
      bottle.rotation.y = Math.PI / 2 + i * 0.16;
      parent.add(bottle);
    });
  };

  // Tam tham dung de pha bot mang tuong trong, dat cao hon meo de khong che nhan vat.
  addMesh(parent, new THREE.BoxGeometry(0.035, 1.35, 0.98), materials.velvetPurple, [faceX + 0.035, bottomY + 2.25, frontZ]);
  addMesh(parent, new THREE.BoxGeometry(0.04, 1.02, 0.68), standardMaterial(0x2b713d, { roughness: 0.75 }), [faceX + 0.06, bottomY + 2.25, frontZ]);
  addMesh(parent, new THREE.BoxGeometry(0.05, 0.045, 0.78), materials.glowYellow, [faceX + 0.085, bottomY + 2.83, frontZ]);
  addMesh(parent, new THREE.BoxGeometry(0.05, 0.045, 0.78), materials.glowYellow, [faceX + 0.085, bottomY + 1.67, frontZ]);

  addSideShelf(bottomY + 4.2, frontZ - 0.15, 1.18, [0x67ff7a, 0xb35dff, 0xffdd44]);
  addSideShelf(bottomY + 3.15, midZ, 1.35, [0x55c7ff, 0xff5d79, 0xff8833]);
  addSideShelf(bottomY + 1.15, backZ + 0.15, 1.08, [0x8eff72, 0xa86bff]);

  for (let i = 0; i < 7; i += 1) {
    const z = backZ + i * 0.32;
    const moon = addMesh(
      parent,
      new THREE.SphereGeometry(0.105, 16, 8),
      i % 3 === 1 ? materials.paper : materials.moonBlue,
      [faceX + 0.075, topY - 0.64, z],
      [0.1, 1, 1],
    );
    moon.name = 'left wall moon phase charm';
  }

  const hat = createTinyHat(0.42);
  hat.position.set(faceX + 0.18, bottomY + 3.48, frontZ + 0.48);
  hat.rotation.set(-0.18, Math.PI / 2, -0.2);
  parent.add(hat);

  const broom = new THREE.Group();
  broom.name = 'left wall mounted broom';
  broom.position.set(faceX + 0.1, bottomY + 2.7, backZ + 1.25);
  broom.rotation.set(0.15, Math.PI / 2, -0.72);
  addMesh(broom, new THREE.CylinderGeometry(0.024, 0.032, 1.28, 8), materials.wood, [0, 0, 0]);
  addMesh(broom, new THREE.ConeGeometry(0.15, 0.38, 12), standardMaterial(0x9a6a35, { roughness: 0.95 }), [0, -0.78, 0], [1, 1, 1], [Math.PI, 0, 0]);
  parent.add(broom);

  for (let i = 0; i < 5; i += 1) {
    const z = midZ - 0.7 + i * 0.28;
    addCylinderBetween(parent, [faceX + 0.08, bottomY + 4.0, z], [faceX + 0.08, bottomY + 3.62, z], 0.005, materials.copper);
    const rune = addMesh(
      parent,
      new THREE.TorusGeometry(0.07, 0.007, 8, 18),
      i % 2 ? materials.magicPurple : materials.glowYellow,
      [faceX + 0.1, bottomY + 3.56, z],
      [1, 1, 1],
      [0, Math.PI / 2, i * 0.4],
    );
    rune.name = 'left wall dangling rune';
    animated.runes.push({ mesh: rune, offset: 0.7 + i * 0.18 });
  }
}


// Them relocated side decor to back wall vao group/scene duoc truyen vao.
function addRelocatedSideDecorToBackWall(parent, z) {
  const miniShelves = [
    { x: -7.25, y: 3.55, width: 1.05, colors: [0x8eff72, 0xa86bff, 0xffcf4a] },
    { x: -7.0, y: 2.25, width: 0.95, colors: [0x67d6ff, 0xff6b9e] },
    { x: -7.28, y: 1.0, width: 1.12, colors: [0x62ff84, 0xff8848, 0xb965ff] },
  ];

  miniShelves.forEach((config, shelfIndex) => {
    const shelf = createShelf(config.width, 0.42, 2);
    shelf.position.set(config.x, config.y, z + 0.12);
    shelf.scale.set(0.78, 0.78, 0.62);
    parent.add(shelf);

    config.colors.forEach((color, i) => {
      const bottle = createPotionBottle(color, i % 2 ? 'triangle' : 'round', 0.32);
      bottle.position.set(config.x - config.width * 0.28 + i * 0.28, config.y + 0.03, z + 0.24);
      bottle.rotation.y = -0.12 + i * 0.18;
      parent.add(bottle);
    });

    const prop = shelfIndex === 1 ? createTinyHat(0.28) : createBook(0.24, 0.08, 0.26, shelfIndex ? 0x7a3b23 : 0x5d2a86);
    prop.position.set(config.x + config.width * 0.28, config.y + 0.08, z + 0.24);
    prop.rotation.set(0.05, 0.16, shelfIndex === 1 ? -0.18 : 0.22);
    parent.add(prop);
  });

  addWallHangingCarpet(parent, -7.42, 4.22, z, 0.72);
  addWallBroom(parent, -7.55, 2.85, z, -0.5);

  for (let i = 0; i < 5; i += 1) {
    const moon = addMesh(
      parent,
      new THREE.SphereGeometry(0.075, 14, 8),
      i % 2 ? materials.paper : materials.moonBlue,
      [-7.72 + i * 0.18, 4.65, z + 0.12],
      [1, 1, 0.08],
    );
    moon.name = 'relocated side wall moon charm';
  }

  for (let i = 0; i < 4; i += 1) {
    const rune = addMesh(
      parent,
      new THREE.TorusGeometry(0.06, 0.007, 8, 16),
      i % 2 ? materials.magicPurple : materials.glowYellow,
      [-7.55 + (i % 2) * 0.26, 0.45 + i * 0.34, z + 0.13],
      [1, 1, 1],
      [Math.PI / 2, 0, i * 0.4],
    );
    rune.name = 'relocated glowing wall rune';
    animated.runes.push({ mesh: rune, offset: 0.35 + i * 0.18 });
  }
}


// Them side wall witch decor vao group/scene duoc truyen vao.
function addSideWallWitchDecor(parent, wallX) {
  const sideX = wallX + 0.03;
  const plaqueMat = standardMaterial(0x20142d, { roughness: 0.86 });
  const greenClothMat = standardMaterial(0x265d3a, { roughness: 0.78 });

  // Cac ke nay xoay theo truc z de bam vao mat tuong ben trai.
  const shelves = [
    { y: 3.55, z: -1.7, length: 1.18, colors: [0x8eff72, 0xa86bff, 0xffcf4a] },
    { y: 2.35, z: -0.35, length: 1.0, colors: [0x67d6ff, 0xff6b9e] },
    { y: 1.08, z: -1.95, length: 1.28, colors: [0x62ff84, 0xff8848, 0xb965ff] },
  ];

  shelves.forEach((config, shelfIndex) => {
    addMesh(parent, new THREE.BoxGeometry(0.1, 0.09, config.length), materials.wood, [sideX, config.y, config.z]);
    addMesh(parent, new THREE.BoxGeometry(0.12, 0.2, 0.08), materials.woodDark, [sideX + 0.02, config.y - 0.14, config.z - config.length * 0.42]);
    addMesh(parent, new THREE.BoxGeometry(0.12, 0.2, 0.08), materials.woodDark, [sideX + 0.02, config.y - 0.14, config.z + config.length * 0.42]);

    config.colors.forEach((color, i) => {
      const bottle = createPotionBottle(color, i % 2 ? 'triangle' : 'round', 0.34);
      bottle.position.set(sideX + 0.08, config.y + 0.05, config.z - config.length * 0.28 + i * 0.28);
      bottle.rotation.y = Math.PI / 2;
      parent.add(bottle);
    });

    const smallProp = shelfIndex === 1 ? createTinyHat(0.3) : createBook(0.22, 0.08, 0.28, shelfIndex === 0 ? 0x5d2a86 : 0x7a3b23);
    smallProp.position.set(sideX + 0.08, config.y + 0.07, config.z + config.length * 0.32);
    smallProp.rotation.set(0.08, Math.PI / 2, shelfIndex === 1 ? -0.18 : 0.28);
    parent.add(smallProp);
  });

  // Tam tham va bua chu gan vao tuong tao cam giac cua hang co do suu tam.
  const wallCarpet = new THREE.Group();
  wallCarpet.name = 'side wall hanging carpet';
  wallCarpet.position.set(sideX + 0.04, 3.05, 0.75);
  addMesh(wallCarpet, new THREE.BoxGeometry(0.035, 1.16, 0.78), materials.velvetPurple, [0, 0, 0]);
  addMesh(wallCarpet, new THREE.BoxGeometry(0.045, 0.84, 0.5), greenClothMat, [0.02, 0, 0]);
  addMesh(wallCarpet, new THREE.BoxGeometry(0.05, 0.05, 0.68), materials.glowYellow, [0.03, 0.43, 0]);
  addMesh(wallCarpet, new THREE.BoxGeometry(0.05, 0.05, 0.68), materials.glowYellow, [0.03, -0.43, 0]);
  for (let i = 0; i < 5; i += 1) {
    addMesh(
      wallCarpet,
      new THREE.CylinderGeometry(0.006, 0.006, 0.16, 6),
      materials.glowYellow,
      [0.04, -0.64, -0.28 + i * 0.14],
      [1, 1, 1],
      [0, 0, 0],
    );
  }
  parent.add(wallCarpet);

  const moonPlaque = new THREE.Group();
  moonPlaque.name = 'side wall moon phase plaque';
  moonPlaque.position.set(sideX + 0.05, 4.25, -0.4);
  addMesh(moonPlaque, new THREE.BoxGeometry(0.04, 0.32, 1.16), plaqueMat, [0, 0, 0]);
  for (let i = 0; i < 5; i += 1) {
    const moon = addMesh(
      moonPlaque,
      new THREE.SphereGeometry(0.075, 16, 8),
      i % 2 ? materials.paper : materials.moonBlue,
      [0.04, 0, -0.43 + i * 0.22],
      [0.12, 1, 1],
      [0, 0, 0],
    );
    moon.name = 'side wall moon charm';
  }
  parent.add(moonPlaque);

  const broomStart = [sideX + 0.07, 3.86, 1.72];
  const broomEnd = [sideX + 0.07, 2.58, 1.08];
  addCylinderBetween(parent, broomStart, broomEnd, 0.018, materials.wood);
  addMesh(
    parent,
    new THREE.ConeGeometry(0.15, 0.38, 12),
    standardMaterial(0x9a6a35, { roughness: 0.95 }),
    [sideX + 0.07, 2.45, 1.0],
    [1, 1, 1],
    [Math.PI, 0, -0.42],
  );

  const wandRackY = 1.9;
  addMesh(parent, new THREE.BoxGeometry(0.06, 0.08, 0.92), materials.woodDark, [sideX + 0.04, wandRackY, 1.38]);
  for (let i = 0; i < 5; i += 1) {
    addCylinderBetween(
      parent,
      [sideX + 0.08, wandRackY + 0.28, 1.02 + i * 0.16],
      [sideX + 0.08, wandRackY - 0.22, 1.2 + i * 0.16],
      0.009,
      i % 2 ? materials.wood : materials.woodDark,
    );
  }

  const frame = new THREE.Group();
  frame.name = 'side wall spell chart';
  frame.position.set(sideX + 0.06, 2.32, 1.92);
  addMesh(frame, new THREE.BoxGeometry(0.035, 0.62, 0.52), materials.woodDark, [0, 0, 0]);
  addMesh(frame, new THREE.BoxGeometry(0.045, 0.44, 0.36), materials.paper, [0.02, 0, 0]);
  for (let i = 0; i < 3; i += 1) {
    addMesh(frame, new THREE.BoxGeometry(0.052, 0.025, 0.26), materials.copper, [0.055, -0.12 + i * 0.12, 0]);
  }
  parent.add(frame);

  for (let i = 0; i < 4; i += 1) {
    const rune = addMesh(
      parent,
      new THREE.TorusGeometry(0.07, 0.008, 8, 18),
      i % 2 ? materials.magicPurple : materials.glowYellow,
      [sideX + 0.075, 0.5 + i * 0.36, 0.95 + (i % 2) * 0.28],
      [1, 1, 1],
      [0, Math.PI / 2, i * 0.45],
    );
    rune.name = 'glowing side wall rune';
    animated.runes.push({ mesh: rune, offset: 0.45 + i * 0.2 });
  }
}

// Tang ham: phong nau thuoc doc, noi lon, lua, ke nguyen lieu, sach va bang order.
