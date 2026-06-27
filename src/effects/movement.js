// Module src/effects/movement.js: cac ham duoc tach tu main.js de de bao tri.

// Tao cau thang da phep noi tang 1 voi tang 2 theo bo cuc bac thang.
function createMagicStoneStairs() {
  const group = new THREE.Group();
  group.name = 'magic anti-theft stone stairs';
  const stairDepth = 1.75;
  const wallHugOffset = -1.0;
  const start = toWorld('ground', 2.15, 0.18, 0);
  const end = toWorld('second', -2.45, 0.18, 0);
  for (let i = 0; i < 8; i += 1) {
    const t = i / 7;
    const pos = start.clone().lerp(end, t);
    const step = addMesh(group, new THREE.BoxGeometry(0.62, 0.14, stairDepth), materials.stoneLight, [pos.x, pos.y, pos.z + wallHugOffset], [1, 1, 1], [0, 0.1, -0.08]);
    step.receiveShadow = true;
    const rune = addMesh(
      group,
      new THREE.TorusGeometry(0.08, 0.006, 8, 18),
      standardMaterial(0x87f7ff, { emissive: 0x4ccfff, emissiveIntensity: 0.8 }),
      [pos.x, pos.y + 0.09, pos.z + wallHugOffset + stairDepth * 0.36],
      [1, 1, 1],
      [Math.PI / 2, 0, i * 0.22],
    );
    animated.runes.push({ mesh: rune, offset: i * 0.12 });
  }
  return group;
}




// Cau thang moi noi tu tang 1 xuong tang ham mo rong.
function createBasementStoneStairs() {
  const group = new THREE.Group();
  group.name = 'stone stairs from ground floor down to basement';
  const stairDepth = 1.35;
  const outerStairZ = ROOM_BACK_Z + ROOM_DEPTH - stairDepth / 2 - 0.16;
  const start = new THREE.Vector3(FLOOR_POSITIONS.ground.x + 2.18, FLOOR_POSITIONS.ground.y + 0.16, outerStairZ);
  const end = new THREE.Vector3(FLOOR_POSITIONS.basement.x + 9.15, FLOOR_POSITIONS.basement.y + 0.18, outerStairZ);

  for (let i = 0; i < 9; i += 1) {
    const t = i / 8;
    const pos = start.clone().lerp(end, t);
    const step = addMesh(
      group,
      new THREE.BoxGeometry(0.72, 0.14, stairDepth),
      materials.stoneLight,
      [pos.x, pos.y, pos.z],
      [1, 1, 1],
      [0, 0.08, -0.04],
    );
    step.receiveShadow = true;

    const rune = addMesh(
      group,
      new THREE.TorusGeometry(0.07, 0.006, 8, 18),
      standardMaterial(0x87f7ff, { emissive: 0x4ccfff, emissiveIntensity: 0.8 }),
      [pos.x, pos.y + 0.09, pos.z + stairDepth * 0.34],
      [1, 1, 1],
      [Math.PI / 2, 0, i * 0.2],
    );
    animated.runes.push({ mesh: rune, offset: 0.5 + i * 0.12 });
  }

  return group;
}

// Tao ke potion showroom va lap nhieu chai thuoc hinh dang khac nhau.


// Tao display flying carpet cho scene potion shop.
function createDisplayFlyingCarpet() {
  const carpet = new THREE.Group();
  addMesh(carpet, new THREE.BoxGeometry(0.54, 0.04, 0.95), materials.velvetPurple, [0, 0, 0]);
  addMesh(carpet, new THREE.BoxGeometry(0.42, 0.018, 0.72), standardMaterial(0x2b713d, { roughness: 0.75 }), [0, 0.034, 0]);
  for (let f = 0; f < 6; f += 1) {
    addMesh(carpet, new THREE.CylinderGeometry(0.006, 0.006, 0.18, 6), materials.glowYellow, [-0.22 + f * 0.088, 0.01, -0.58], [1, 1, 1], [Math.PI / 2, 0, 0]);
    addMesh(carpet, new THREE.CylinderGeometry(0.006, 0.006, 0.18, 6), materials.glowYellow, [-0.22 + f * 0.088, 0.01, 0.58], [1, 1, 1], [Math.PI / 2, 0, 0]);
  }
  addMesh(
    carpet,
    new THREE.SphereGeometry(0.28, 20, 8),
    basicMaterial(0x9b4dff, { transparent: true, opacity: 0.14, depthWrite: false }),
    [0, -0.08, 0],
    [1.1, 0.12, 1.25],
  );
  return carpet;
}

// Cong dich chuyen dung sat tuong: khung co phat sang va loi nuoc xoay theo mat phang dung.


