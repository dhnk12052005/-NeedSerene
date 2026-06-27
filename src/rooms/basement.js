// Module src/rooms/basement.js: cac ham duoc tach tu main.js de de bao tri.

// Tang ham: phong nau thuoc doc, noi lon, lua, ke nguyen lieu, sach va bang order.
function createBasement() {
  const group = state.groups.basementGroup;
  group.name = 'basement poison brewing room';
  group.position.set(FLOOR_POSITIONS.basement.x, FLOOR_POSITIONS.basement.y, FLOOR_POSITIONS.basement.z);
  group.add(createStoneRoom(5.4, 2.4, ROOM_DEPTH, 'Basement', { rightWall: false }));
  group.add(createBasementExpansion());

  const cauldron = createCauldron(true);
  cauldron.position.set(-0.35, 0.38, 0.28);
  group.add(cauldron);

  const fire = createFirePit();
  fire.position.set(-0.35, 0.13, 0.28);
  group.add(fire);

  const leftLamp = createMagicFlameLamp(0xff8f3d, 0.78);
  leftLamp.position.set(-2.05, 0.35, 1.35);
  group.add(leftLamp);

  const rightLamp = createMagicFlameLamp(0x84f7ff, 0.7);
  rightLamp.position.set(1.95, 0.38, 1.25);
  group.add(rightLamp);

  const leftPot = createCauldron(false, 0.58);
  leftPot.position.set(-2.0, 1.5, -1.1);
  group.add(leftPot);
  addCylinderBetween(group, [-2.0, 2.35, -1.1], [-2.0, 1.82, -1.1], 0.025, materials.copper);

  const rightPot = createCauldron(false, 0.48);
  rightPot.position.set(1.4, 1.45, -1.05);
  group.add(rightPot);
  addCylinderBetween(group, [1.4, 2.35, -1.05], [1.4, 1.72, -1.05], 0.025, materials.copper);

  const shelf = createIngredientShelf();
  shelf.position.set(1.55, 0.45, -1.78);
  group.add(shelf);

  const bookcase = createBookcase();
  bookcase.position.set(-2.0, 0.65, -1.78);
  group.add(bookcase);

  for (let i = 0; i < 8; i += 1) {
    const book = createBook(0.25 + (i % 3) * 0.05, 0.08, 0.34, i % 2 === 0 ? 0x5d2a86 : 0x7a3b23);
    book.position.set(-1.8 + i * 0.25, 0.22 + (i % 2) * 0.04, 1.28 + (i % 3) * 0.22);
    book.rotation.set(0.05 * i, 0.12 * i, (i % 2 ? -0.45 : 0.35));
    group.add(book);
  }

  for (let i = 0; i < 5; i += 1) {
    const stain = addMesh(
      group,
      new THREE.SphereGeometry(0.26 + i * 0.025, 16, 8),
      standardMaterial(i % 2 ? 0x9b4dff : 0x44ff55, {
        emissive: i % 2 ? 0x6e20ff : 0x22d941,
        emissiveIntensity: 0.75,
        transparent: true,
        opacity: 0.48,
        roughness: 0.55,
      }),
      [-1.4 + i * 0.55, 0.11, 1.25 + (i % 2) * 0.35],
      [1, 0.035, 0.65],
      [0, 0, 0.4 * i],
    );
    stain.name = 'stylized poison stain';
  }

  const board = createOrderBoard('BREW ORDERS', 4);
  board.position.set(2.08, 1.38, -1.92);
  board.rotation.y = -0.04;
  group.add(board);

  const hook = addMesh(group, new THREE.TorusGeometry(0.12, 0.015, 8, 20, Math.PI * 1.5), materials.copper, [-2.45, 1.72, -1.85], [1, 1, 1], [Math.PI / 2, 0, 0]);
  hook.name = 'banana-phone hook';
  const banana = createBananaPhone();
  banana.position.set(-2.45, 1.42, -1.72);
  banana.rotation.set(0.1, 0.1, -0.35);
  group.add(banana);
  animated.bananas.push({ group: banana, offset: 0.3 });

  createBasementEffects(group);
}

// Mo rong tang ham sang ben phai, nam duoi tang 1 va phong duoi tang 2 theo phan sketch khoanh do.


// Mo rong tang ham sang ben phai, nam duoi tang 1 va phong duoi tang 2 theo phan sketch khoanh do.
function createBasementExpansion() {
  const group = new THREE.Group();
  group.name = 'expanded basement lower hall';
  const width = 10.95;
  const depth = ROOM_DEPTH;
  const startX = 2.65;
  const centerX = startX + width / 2;

  addMesh(group, new THREE.BoxGeometry(width, 0.18, depth), materials.stoneDark, [centerX, 0, ROOM_CENTER_Z]).receiveShadow = true;
  // Khu tang ham mo rong de thoang mat truoc, khong dung vach dung che ngang khong gian.

  for (let i = 0; i < 12; i += 1) {
    const tile = addMesh(
      group,
      new THREE.BoxGeometry(0.045, 0.018, depth * 0.86),
      materials.stone,
      [startX + 0.55 + i * 0.82, 0.105, ROOM_CENTER_Z + 0.06],
    );
    tile.castShadow = false;
  }

  const lamp = createMagicFlameLamp(0x84f7ff, 0.58);
  lamp.position.set(startX + width - 1.0, 0.35, 1.35);
  group.add(lamp);

  const giantLamp = createMagicFlameLamp(0x84f7ff, 2.9);
  giantLamp.name = 'five-times larger lower hall magic flame lamp';
  giantLamp.position.set(startX + 4.65, 0.12, 1.26);
  const giantLampGlow = new THREE.PointLight(0x9ff4ff, 4.2, 9.5, 1.45);
  giantLampGlow.position.set(0, 1.05, 0);
  giantLamp.add(giantLampGlow);
  group.add(giantLamp);

  // Den chum nay treo o tran khu tang ham mo rong, dung de soi vung cho cho moi duoc dua xuong.
  const lowerChandelier = createFlameChandelier(1.08);
  lowerChandelier.name = 'expanded basement ceiling flame chandelier';
  lowerChandelier.position.set(startX + 7.8, 2.27, 0.78);
  const dogAreaLight = new THREE.PointLight(0xc9fdff, 2.45, 6.4, 1.55);
  dogAreaLight.position.set(0, -0.56, 0.05);
  lowerChandelier.add(dogAreaLight);
  group.add(lowerChandelier);

  const lowerBackPortal = createMagicPortal();
  lowerBackPortal.name = 'lower floor back wall magic portal';
  lowerBackPortal.position.set(6.35, 1.25, ROOM_BACK_Z + 0.32);
  lowerBackPortal.scale.setScalar(1.16);
  group.add(lowerBackPortal);

  const dogSidePortal = createMagicPortal();
  dogSidePortal.name = 'side wall portal beside dog';
  dogSidePortal.position.set(startX + width - 1.45, 1.2, 1.42);
  dogSidePortal.rotation.y = -Math.PI / 2 + 0.16;
  dogSidePortal.scale.setScalar(1.12);
  group.add(dogSidePortal);

  return group;
}

// Tang 1: quay tiep tan, cua chinh, bang hieu, vit thu ngan va do ban hang.
