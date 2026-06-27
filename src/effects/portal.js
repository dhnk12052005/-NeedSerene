// Module src/effects/portal.js: cac ham duoc tach tu main.js de de bao tri.

// Cong dich chuyen dung sat tuong: khung co phat sang va loi nuoc xoay theo mat phang dung.
function createMagicPortal() {
  const group = new THREE.Group();
  group.name = 'vertical swirling magic portal against back wall';

  const portalMat = standardMaterial(0x5ff6ff, {
    emissive: 0x20dfff,
    emissiveIntensity: 2.6,
    roughness: 0.25,
    transparent: true,
    opacity: 0.92,
  });
  const darkRimMat = standardMaterial(0x26344a, {
    emissive: 0x061326,
    emissiveIntensity: 0.35,
    roughness: 0.84,
  });
  const waterMat = basicMaterial(0x4ceeff, {
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // Mat nuoc nam trong mat phang XY, nen khi dat sat tuong se nhin nhu xoay dung.
  const core = addMesh(
    group,
    new THREE.CircleGeometry(0.68, 48),
    waterMat,
    [0, 0.02, 0.018],
    [0.82, 1.34, 1],
  );
  core.name = 'vertical watery portal core';
  core.castShadow = false;
  core.receiveShadow = false;

  addMesh(group, new THREE.TorusGeometry(0.68, 0.045, 12, 54), darkRimMat, [0, 0, 0.03], [0.88, 1.38, 1]);
  addMesh(group, new THREE.TorusGeometry(0.58, 0.017, 8, 44), portalMat, [0, 0, 0.065], [0.82, 1.3, 1]);

  const swirls = [];
  for (let i = 0; i < 7; i += 1) {
    const color = i % 2 ? 0xb75dff : 0x80fff2;
    const ring = addMesh(
      group,
      new THREE.TorusGeometry(0.12 + i * 0.065, 0.008, 8, 40),
      basicMaterial(color, {
        transparent: true,
        opacity: 0.46,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      [0, 0.02, 0.08 + i * 0.003],
      [0.68 + i * 0.035, 1.05 - i * 0.025, 1],
      [0, 0, i * 0.42],
    );
    ring.name = 'vertical portal water swirl';
    ring.castShadow = false;
    ring.receiveShadow = false;
    swirls.push({ mesh: ring, speed: i % 2 ? -1.65 : 1.9, offset: i * 0.42 });
  }

  for (let i = 0; i < 9; i += 1) {
    const angle = (i / 9) * TAU;
    const sparkle = addMesh(
      group,
      new THREE.SphereGeometry(0.035, 10, 8),
      i % 2 ? materials.magicPurple : materials.toxicGreen,
      [Math.cos(angle) * 0.5, Math.sin(angle) * 0.9, 0.1],
      [1, 1, 0.45],
    );
    sparkle.name = 'portal rim sparkle';
    swirls.push({ mesh: sparkle, speed: i % 2 ? 1.1 : -1.25, offset: i * 0.31, sparkle: true });
  }

  addMesh(group, new THREE.BoxGeometry(1.12, 0.08, 0.14), materials.stoneLight, [0, -0.98, 0.01]);
  addMesh(group, new THREE.BoxGeometry(0.18, 0.18, 0.16), materials.stoneDark, [-0.5, -0.9, 0.02]);
  addMesh(group, new THREE.BoxGeometry(0.18, 0.18, 0.16), materials.stoneDark, [0.5, -0.9, 0.02]);

  const light = new THREE.PointLight(0x4ff7ff, 2.8, 4.7, 1.55);
  light.position.set(0, 0.05, 0.42);
  group.add(light);

  animated.portals.push({ core, swirls, light, offset: 0.6 });
  return group;
}

// Tang 2: showroom potion, cua so trang, ke chai thuoc va ech nhan vien.
