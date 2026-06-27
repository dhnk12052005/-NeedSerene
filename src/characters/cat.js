// Module src/characters/cat.js: cac ham duoc tach tu main.js de de bao tri.

// Meo Manul dung canh noi, cam que khuay bang tay; que khong con quay doc lap o giua noi.
function createManulCat() {
  const cat = new THREE.Group();
  cat.name = 'Pallas cat witch, plush grumpy style';
  cat.position.copy(toWorld('basement', -1.42, 0.24, -0.52));
  // Xoay mat meo ve phia noi thuoc o trung tam tang ham.
  cat.rotation.y = 0.93;

  addMesh(cat, new THREE.SphereGeometry(0.43, 32, 16), materials.catFur, [0, 0.35, 0], [1.15, 0.95, 1.0]);
  const head = addMesh(cat, new THREE.SphereGeometry(0.38, 32, 16), materials.catFur, [0, 0.86, 0.06], [1.15, 0.86, 0.82]);
  head.name = 'flat round manul head';
  addMesh(cat, new THREE.SphereGeometry(0.32, 24, 12), materials.catFace, [0, 0.79, 0.34], [1.0, 0.55, 0.35]);

  for (const x of [-0.32, 0.32]) {
    addMesh(cat, new THREE.ConeGeometry(0.13, 0.23, 12), materials.catFur, [x, 1.14, 0], [1, 1, 1], [0.12 * Math.sign(x), 0, -0.16 * Math.sign(x)]);
    addMesh(cat, new THREE.SphereGeometry(0.16, 16, 8), materials.catFace, [x * 0.78, 0.76, 0.31], [1, 0.72, 0.5]);
  }

  const eyes = createEyePair(cat, 0.17, 0.9, 0.43, 0.085, 6.2, 0.2);
  addMesh(cat, new THREE.BoxGeometry(0.18, 0.025, 0.025), materials.black, [-0.17, 1.02, 0.42], [1, 1, 1], [0, 0, 0.22]);
  addMesh(cat, new THREE.BoxGeometry(0.18, 0.025, 0.025), materials.black, [0.17, 1.02, 0.42], [1, 1, 1], [0, 0, -0.22]);
  addMesh(cat, new THREE.SphereGeometry(0.035, 12, 8), materials.black, [0, 0.77, 0.5], [1.1, 0.65, 0.75]);

  const hat = createWitchHat(0.28, 0.56, 0x3a164f, 0x9b4dff);
  hat.position.set(0.08, 1.18, 0.03);
  hat.rotation.set(-0.12, 0.18, -0.22);
  cat.add(hat);

  for (let i = 0; i < 8; i += 1) {
    const fluff = addMesh(
      cat,
      new THREE.SphereGeometry(0.09, 12, 8),
      materials.catFur,
      [Math.cos(i / 8 * TAU) * 0.44, 0.82 + Math.sin(i / 8 * TAU) * 0.18, 0.05],
      [1.2, 0.8, 0.8],
    );
    fluff.name = 'stylized manul fluff mesh';
  }

  const tailPivot = new THREE.Group();
  tailPivot.position.set(-0.42, 0.32, -0.08);
  for (let i = 0; i < 4; i += 1) {
    addMesh(tailPivot, new THREE.SphereGeometry(0.105, 16, 8), materials.catFur, [-0.1 - i * 0.12, 0.05 + i * 0.07, -0.02], [1.1, 0.85, 0.85]);
  }
  const bell = addMesh(tailPivot, new THREE.SphereGeometry(0.055, 16, 8), materials.glowYellow, [-0.58, 0.31, -0.02], [1, 0.85, 1]);
  addMesh(tailPivot, new THREE.TorusGeometry(0.035, 0.005, 6, 12), materials.copper, [-0.58, 0.36, -0.02], [1, 1, 1], [Math.PI / 2, 0, 0]);
  cat.add(tailPivot);

  const pawMat = materials.catFace;
  addSoftLimb(cat, materials.catFur, [-0.18, 0.14, 0.18], 0.07, 0.18, [1, 1, 1], [0.12, 0, 0.08]);
  addSoftLimb(cat, materials.catFur, [0.18, 0.14, 0.18], 0.07, 0.18, [1, 1, 1], [0.12, 0, -0.08]);
  addSoftFoot(cat, pawMat, [-0.2, 0.03, 0.32], [1.15, 0.48, 0.86], [0, 0, 0.08]);
  addSoftFoot(cat, pawMat, [0.2, 0.03, 0.32], [1.15, 0.48, 0.86], [0, 0, -0.08]);
  addCheek(cat, pawMat, [-0.16, 0.75, 0.47], [1.2, 0.7, 0.42]);
  addCheek(cat, pawMat, [0.16, 0.75, 0.47], [1.2, 0.7, 0.42]);

  // Cum nay gan vao meo, nen nguoi xem thay meo dung cam que khuay noi.
  const stirAction = new THREE.Group();
  stirAction.name = 'cat-held stirring stick action';
  stirAction.position.set(0.18, 0.62, 0.36);
  // Que khuay huong ve phia truoc mat meo, trung voi huong nhin vao noi.
  addCylinderBetween(stirAction, [0, 0, 0], [0.08, 0.04, 1.18], 0.026, materials.wood);
  addMesh(stirAction, new THREE.SphereGeometry(0.11, 16, 8), pawMat, [-0.04, 0.02, 0.02], [1, 0.78, 0.72]);
  addMesh(stirAction, new THREE.SphereGeometry(0.1, 16, 8), pawMat, [0.05, -0.03, 0.22], [1, 0.78, 0.72]);
  cat.add(stirAction);

  animated.cat.tailPivot = tailPivot;
  animated.cat.bell = bell;
  animated.cat.group = cat;
  animated.cat.stirAction = stirAction;
  animated.cat.eyes = eyes;
  state.groups.charactersGroup.add(cat);
}


