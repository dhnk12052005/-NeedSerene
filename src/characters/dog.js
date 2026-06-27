// Module src/characters/dog.js: cac ham duoc tach tu main.js de de bao tri.

// Cho Bernese tro ly pha che: than tron mem, kinh do, cam cong thuc va do potion.
function createBerneseDog() {
  const dog = new THREE.Group();
  dog.name = 'Bernese Mountain dog assistant, round clumsy plush style';
  const carpetBase = new THREE.Vector3(FLOOR_POSITIONS.basement.x + 10.65, FLOOR_POSITIONS.basement.y + 0.68, 1.08);
  const rideCarpet = createDisplayFlyingCarpet();
  rideCarpet.name = 'dog riding flying carpet';
  rideCarpet.position.copy(carpetBase);
  rideCarpet.rotation.y = Math.PI / 2;
  rideCarpet.scale.set(1.45, 1, 1.55);
  state.groups.effectsGroup.add(rideCarpet);

  dog.position.copy(carpetBase).add(new THREE.Vector3(0, 0.24, 0));
  dog.rotation.y = -0.5;

  addMesh(dog, new THREE.SphereGeometry(0.54, 32, 16), materials.dogBlack, [0, 0.42, 0], [1.08, 0.95, 0.95]);
  addMesh(dog, new THREE.SphereGeometry(0.32, 24, 12), materials.dogWhite, [0, 0.48, 0.34], [0.9, 0.8, 0.38]);
  addSoftLimb(dog, materials.dogBlack, [-0.25, 0.16, 0.1], 0.09, 0.22, [1, 1, 1], [0.05, 0, 0.08]);
  addSoftLimb(dog, materials.dogBlack, [0.25, 0.16, 0.1], 0.09, 0.22, [1, 1, 1], [0.05, 0, -0.08]);
  addSoftFoot(dog, materials.dogWhite, [-0.27, 0.04, 0.34], [1.35, 0.55, 0.9], [0, 0, 0.08]);
  addSoftFoot(dog, materials.dogWhite, [0.27, 0.04, 0.34], [1.35, 0.55, 0.9], [0, 0, -0.08]);
  const head = new THREE.Group();
  head.position.set(0, 1.02, 0.08);
  addMesh(head, new THREE.SphereGeometry(0.43, 32, 16), materials.dogBlack, [0, 0, 0], [1.05, 0.86, 0.9]);
  addMesh(head, new THREE.SphereGeometry(0.24, 24, 12), materials.dogWhite, [0, -0.09, 0.34], [1.0, 0.72, 0.45]);
  addMesh(head, new THREE.SphereGeometry(0.09, 16, 8), materials.dogBrown, [-0.18, -0.04, 0.38], [1, 0.7, 0.5]);
  addMesh(head, new THREE.SphereGeometry(0.09, 16, 8), materials.dogBrown, [0.18, -0.04, 0.38], [1, 0.7, 0.5]);
  addCheek(head, materials.dogWhite, [-0.13, -0.14, 0.43], [1.2, 0.72, 0.5]);
  addCheek(head, materials.dogWhite, [0.13, -0.14, 0.43], [1.2, 0.72, 0.5]);
  addMesh(head, new THREE.SphereGeometry(0.055, 12, 8), materials.black, [0, -0.17, 0.5], [1.15, 0.75, 0.9]);
  const eyes = createEyePair(head, 0.18, 0.06, 0.43, 0.078, 4.8, 1.7);
  for (const x of [-0.34, 0.34]) {
    addMesh(head, new THREE.SphereGeometry(0.14, 16, 8), materials.dogBlack, [x, -0.02, -0.02], [0.58, 1.2, 0.75], [0, 0, 0.25 * Math.sign(x)]);
  }
  const hat = createWitchHat(0.42, 0.44, 0x2d163d, 0x8d53b8);
  hat.position.set(0, 0.34, 0);
  hat.rotation.set(-0.08, -0.04, 0.12);
  head.add(hat);
  const flower = createDroopingFlower();
  flower.position.set(0.2, 0.72, 0.02);
  flower.rotation.z = -0.6;
  head.add(flower);
  dog.add(head);

  const glasses = new THREE.Group();
  glasses.position.set(0, 1.08, 0.51);
  for (const x of [-0.13, 0.13]) {
    addMesh(glasses, new THREE.TorusGeometry(0.11, 0.018, 8, 22), materials.redGlass, [x, 0, 0]);
  }
  addMesh(glasses, new THREE.BoxGeometry(0.1, 0.02, 0.02), materials.redGlass, [0, 0, 0]);
  dog.add(glasses);

  const recipe = addMesh(dog, new THREE.BoxGeometry(0.38, 0.018, 0.48), materials.paper, [-0.45, 0.66, 0.48], [1, 1, 1], [0.2, 0, -0.22]);
  recipe.name = 'recipe sheet in dog paw';
  addMesh(dog, new THREE.SphereGeometry(0.13, 16, 8), materials.dogWhite, [-0.32, 0.62, 0.42], [1, 0.8, 0.8]);

  const pourArm = new THREE.Group();
  pourArm.position.set(0.4, 0.68, 0.35);
  addSoftLimb(pourArm, materials.dogBrown, [0.18, 0.0, 0.05], 0.06, 0.44, [1, 1, 1], [0, 0, -0.8]);
  addMesh(pourArm, new THREE.SphereGeometry(0.095, 16, 8), materials.dogWhite, [0.33, -0.18, 0.1], [1, 0.8, 0.75]);
  const bottle = createPotionBottle(0xff3333, 'tall', 0.42);
  bottle.position.set(0.38, -0.22, 0.1);
  bottle.rotation.z = -0.65;
  pourArm.add(bottle);
  dog.add(pourArm);

  const drops = [];
  for (let i = 0; i < 8; i += 1) {
    const drop = addMesh(
      dog,
      new THREE.SphereGeometry(0.035, 10, 8),
      standardMaterial(0xff4c5d, { emissive: 0xff2222, emissiveIntensity: 1.1, transparent: true, opacity: 0.9 }),
      [0.52 - i * 0.05, 0.56 - i * 0.04, 0.56 - i * 0.02],
    );
    drops.push(drop);
  }

  animated.dog.group = dog;
  animated.dog.basePosition = dog.position.clone();
  animated.dog.rideCarpet = rideCarpet;
  animated.dog.carpetBasePosition = rideCarpet.position.clone();
  animated.dog.head = head;
  animated.dog.pourArm = pourArm;
  animated.dog.glasses = glasses;
  animated.dog.drops = drops;
  animated.dog.eyes = eyes;
  state.groups.charactersGroup.add(dog);
}


