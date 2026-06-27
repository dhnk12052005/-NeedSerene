// Module src/characters/frog.js: cac ham duoc tach tu main.js de de bao tri.

// Ech Pacman showroom: dang tron mem, be chai potion va chi dan khach.
function createPacmanFrog() {
  const frog = new THREE.Group();
  frog.name = 'Pacman frog showroom assistant, sleepy but helpful';
  frog.position.copy(toWorld('second', -0.45, 0.3, 0.32));
  frog.rotation.y = -Math.PI / 4;

  addMesh(frog, new THREE.SphereGeometry(0.45, 32, 16), materials.frogGreen, [0, 0.4, 0], [1.18, 0.82, 1.0]);
  addMesh(frog, new THREE.SphereGeometry(0.34, 24, 12), materials.frogBelly, [0, 0.3, 0.31], [1.05, 0.42, 0.45]);
  addSoftFoot(frog, materials.frogGreen, [-0.28, 0.08, 0.28], [1.4, 0.5, 0.9], [0, 0, 0.18]);
  addSoftFoot(frog, materials.frogGreen, [0.28, 0.08, 0.28], [1.4, 0.5, 0.9], [0, 0, -0.18]);
  const mouth = addSoftLimb(frog, materials.black, [0, 0.48, 0.49], 0.017, 0.52, [1, 1, 0.6], [0, 0, Math.PI / 2]);
  mouth.name = 'wide sleepy yawn mouth';

  for (const x of [-0.22, 0.22]) {
    addMesh(frog, new THREE.SphereGeometry(0.13, 20, 10), materials.frogGreen, [x, 0.84, 0.12], [1, 1.15, 0.95]);
    const eye = createEye(frog, [x, 0.86, 0.22], 0.082);
    registerBlink(eye, 5.4, x > 0 ? 1.4 : 1.2);
  }

  addMesh(frog, new THREE.SphereGeometry(0.31, 24, 12), materials.shirt, [0, 0.33, 0.5], [1.12, 0.52, 0.18]);
  addMesh(frog, new THREE.SphereGeometry(0.27, 20, 10), materials.trousers, [0, 0.18, 0.51], [1.05, 0.42, 0.16]);
  const bow = createBow(0x5d2a86);
  bow.position.set(0, 0.51, 0.53);
  bow.scale.setScalar(0.75);
  frog.add(bow);

  const hat = createWitchHat(0.2, 0.34, 0x2c173f, 0x82b7ff);
  hat.position.set(0.05, 1.0, 0.03);
  hat.rotation.z = -0.18;
  frog.add(hat);

  const arm = new THREE.Group();
  arm.position.set(0.36, 0.42, 0.28);
  addSoftLimb(arm, materials.frogGreen, [0.12, 0.03, 0.08], 0.055, 0.35, [1, 1, 1], [0, 0, -0.78]);
  const bottle = createPotionBottle(0x55c7ff, 'round', 0.36);
  bottle.position.set(0.34, 0.16, 0.2);
  arm.add(bottle);
  frog.add(arm);

  const pointArm = new THREE.Group();
  pointArm.position.set(-0.34, 0.44, 0.25);
  addSoftLimb(pointArm, materials.frogGreen, [-0.15, 0.04, 0.08], 0.052, 0.38, [1, 1, 1], [0, 0, 0.78]);
  addMesh(pointArm, new THREE.SphereGeometry(0.07, 12, 8), materials.frogGreen, [-0.33, 0.14, 0.12], [1, 0.8, 0.75]);
  frog.add(pointArm);

  animated.frog.group = frog;
  animated.frog.arm = arm;
  animated.frog.pointArm = pointArm;
  animated.frog.mouth = mouth;
  animated.frog.bottle = bottle;
  state.groups.charactersGroup.add(frog);
}


