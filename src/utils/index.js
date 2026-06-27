// Module src/utils/index.js: cac ham duoc tach tu main.js de de bao tri.

// Them mesh vao group/scene duoc truyen vao.
function addMesh(parent, geometry, material, position = [0, 0, 0], scale = [1, 1, 1], rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(position[0], position[1], position[2]);
  mesh.scale.set(scale[0], scale[1], scale[2]);
  mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}


// Them cylinder between vao group/scene duoc truyen vao.
function addCylinderBetween(parent, start, end, radius, material) {
  const a = new THREE.Vector3(start[0], start[1], start[2]);
  const b = new THREE.Vector3(end[0], end[1], end[2]);
  const length = a.distanceTo(b);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 8), material);
  mesh.position.copy(a).lerp(b, 0.5);
  const dir = b.clone().sub(a).normalize();
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}


// Ham standardMaterial: xu ly phan viec trong module src/utils/index.js.
function standardMaterial(color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.78,
    metalness: options.metalness ?? 0,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
    side: options.side ?? THREE.FrontSide,
  });
}


// Ham basicMaterial: xu ly phan viec trong module src/utils/index.js.
function basicMaterial(color, options = {}) {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
    depthWrite: options.depthWrite ?? true,
    side: options.side ?? THREE.FrontSide,
  });
}


// Ham toWorld: xu ly phan viec trong module src/utils/index.js.
function toWorld(floor, x, y, z) {
  const base = FLOOR_POSITIONS[floor];
  return new THREE.Vector3(base.x + x, base.y + y, base.z + z);
}

// Vong lap render: moi frame cap nhat potion, lua, nhan vat, tham bay, note va den.
