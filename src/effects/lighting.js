// Module src/effects/lighting.js: cac ham duoc tach tu main.js de de bao tri.

// Tao flame chandelier cho scene potion shop.
function createFlameChandelier(scale = 1, lightBoost = 1) {
  const group = new THREE.Group();
  group.name = 'small ceiling flame chandelier';
  addMesh(group, new THREE.TorusGeometry(0.34 * scale, 0.018 * scale, 8, 28), materials.copper, [0, -0.24 * scale, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
  for (const x of [-0.22, 0, 0.22]) {
    addCylinderBetween(group, [x * scale, 0, 0], [x * scale, -0.23 * scale, 0], 0.007 * scale, materials.copper);
    const flame = addMesh(
      group,
      new THREE.ConeGeometry(0.055 * scale, 0.24 * scale, 14),
      standardMaterial(0x72f7ff, { emissive: 0x35d8ff, emissiveIntensity: 1.9, transparent: true, opacity: 0.92 }),
      [x * scale, -0.47 * scale, 0],
    );
    animated.candles.push({ mesh: flame, offset: 0.4 + x * 3 });
  }
  const light = new THREE.PointLight(0x9ff4ff, 1.65 * scale * lightBoost, 4.6 * scale * Math.sqrt(lightBoost), 1.7);
  light.position.set(0, -0.42 * scale, 0);
  group.add(light);
  return group;
}


// Den lua phep: vua la prop trang tri, vua co PointLight de lam sang nhan vat va noi that.
function createMagicFlameLamp(color = 0xff9a3d, scale = 1) {
  const group = new THREE.Group();
  group.name = 'magic flame lamp';
  const flameMat = standardMaterial(color, {
    emissive: color,
    emissiveIntensity: 2.2,
    roughness: 0.35,
    transparent: true,
    opacity: 0.92,
  });
  addMesh(group, new THREE.CylinderGeometry(0.13 * scale, 0.18 * scale, 0.12 * scale, 18), materials.copper, [0, 0.06 * scale, 0]);
  addMesh(group, new THREE.TorusGeometry(0.18 * scale, 0.018 * scale, 8, 24), materials.copper, [0, 0.14 * scale, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
  const flame = addMesh(
    group,
    new THREE.ConeGeometry(0.13 * scale, 0.46 * scale, 18),
    flameMat,
    [0, 0.42 * scale, 0],
  );
  const core = addMesh(
    group,
    new THREE.ConeGeometry(0.07 * scale, 0.32 * scale, 16),
    standardMaterial(0xffffa8, { emissive: 0xfff07b, emissiveIntensity: 2.4, transparent: true, opacity: 0.85 }),
    [0, 0.4 * scale, 0.02 * scale],
  );
  const light = new THREE.PointLight(color, 1.55 * scale, 4.2 * scale, 1.65);
  light.position.set(0, 0.42 * scale, 0);
  group.add(light);
  animated.candles.push({ mesh: flame, offset: scale * 0.7 });
  animated.candles.push({ mesh: core, offset: scale * 1.3 });
  return group;
}