// Hai tham bay hoat dong nhu thang may giua tang ham va tang 1, dat song song tren mat ngang.
function createFlyingCarpets() {
  const yLow = FLOOR_POSITIONS.basement.y + 0.65;
  const yHigh = FLOOR_POSITIONS.ground.y - 0.25;
  const yMid = (yLow + yHigh) / 2;
  const shaftX = FLOOR_POSITIONS.basement.x + 2.28;
  for (let i = 0; i < 2; i += 1) {
    const carpet = new THREE.Group();
    carpet.name = 'small flying carpet elevator';
    carpet.position.set(shaftX, yMid, 1.55 - i * 0.42);
    carpet.rotation.y = Math.PI / 2;
    addMesh(carpet, new THREE.BoxGeometry(0.44, 0.04, 0.78), materials.velvetPurple, [0, 0, 0]);
    addMesh(carpet, new THREE.BoxGeometry(0.34, 0.018, 0.56), standardMaterial(0x2b713d, { roughness: 0.75 }), [0, 0.032, 0]);
    for (let f = 0; f < 6; f += 1) {
      addMesh(carpet, new THREE.CylinderGeometry(0.006, 0.006, 0.16, 6), materials.glowYellow, [-0.18 + f * 0.072, 0, -0.48], [1, 1, 1], [Math.PI / 2, 0, 0]);
      addMesh(carpet, new THREE.CylinderGeometry(0.006, 0.006, 0.16, 6), materials.glowYellow, [-0.18 + f * 0.072, 0, 0.48], [1, 1, 1], [Math.PI / 2, 0, 0]);
    }
    const glow = addMesh(
      carpet,
      new THREE.SphereGeometry(0.24, 20, 8),
      basicMaterial(0x9b4dff, { transparent: true, opacity: 0.16, depthWrite: false }),
      [0, -0.08, 0],
      [1, 0.14, 1.1],
    );
    glow.name = 'carpet magic underside glow';
    state.groups.effectsGroup.add(carpet);
    animated.carpets.push({ group: carpet, yLow, yHigh, offset: i * Math.PI });
  }
}



// Note order rung tren bang tang 2, mot note gap thanh chim giay bay xuong tang ham.
function createOrderNotes() {
  const secondBoardWorld = toWorld('second', 2.05, 1.35, -1.78);
  const basementBoardWorld = toWorld('basement', 2.08, 1.35, -1.78);

  for (let i = 0; i < 7; i += 1) {
    const note = addMesh(
      state.groups.effectsGroup,
      new THREE.BoxGeometry(0.22, 0.16, 0.018),
      i % 2 ? materials.warningPaper : materials.paper,
      [secondBoardWorld.x - 0.55 + (i % 4) * 0.3, secondBoardWorld.y + 0.28 - Math.floor(i / 4) * 0.24, secondBoardWorld.z + 0.07],
      [1, 1, 1],
      [0, 0, (i % 2 ? -0.05 : 0.06)],
    );
    animated.notes.push({ mesh: note, base: note.position.clone(), offset: i * 0.45 });
  }

  const bird = new THREE.Group();
  bird.name = 'folded paper bird order note';
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0);
  wingShape.lineTo(0.22, 0.08);
  wingShape.lineTo(0.02, 0.18);
  wingShape.lineTo(0, 0);
  const wingGeo = new THREE.ShapeGeometry(wingShape);
  addMesh(bird, wingGeo, materials.paper, [-0.02, 0, 0], [1, 1, 1], [0, 0.3, 0.2]);
  addMesh(bird, wingGeo, materials.paper, [0.02, 0, 0], [-1, 1, 1], [0, -0.3, -0.2]);
  addMesh(bird, new THREE.BoxGeometry(0.18, 0.035, 0.035), materials.paper, [0, 0, 0], [1, 1, 1]);
  state.groups.effectsGroup.add(bird);

  const curve = new THREE.CatmullRomCurve3([
    secondBoardWorld.clone().add(new THREE.Vector3(-0.2, 0.25, 0.15)),
    secondBoardWorld.clone().lerp(basementBoardWorld, 0.33).add(new THREE.Vector3(-0.6, 1.2, 1.65)),
    secondBoardWorld.clone().lerp(basementBoardWorld, 0.68).add(new THREE.Vector3(0.8, 0.8, 1.85)),
    basementBoardWorld.clone().add(new THREE.Vector3(-0.35, 0.05, 0.22)),
  ]);
  animated.bird = { group: bird, curve, offset: 0 };
}

// Banana-phone moi tang: vo chuoi vang phat sang va chi tiet dong co.
