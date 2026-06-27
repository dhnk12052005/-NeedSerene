// Module src/rooms/secondFloor.js: cac ham duoc tach tu main.js de de bao tri.

// Tang 2: showroom potion, cua so trang, ke chai thuoc va ech nhan vien.
function createSecondFloor() {
  const group = state.groups.secondFloorGroup;
  group.name = 'second floor potion showroom';
  group.position.set(FLOOR_POSITIONS.second.x, FLOOR_POSITIONS.second.y, FLOOR_POSITIONS.second.z);
  group.add(createStoneRoom(5.45, 2.45, ROOM_DEPTH, 'Second', { leftWall: false, rightWall: false, backWall: false }));

  const windowFrame = new THREE.Group();
  windowFrame.position.set(0.05, 1.45, -2.06);
  addMesh(windowFrame, new THREE.TorusGeometry(0.55, 0.045, 12, 36), materials.copper, [0, 0, 0.05]);
  addMesh(windowFrame, new THREE.BoxGeometry(0.08, 1.0, 0.06), materials.copper, [0, 0, 0.08]);
  addMesh(windowFrame, new THREE.BoxGeometry(1.0, 0.08, 0.06), materials.copper, [0, 0, 0.08]);
  addMesh(
    windowFrame,
    new THREE.SphereGeometry(0.45, 24, 12),
    standardMaterial(0x92b8ff, { emissive: 0x3f73ff, emissiveIntensity: 0.38, transparent: true, opacity: 0.22 }),
    [0, 0, -0.02],
    [1, 1, 0.05],
  );
  group.add(windowFrame);
  addMoonlightIntoShowroom(group);

  const leftShelf = createPotionShelf(2.1, 1.65, 3);
  leftShelf.position.set(-1.65, 0.82, -1.74);
  group.add(leftShelf);

  const rightShelf = createPotionShelf(2.25, 1.78, 4);
  rightShelf.position.set(1.38, 0.88, -1.74);
  group.add(rightShelf);

  const crystal = createCrystalBall();
  crystal.position.set(2.05, 0.45, 1.18);
  group.add(crystal);

  const showroomLamp = createMagicFlameLamp(0x82b7ff, 0.58);
  showroomLamp.position.set(-2.15, 0.28, 1.3);
  group.add(showroomLamp);

  const board = createOrderBoard('CUSTOM ORDERS', 8);
  board.position.set(2.05, 1.34, -1.9);
  group.add(board);

  const banana = createBananaPhone();
  banana.position.set(1.05, 1.35, -1.74);
  banana.rotation.set(0.05, -0.2, 0.2);
  banana.scale.setScalar(0.7);
  group.add(banana);
  animated.bananas.push({ group: banana, offset: 4.4 });

  addShowroomProps(group);
}

// Tao vet sang xanh nhe chui qua cua so tang 2, nhu anh trang le loi vao showroom.


// Tao vet sang xanh nhe chui qua cua so tang 2, nhu anh trang le loi vao showroom.
function addMoonlightIntoShowroom(parent) {
  const beamMat = basicMaterial(0x9fcfff, {
    transparent: true,
    opacity: 0.13,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const mainBeam = addMesh(
    parent,
    new THREE.ConeGeometry(0.52, 2.45, 32, 1, true),
    beamMat,
    [0.08, 1.32, -0.9],
    [1.2, 0.48, 1],
    [Math.PI / 2, 0.05, -0.12],
  );
  mainBeam.name = 'soft moonbeam through second floor window';
  mainBeam.castShadow = false;
  mainBeam.receiveShadow = false;

  const thinBeam = addMesh(
    parent,
    new THREE.ConeGeometry(0.32, 2.05, 24, 1, true),
    basicMaterial(0xd7ecff, {
      transparent: true,
      opacity: 0.1,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    [-0.25, 1.22, -0.75],
    [0.7, 0.34, 1],
    [Math.PI / 2, -0.1, 0.16],
  );
  thinBeam.name = 'thin moonbeam edge';
  thinBeam.castShadow = false;
  thinBeam.receiveShadow = false;

  const floorGlow = addMesh(
    parent,
    new THREE.CircleGeometry(0.62, 32),
    basicMaterial(0xaecfff, {
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    [0.35, 0.125, -0.35],
    [1.45, 0.55, 1],
    [Math.PI / 2, 0, 0.18],
  );
  floorGlow.name = 'moonlight patch on showroom floor';
  floorGlow.castShadow = false;
  floorGlow.receiveShadow = false;
}

// Gom cac nhan vat chinh vao charactersGroup de de quan ly/animate.
