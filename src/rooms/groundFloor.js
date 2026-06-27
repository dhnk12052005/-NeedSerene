// Module src/rooms/groundFloor.js: cac ham duoc tach tu main.js de de bao tri.

// Tang 1: quay tiep tan, cua chinh, bang hieu, vit thu ngan va do ban hang.
function createGroundFloor() {
  const group = state.groups.groundFloorGroup;
  group.name = 'ground floor reception and sales counter';
  group.position.set(FLOOR_POSITIONS.ground.x, FLOOR_POSITIONS.ground.y, FLOOR_POSITIONS.ground.z);
  group.add(createStoneRoom(5.45, 2.45, ROOM_DEPTH, 'Ground', { leftWall: false, rightWall: false, backWall: false }));

  const door = new THREE.Group();
  door.position.set(-1.9, 0.74, -2.05);
  addMesh(door, new THREE.BoxGeometry(0.95, 1.55, 0.08), materials.woodDark, [0, 0, 0]);
  addMesh(door, new THREE.TorusGeometry(0.09, 0.015, 8, 24), materials.copper, [0.27, 0.05, 0.08], [1, 1, 1], [0, 0, 0]);
  addMesh(door, new THREE.BoxGeometry(0.72, 0.08, 0.09), materials.copper, [0, 0.56, 0.07]);
  group.add(door);

  const sign = createShopSign();
  // Day treo trong createShopSign() cao 0.8, nen dat tam bien o 4.32 de dau day cham sat tran tang 2.
  sign.position.set(0, 4.32, 2.12);
  group.add(sign);

  const wallChandelier = createFlameChandelier(1.95, 1.75);
  wallChandelier.name = 'front wall magic flame chandelier';
  wallChandelier.position.set(-3.45, 4.24, 0.32);
  const deepLight = new THREE.PointLight(0xbffcff, 5.4, 11.5, 1.35);
  deepLight.position.set(0, -1.1, 0.08);
  wallChandelier.add(deepLight);
  group.add(wallChandelier);

  const counterStation = new THREE.Group();
  counterStation.name = 'short reception counter station in front of duck';
  counterStation.position.set(-0.75, 0.67, -0.62);
  counterStation.add(createGlassCounter());
  addCounterProps(counterStation);
  group.add(counterStation);

  const candles = createCandleCluster();
  candles.position.set(1.95, 0.22, 1.35);
  group.add(candles);

  const counterLamp = createMagicFlameLamp(0xffb85c, 0.62);
  counterLamp.position.set(-1.95, 0.28, 0.95);
  group.add(counterLamp);

  const stairs = createMagicStoneStairs();
  state.groups.uiMagicGroup.add(stairs);
  const basementStairs = createBasementStoneStairs();
  state.groups.uiMagicGroup.add(basementStairs);
}

// Khong gian phu nam ngay duoi showroom tang 2: co cua so, trang chieu, den lua tran va tham bay o giua.


// Khong gian phu nam ngay duoi showroom tang 2: co cua so, trang chieu, den lua tran va tham bay o giua.
function createUnderSecondFloor() {
  const group = state.groups.underSecondFloorGroup;
  group.name = 'moonlit room under second floor';
  group.position.set(FLOOR_POSITIONS.second.x, FLOOR_POSITIONS.ground.y, FLOOR_POSITIONS.second.z);
  group.add(createStoneRoom(5.45, 2.45, ROOM_DEPTH, 'Moonlit lower room', { leftWall: false, rightWall: false, floor: false, backWall: false }));

  const windowFrame = createMoonWindow(0.82);
  windowFrame.position.set(0.95, 1.48, -2.06);
  group.add(windowFrame);
  addMoonlightIntoLowerRoom(group);

  const chandelier = createFlameChandelier(0.78);
  chandelier.position.set(0.15, 2.18, 0.1);
  group.add(chandelier);

  const lamp = createMagicFlameLamp(0x84f7ff, 0.62);
  lamp.position.set(-1.55, 0.85, 1.15);
  group.add(lamp);
}


// Tao moon window cho scene potion shop.
function createMoonWindow(scale = 1) {
  const windowFrame = new THREE.Group();
  windowFrame.name = 'small moonlit window';
  addMesh(windowFrame, new THREE.TorusGeometry(0.43 * scale, 0.035 * scale, 12, 34), materials.copper, [0, 0, 0.05]);
  addMesh(windowFrame, new THREE.BoxGeometry(0.065 * scale, 0.76 * scale, 0.055 * scale), materials.copper, [0, 0, 0.08]);
  addMesh(windowFrame, new THREE.BoxGeometry(0.76 * scale, 0.065 * scale, 0.055 * scale), materials.copper, [0, 0, 0.08]);
  addMesh(
    windowFrame,
    new THREE.SphereGeometry(0.36 * scale, 24, 12),
    standardMaterial(0x92b8ff, { emissive: 0x3f73ff, emissiveIntensity: 0.35, transparent: true, opacity: 0.18 }),
    [0, 0, -0.02],
    [1, 1, 0.05],
  );
  return windowFrame;
}


// Them moonlight into lower room vao group/scene duoc truyen vao.
function addMoonlightIntoLowerRoom(parent) {
  const beam = addMesh(
    parent,
    new THREE.ConeGeometry(0.42, 2.15, 28, 1, true),
    basicMaterial(0xaedcff, {
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    [0.95, 1.2, -0.9],
    [1.05, 0.42, 1],
    [Math.PI / 2, -0.05, 0.16],
  );
  beam.name = 'moonbeam under second floor';
  beam.castShadow = false;
  beam.receiveShadow = false;

  const floorGlow = addMesh(
    parent,
    new THREE.CircleGeometry(0.52, 32),
    basicMaterial(0xaecfff, {
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    [0.65, 0.13, -0.05],
    [1.4, 0.62, 1],
    [Math.PI / 2, 0, -0.22],
  );
  floorGlow.name = 'lower room moonlight floor patch';
  floorGlow.castShadow = false;
  floorGlow.receiveShadow = false;
}
