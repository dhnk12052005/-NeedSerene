// Module src/characters/duck.js: cac ham duoc tach tu main.js de de bao tri.

// Vit Call Duck thu ngan: ngoi ghe la khoai, viet hoa don va co style gian xao de thuong.
function createDuck() {
  const chair = new THREE.Group();
  chair.name = 'floating taro-leaf beanbag chair with Call Duck receptionist';
  chair.position.copy(toWorld('ground', -0.72, 0.48, -1.25));

  addMesh(chair, new THREE.SphereGeometry(0.45, 32, 16), materials.leaf, [0, 0.18, 0], [1.45, 0.42, 1.1], [0, 0.1, -0.03]);
  for (let i = 0; i < 5; i += 1) {
    addMesh(chair, new THREE.CylinderGeometry(0.01, 0.018, 0.78, 8), materials.leafLight, [0, 0.35, 0], [1, 1, 1], [Math.PI / 2, 0.2, i * 0.7]);
  }
  addMesh(chair, new THREE.CylinderGeometry(0.055, 0.07, 0.42, 10), materials.leaf, [0.4, -0.02, -0.2], [1, 1, 1], [0.55, 0, -0.35]);

  const duck = new THREE.Group();
  duck.position.set(0, 0.42, 0.06);
  addMesh(duck, new THREE.SphereGeometry(0.32, 32, 16), materials.duckFeather, [0, 0.27, 0], [1.0, 0.9, 0.95]);
  addSoftFoot(duck, materials.duckBeak, [-0.13, 0.02, 0.18], [1.15, 0.38, 0.72], [0, 0, 0.15]);
  addSoftFoot(duck, materials.duckBeak, [0.13, 0.02, 0.18], [1.15, 0.38, 0.72], [0, 0, -0.15]);
  const head = new THREE.Group();
  head.position.set(0, 0.76, 0.05);
  addMesh(head, new THREE.SphereGeometry(0.28, 32, 16), materials.duckFeather, [0, 0, 0], [1, 0.95, 0.92]);
  addMesh(head, new THREE.SphereGeometry(0.105, 18, 10), materials.duckBeak, [0, -0.04, 0.3], [1.65, 0.55, 0.72]);
  addMesh(head, new THREE.SphereGeometry(0.055, 14, 8), materials.duckBeak, [0, -0.095, 0.36], [1.3, 0.38, 0.42]);
  const eyes = createEyePair(head, 0.14, 0.07, 0.27, 0.08, 3.7, 0.6);
  duck.add(head);

  const bow = createBow(0x7f37c6);
  bow.position.set(0, 0.57, -0.22);
  bow.scale.setScalar(1.35);
  duck.add(bow);

  const glasses = new THREE.Group();
  glasses.name = 'leopard cat-eye glasses';
  glasses.position.set(0, 0.84, 0.34);
  for (const x of [-0.12, 0.12]) {
    addMesh(glasses, new THREE.TorusGeometry(0.09, 0.012, 8, 20), standardMaterial(0xd39b49, { roughness: 0.55 }), [x, 0, 0], [1.25, 0.75, 1]);
    addMesh(glasses, new THREE.SphereGeometry(0.017, 8, 6), materials.black, [x - 0.05, 0.045, 0.02]);
    addMesh(glasses, new THREE.SphereGeometry(0.014, 8, 6), materials.black, [x + 0.045, -0.035, 0.02]);
  }
  addMesh(glasses, new THREE.BoxGeometry(0.08, 0.015, 0.015), standardMaterial(0xd39b49, { roughness: 0.55 }), [0, 0, 0]);
  duck.add(glasses);

  const hat = createWitchHat(0.18, 0.34, 0x603097, 0xc188ff);
  hat.position.set(0.08, 1.02, 0.03);
  hat.rotation.set(-0.18, 0.18, -0.34);
  duck.add(hat);

  const wing = new THREE.Group();
  wing.position.set(0.26, 0.38, 0.22);
  addSoftLimb(wing, materials.duckFeather, [0, 0, 0], 0.07, 0.18, [1.0, 0.8, 0.8], [0.25, 0, -1.05]);
  addMesh(wing, new THREE.CylinderGeometry(0.012, 0.012, 0.35, 8), standardMaterial(0x1c1725, { roughness: 0.7 }), [0.11, -0.05, 0.16], [1, 1, 1], [Math.PI / 2, 0.2, -0.25]);
  duck.add(wing);

  chair.add(duck);

  animated.duck.chair = chair;
  animated.duck.head = head;
  animated.duck.wing = wing;
  animated.duck.eyes = eyes;
  state.groups.charactersGroup.add(chair);
}


