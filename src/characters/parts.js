// Module src/characters/parts.js: cac ham duoc tach tu main.js de de bao tri.

// Tao tay/chan mem dang capsule de nhan vat gan voi style Party Animals hon la cac khoi hop ghep lai.
function addSoftLimb(parent, material, position, radius, length, scale = [1, 1, 1], rotation = [0, 0, 0]) {
  const mesh = addMesh(
    parent,
    new THREE.CapsuleGeometry(radius, length, 8, 18),
    material,
    position,
    scale,
    rotation,
  );
  mesh.name = 'soft plush limb';
  return mesh;
}


// Them soft foot vao group/scene duoc truyen vao.
function addSoftFoot(parent, material, position, scale = [1, 0.55, 0.75], rotation = [0, 0, 0]) {
  const foot = addMesh(parent, new THREE.SphereGeometry(0.12, 18, 10), material, position, scale, rotation);
  foot.name = 'rounded plush foot';
  return foot;
}


// Them cheek vao group/scene duoc truyen vao.
function addCheek(parent, material, position, scale = [1, 0.65, 0.45]) {
  return addMesh(parent, new THREE.SphereGeometry(0.085, 14, 8), material, position, scale);
}

// Meo Manul dung canh noi, cam que khuay bang tay; que khong con quay doc lap o giua noi.


// Tao eye pair cho scene potion shop.
function createEyePair(parent, spacing, y, z, size, period, offset) {
  const left = createEye(parent, [-spacing, y, z], size);
  const right = createEye(parent, [spacing, y, z], size);
  registerBlink(left, period, offset);
  registerBlink(right, period, offset + 0.02);
  return { left, right };
}


// Tao eye cho scene potion shop.
function createEye(parent, position, size) {
  const group = new THREE.Group();
  group.position.set(position[0], position[1], position[2]);
  addMesh(group, new THREE.SphereGeometry(size, 16, 8), materials.white, [0, 0, 0], [1, 1.18, 0.42]);
  addMesh(group, new THREE.SphereGeometry(size * 0.48, 12, 8), materials.black, [0, -size * 0.02, size * 0.38], [1, 1, 0.35]);
  addMesh(group, new THREE.SphereGeometry(size * 0.16, 8, 6), basicMaterial(0xffffff), [-size * 0.16, size * 0.18, size * 0.55], [1, 1, 0.3]);
  parent.add(group);
  return group;
}


// Dang ky blink vao danh sach animation.
function registerBlink(group, period, offset) {
  animated.blinks.push({ group, period, offset, baseScaleY: group.scale.y });
}
