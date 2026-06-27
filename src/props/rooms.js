// Module src/props/rooms.js: cac ham duoc tach tu main.js de de bao tri.

// Tao mot phong da cat mat truoc: san, tuong sau, tuong ben va vien gach.
// Co the tat rieng vach trai/phai de view khong bi che nhu ban sketch.
function createStoneRoom(width, height, depth, label, options = {}) {
  const room = new THREE.Group();
  room.name = `${label} stone cutaway room`;
  const backZ = options.backZ ?? ROOM_BACK_Z;
  const floorCenterZ = backZ + depth / 2;

  if (options.floor !== false) {
    addMesh(room, new THREE.BoxGeometry(width, 0.18, depth), materials.stoneDark, [0, 0, floorCenterZ]).receiveShadow = true;
  }
  if (options.backWall !== false) {
    addMesh(room, new THREE.BoxGeometry(width, height, 0.18), materials.backWall, [0, height / 2, backZ]).receiveShadow = true;
  }
  if (options.leftWall !== false) {
    addMesh(room, new THREE.BoxGeometry(0.18, height, depth), materials.stoneDark, [-width / 2, height / 2, floorCenterZ]).receiveShadow = true;
  }
  if (options.rightWall !== false) {
    addMesh(room, new THREE.BoxGeometry(0.18, height, depth), materials.stoneDark, [width / 2, height / 2, floorCenterZ]).receiveShadow = true;
  }

  if (options.backWall !== false) {
    const rows = 5;
    const cols = 11;
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        const offset = y % 2 ? 0.18 : 0;
        const stone = addMesh(
          room,
          new THREE.BoxGeometry(0.42, 0.22, 0.045),
          materials.backWall,
          [-width / 2 + 0.38 + x * 0.48 + offset, 0.35 + y * 0.36, backZ + 0.11],
          [1, 1, 1],
        );
        stone.castShadow = false;
      }
    }
  }

  if (options.floor !== false) {
    for (let i = 0; i < 7; i += 1) {
      const tile = addMesh(
        room,
        new THREE.BoxGeometry(0.045, 0.018, depth * 0.88),
        materials.stone,
        [-width / 2 + 0.65 + i * 0.72, 0.105, floorCenterZ + 0.06],
      );
      tile.castShadow = false;
    }
  }

  return room;
}

// Tao noi thuoc. Neu hasPotion=true thi them mat nuoc va cac vong sang xoay ngang.
