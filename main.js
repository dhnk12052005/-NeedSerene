import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Moc toa do chinh: tang ham nam duoi mat dat, tang 1 dat len mat dat,
// tang 2 dat ngay tren tang 1 de cac mep san cham nhau theo ca ngang/doc.
const FLOOR_POSITIONS = {
  basement: { x: -5.4, y: -2.4, z: 0 },
  ground: { x: 0.03, y: 0, z: -0.35 },
  second: { x: 5.48, y: 2.45, z: 0 },
};

const ROOM_DEPTH = 6.45;
const ROOM_BACK_Z = -2.17;
const ROOM_CENTER_Z = ROOM_BACK_Z + ROOM_DEPTH / 2;

const VIEW_TARGET = { x: 0.45, y: 1.25, z: 0 };

const COLOR_RECIPES = [
  { name: 'red + blue = purple', colorA: 0xff3333, colorB: 0x3366ff, result: 0x9b4dff },
  { name: 'yellow + blue = green', colorA: 0xffdd33, colorB: 0x3366ff, result: 0x33dd66 },
  { name: 'red + yellow = orange', colorA: 0xff3333, colorB: 0xffdd33, result: 0xff8833 },
  { name: 'too many colors = muddy danger', colorA: 0x33dd66, colorB: 0x9b4dff, result: 0x554433 },
];

const TAU = Math.PI * 2;

// =========================
// Cau hinh scene va runtime
// =========================
// state giu cac object Three.js chinh de resize, render va orbit camera.
const state = {
  renderer: null,
  scene: null,
  camera: null,
  controls: null,
  clock: new THREE.Clock(),
  groups: {},
  userAdjustedCamera: false,
};

// animated gom cac mesh/group can update moi frame trong animate().
const animated = {
  potion: {},
  lights: {},
  fire: [],
  smoke: [],
  bubbles: [],
  sparkles: [],
  blinks: [],
  bananas: [],
  candles: [],
  runes: [],
  carpets: [],
  notes: [],
  portals: [],
  bird: null,
  cat: {},
  dog: {},
  duck: {},
  frog: {},
};

const materials = {};

init();

// Khoi tao renderer, camera, OrbitControls, tao group lon va goi cac ham dung scene.
function init() {
  createMaterials();

  const root = document.querySelector('#scene-root');
  state.scene = new THREE.Scene();
  state.scene.background = new THREE.Color(0x080b14);
  state.scene.fog = new THREE.Fog(0x080b14, 14, 36);

  state.camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 80);
  state.camera.position.set(10.2, 5.8, 13.5);
  state.camera.lookAt(VIEW_TARGET.x, VIEW_TARGET.y, VIEW_TARGET.z);

  state.renderer = new THREE.WebGLRenderer({ antialias: true });
  state.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  state.renderer.setSize(window.innerWidth, window.innerHeight);
  state.renderer.outputColorSpace = THREE.SRGBColorSpace;
  state.renderer.shadowMap.enabled = true;
  state.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  root.appendChild(state.renderer.domElement);

  state.controls = new OrbitControls(state.camera, state.renderer.domElement);
  state.controls.target.set(VIEW_TARGET.x, VIEW_TARGET.y, VIEW_TARGET.z);
  state.controls.minDistance = 10;
  state.controls.maxDistance = 22;
  state.controls.minPolarAngle = Math.PI / 5;
  state.controls.maxPolarAngle = Math.PI / 2.15;
  state.controls.minAzimuthAngle = -Math.PI / 3;
  state.controls.maxAzimuthAngle = Math.PI / 3;
  state.controls.enableDamping = true;
  state.controls.dampingFactor = 0.06;
  state.controls.addEventListener('start', () => {
    state.userAdjustedCamera = true;
  });
  applyResponsiveCamera(true);

  state.groups.basementGroup = new THREE.Group();
  state.groups.groundFloorGroup = new THREE.Group();
  state.groups.underSecondFloorGroup = new THREE.Group();
  state.groups.secondFloorGroup = new THREE.Group();
  state.groups.charactersGroup = new THREE.Group();
  state.groups.effectsGroup = new THREE.Group();
  state.groups.uiMagicGroup = new THREE.Group();

  Object.values(state.groups).forEach((group) => state.scene.add(group));

  createLights();
  createEnvironment();
  createDecoratedWitchWall();
  createBasement();
  createGroundFloor();
  createUnderSecondFloor();
  createSecondFloor();
  createCharacters();
  createFlyingCarpets();
  createOrderNotes();

  window.addEventListener('resize', handleResize);
  animate();
}

// Tao material dung chung: da, go, dong co, potion glow, long/da cua tung nhan vat.
function createMaterials() {
  materials.stone = standardMaterial(0x46586c, { roughness: 0.92 });
  materials.stoneDark = standardMaterial(0x2c3747, { roughness: 0.96 });
  materials.stoneLight = standardMaterial(0x60748a, { roughness: 0.88 });
  materials.backWall = standardMaterial(0x172235, { roughness: 0.98 });
  materials.wood = standardMaterial(0x5a3322, { roughness: 0.9 });
  materials.woodDark = standardMaterial(0x2d1b15, { roughness: 0.95 });
  materials.copper = standardMaterial(0xb87333, { roughness: 0.45, metalness: 0.65 });
  materials.velvetPurple = standardMaterial(0x5d2a86, { roughness: 0.8 });
  materials.deepPurple = standardMaterial(0x241333, { roughness: 0.85 });
  materials.toxicGreen = standardMaterial(0x60ff4f, {
    emissive: 0x2cff33,
    emissiveIntensity: 1.8,
    roughness: 0.35,
  });
  materials.magicPurple = standardMaterial(0x9b4dff, {
    emissive: 0x7b2cff,
    emissiveIntensity: 1.25,
    roughness: 0.42,
  });
  materials.moonBlue = standardMaterial(0x7aa8ff, {
    emissive: 0x2f6dff,
    emissiveIntensity: 0.55,
    roughness: 0.55,
  });
  materials.fireOrange = standardMaterial(0xff7b25, {
    emissive: 0xff4a00,
    emissiveIntensity: 1.8,
    roughness: 0.45,
  });
  materials.black = standardMaterial(0x11121b, { roughness: 0.7 });
  materials.softBlack = standardMaterial(0x25242a, { roughness: 0.8 });
  materials.white = standardMaterial(0xf8f1df, { roughness: 0.75 });
  materials.paper = standardMaterial(0xf7dfaa, { roughness: 0.95 });
  materials.warningPaper = standardMaterial(0xffd46f, {
    emissive: 0x5d3200,
    emissiveIntensity: 0.08,
    roughness: 0.88,
  });
  materials.glass = standardMaterial(0x8edcff, {
    roughness: 0.08,
    metalness: 0.02,
    transparent: true,
    opacity: 0.34,
  });
  materials.clearGlass = standardMaterial(0xc7f4ff, {
    roughness: 0.04,
    metalness: 0.02,
    transparent: true,
    opacity: 0.24,
  });
  materials.leaf = standardMaterial(0x2b8242, { roughness: 0.9 });
  materials.leafLight = standardMaterial(0x73bf5b, { roughness: 0.8 });
  materials.catFur = standardMaterial(0x817766, { roughness: 0.95 });
  materials.catFace = standardMaterial(0xb4a996, { roughness: 0.9 });
  materials.dogBlack = standardMaterial(0x1f1d20, { roughness: 0.88 });
  materials.dogBrown = standardMaterial(0x8a4b27, { roughness: 0.86 });
  materials.dogWhite = standardMaterial(0xf0ead9, { roughness: 0.82 });
  materials.duckFeather = standardMaterial(0xffef9a, { roughness: 0.78 });
  materials.duckBeak = standardMaterial(0xf49a32, { roughness: 0.7 });
  materials.frogGreen = standardMaterial(0x73b84b, { roughness: 0.82 });
  materials.frogBelly = standardMaterial(0xc6dd89, { roughness: 0.78 });
  materials.shirt = standardMaterial(0xeef5f4, { roughness: 0.75 });
  materials.trousers = standardMaterial(0x24304a, { roughness: 0.82 });
  materials.redGlass = standardMaterial(0xd82222, {
    emissive: 0x650000,
    emissiveIntensity: 0.55,
    roughness: 0.25,
    transparent: true,
    opacity: 0.82,
  });
  materials.glowYellow = standardMaterial(0xffdd4f, {
    emissive: 0xffcc22,
    emissiveIntensity: 1.2,
    roughness: 0.45,
  });
  materials.smoke = basicMaterial(0xc8bdd7, {
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
}

// Tao cac nguon sang that it nhung co trong tam: trang, noi thuoc, lua, nen va showroom.
function createLights() {
  const ambient = new THREE.AmbientLight(0x30384e, 0.95);
  state.scene.add(ambient);

  const moon = new THREE.DirectionalLight(0x9bbcff, 2.15);
  moon.position.set(6, 10, -8);
  moon.castShadow = true;
  moon.shadow.mapSize.set(1024, 1024);
  state.scene.add(moon);

  // Anh trang phu roi tu phia sau showroom vao cua so tang 2, tao cam giac le loi trong phong.
  const moonWindowLight = new THREE.SpotLight(0xaecfff, 1.35, 8, Math.PI / 7, 0.75, 1.6);
  moonWindowLight.position.copy(toWorld('second', 0.6, 3.2, -5.4));
  moonWindowLight.target.position.copy(toWorld('second', 0.05, 0.8, -0.25));
  state.scene.add(moonWindowLight);
  state.scene.add(moonWindowLight.target);

  animated.lights.potion = new THREE.PointLight(0x33dd66, 3.2, 5.9, 1.7);
  animated.lights.potion.position.copy(toWorld('basement', -0.35, 0.95, 0.35));
  state.scene.add(animated.lights.potion);

  animated.lights.fire = new THREE.PointLight(0xff7b25, 3.0, 4.8, 1.9);
  animated.lights.fire.position.copy(toWorld('basement', -0.35, 0.4, 0.45));
  state.scene.add(animated.lights.fire);

  animated.lights.counter = new THREE.PointLight(0xffd785, 2.25, 5.2, 1.8);
  animated.lights.counter.position.copy(toWorld('ground', -0.75, 1.25, -0.58));
  state.scene.add(animated.lights.counter);

  animated.lights.showroom = new THREE.PointLight(0x82b7ff, 2.25, 5.6, 1.7);
  animated.lights.showroom.position.copy(toWorld('second', 0.1, 1.4, -0.95));
  state.scene.add(animated.lights.showroom);
}

// Dung nen rung toi va mat dat lon de scene co cam giac shop nam trong rung ban dem.
function createEnvironment() {
  const env = new THREE.Group();
  env.name = 'dark forest backdrop';
  state.scene.add(env);

  // Mat dat co khoet mot o lon o khu vuc tang ham, de tang ham nam ben duoi nhung van thay duoc nhu mo hinh cat lop.
  const groundShape = new THREE.Shape();
  groundShape.absellipse(0, -0.5, 15, 6.75, 0, TAU, false, 0);
  const basementCutout = new THREE.Path();
  basementCutout.moveTo(-8.4, -2.65);
  basementCutout.lineTo(8.65, -2.65);
  basementCutout.lineTo(8.65, 2.55);
  basementCutout.lineTo(-8.4, 2.55);
  basementCutout.lineTo(-8.4, -2.65);
  groundShape.holes.push(basementCutout);

  const ground = addMesh(
    env,
    new THREE.ShapeGeometry(groundShape, 64),
    standardMaterial(0x0c1012, { roughness: 1 }),
    [0, -0.08, 0],
    [1, 1, 1],
    [Math.PI / 2, 0, 0],
  );
  ground.receiveShadow = true;

  for (let i = 0; i < 34; i += 1) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (5.2 + (i % 8) * 0.95);
    const z = -4.0 - (i % 5) * 0.45;
    const h = 2.8 + ((i * 13) % 9) * 0.18;
    const trunk = addMesh(
      env,
      new THREE.CylinderGeometry(0.08, 0.13, h, 8),
      materials.woodDark,
      [x, h / 2 - 0.05, z],
      [1, 1, 1],
      [0.05 * side, 0, 0.08 * side],
    );
    trunk.castShadow = false;
    addMesh(
      env,
      new THREE.ConeGeometry(0.75, 1.85, 8),
      standardMaterial(0x101f20, { roughness: 1 }),
      [x, h + 0.25, z],
      [1, 1, 1],
      [0.05 * side, 0, 0.04 * side],
    );
  }

  const moon = addMesh(
    env,
    new THREE.SphereGeometry(0.38, 32, 16),
    standardMaterial(0xcbdcff, {
      emissive: 0x7fb5ff,
      emissiveIntensity: 1.4,
      roughness: 0.35,
    }),
    [5.75, 7.15, -5.7],
    [1, 1, 0.08],
  );
  moon.name = 'far high moon outside second-floor window';
}

// Buc tuong trang tri phia sau gom cac vien da, ke do phu thuy, choi, mu, lo thuoc va rune phat sang.
// No nam sau cac phong nen khong che noi that, nhung van lap kin khoang trong theo phac thao.
function createDecoratedWitchWall() {
  const wall = new THREE.Group();
  wall.name = 'decorated witch wall behind the shop floors';
  state.scene.add(wall);

  // Dat tuong sau sat mep sau cua nha de nhin nghieng khong bi ho thanh hai lop.
  const wallZ = -2.24;
  const decorZ = wallZ + 0.17;
  const wallBottom = FLOOR_POSITIONS.basement.y;
  const wallTop = FLOOR_POSITIONS.second.y + 2.28;
  const wallHeight = wallTop - wallBottom;
  const wallCenterY = wallBottom + wallHeight / 2;
  const wallLeftX = -8.08;
  const wallRightX = FLOOR_POSITIONS.second.x + 2.68;
  const wallCenterX = (wallLeftX + wallRightX) / 2;
  const wallWidth = wallRightX - wallLeftX;
  const lowerOpeningLeft = FLOOR_POSITIONS.basement.x + 2.65;
  const lowerOpeningTop = FLOOR_POSITIONS.ground.y + 0.1;
  const wallMat = standardMaterial(0x172235, { roughness: 0.98 });

  const addWallPanel = (left, right, bottom, top) => {
    const panelWidth = right - left;
    const panelHeight = top - bottom;
    addMesh(
      wall,
      new THREE.BoxGeometry(panelWidth, panelHeight, 0.14),
      wallMat,
      [(left + right) / 2, bottom + panelHeight / 2, wallZ],
    ).receiveShadow = true;
  };

  // Phan thap ben phai duoc de rong theo yeu cau, chi giu tuong khu ham trai va mang tuong cao phia tren.
  addWallPanel(wallLeftX, lowerOpeningLeft, wallBottom, lowerOpeningTop);
  addWallPanel(wallLeftX, wallRightX, lowerOpeningTop, wallTop);
  addMesh(wall, new THREE.BoxGeometry(0.2, wallHeight + 0.18, 0.28), wallMat, [wallCenterX - wallWidth / 2, wallCenterY, wallZ + 0.04]);
  addMesh(wall, new THREE.BoxGeometry(wallWidth + 0.16, 0.18, 0.28), wallMat, [wallCenterX, wallBottom + wallHeight, wallZ + 0.04]);
  addContinuousLeftSideWall(wall, wallBottom, wallTop, wallLeftX);
  addContinuousRightSideWall(wall, wallBottom, wallTop);
  addLeftWallWitchDecor(wall, wallBottom, wallTop, wallLeftX);

  // Do trang tri tung nam tren mang tuong ben duoc dua ve tuong sau de mat cat phong thoang hon.
  addRelocatedSideDecorToBackWall(wall, decorZ);

  // Cac vien da cung mau voi tuong, trai dai tu trai sang phai de doc thanh 1 buc tuong lien mach.
  for (let row = 0; row < 12; row += 1) {
    for (let col = 0; col < 22; col += 1) {
      const x = wallCenterX - wallWidth / 2 + 0.55 + col * 0.82 + (row % 2) * 0.24;
      const y = wallBottom + 0.36 + row * 0.55;
      const inLowerHallOpening = x > lowerOpeningLeft - 0.1 && y < lowerOpeningTop + 0.18;
      if (x > wallCenterX + wallWidth / 2 - 0.4 || y > wallBottom + wallHeight - 0.35) continue;
      if (inLowerHallOpening) continue;
      addMesh(
        wall,
        new THREE.BoxGeometry(0.58, 0.18, 0.035),
        wallMat,
        [x, y, wallZ + 0.08],
      ).castShadow = false;
    }
  }

  // Cac ke go nho gan vao tuong, chua lo doc, sach va mu phu thuy.
  const shelves = [
    { x: -6.2, y: 0.65, width: 1.35, colors: [0x67ff7a, 0xa75dff, 0xffce46] },
    { x: -5.35, y: 2.65, width: 1.55, colors: [0x55c7ff, 0xff5d79, 0xff8833] },
    { x: -2.9, y: 4.25, width: 1.7, colors: [0xbaff73, 0x77cfff, 0xc66bff] },
    { x: 1.25, y: 4.55, width: 1.9, colors: [0x92ff64, 0x9b4dff, 0xffdd4f] },
    { x: 4.35, y: 3.95, width: 1.65, colors: [0x55c7ff, 0xb35dff, 0xffdd44] },
    { x: 6.55, y: 2.95, width: 1.75, colors: [0xff8833, 0x67ff7a, 0xff5d79] },
  ];

  shelves.forEach((config, shelfIndex) => {
    const shelf = createShelf(config.width, 0.55, 2);
    shelf.position.set(config.x, config.y, decorZ);
    shelf.scale.set(0.95, 0.95, 0.72);
    wall.add(shelf);

    config.colors.forEach((color, i) => {
      const bottle = createPotionBottle(color, i % 2 ? 'triangle' : 'round', 0.42);
      bottle.position.set(config.x - config.width * 0.35 + i * (config.width * 0.34), config.y + 0.06, decorZ + 0.14);
      bottle.rotation.y = -0.25 + i * 0.2;
      wall.add(bottle);
    });

    if (shelfIndex % 2 === 0) {
      const hat = createTinyHat(0.34);
      hat.position.set(config.x + config.width * 0.34, config.y + 0.14, decorZ + 0.15);
      hat.rotation.y = 0.25;
      wall.add(hat);
    } else {
      const book = createBook(0.34, 0.09, 0.3, 0x5d2a86);
      book.position.set(config.x + config.width * 0.28, config.y - 0.14, decorZ + 0.13);
      book.rotation.z = -0.25;
      wall.add(book);
    }
  });

  addWallHangingCarpet(wall, -1.25, 3.15, decorZ, 1.05);
  addWallHangingCarpet(wall, 3.1, 2.35, decorZ, 0.78);
  addWallHangingCarpet(wall, 6.15, 4.1, decorZ, 0.82);
  for (let i = 0; i < 3; i += 1) {
    const hat = createTinyHat(0.32 + i * 0.04);
    hat.position.set(-0.25 + i * 0.45, 2.35 + (i % 2) * 0.28, decorZ + 0.15);
    hat.rotation.set(0.05, 0.2 - i * 0.16, -0.18 + i * 0.12);
    wall.add(hat);
  }

  // Hang choi va dua phep de lam ro chu de phu thuy tren mang tuong lon.
  addWallBroom(wall, -7.0, 3.3, decorZ, -0.62);
  addWallBroom(wall, -4.15, 1.35, decorZ, 0.52);
  for (let i = 0; i < 6; i += 1) {
    const wand = addMesh(
      wall,
      new THREE.CylinderGeometry(0.012, 0.018, 0.78, 8),
      i % 2 ? materials.wood : materials.woodDark,
      [-3.7 + i * 0.18, 3.18, decorZ + 0.12],
      [1, 1, 1],
      [0, 0, 0.75 + i * 0.08],
    );
    wand.name = 'wall mounted magic wand';
  }

  // Day pha trang va cac bua chu nho tao diem sang tren phan tuong cao.
  for (let i = 0; i < 7; i += 1) {
    const x = -6.25 + i * 0.35;
    const moon = addMesh(
      wall,
      new THREE.SphereGeometry(0.12, 16, 8),
      i % 3 === 1 ? materials.paper : materials.moonBlue,
      [x, 4.65, decorZ + 0.12],
      [1, 1, 0.08],
    );
    moon.name = 'moon phase wall charm';
    if (i % 3 !== 1) {
      addMesh(
        wall,
        new THREE.SphereGeometry(0.105, 16, 8),
        wallMat,
        [x + (i % 2 ? 0.045 : -0.045), 4.65, decorZ + 0.145],
        [1, 1, 0.08],
      ).name = 'moon phase shadow mask';
    }
  }

  for (let i = 0; i < 5; i += 1) {
    const x = 2.2 + i * 0.32;
    addCylinderBetween(wall, [x, 4.2, decorZ + 0.1], [x, 3.78, decorZ + 0.1], 0.005, materials.copper);
    const rune = addMesh(
      wall,
      new THREE.TorusGeometry(0.075, 0.008, 8, 18),
      materials.glowYellow,
      [x, 3.72, decorZ + 0.12],
      [1, 1, 1],
      [Math.PI / 2, 0, i * 0.35],
    );
    rune.name = 'hanging glowing wall rune';
    animated.runes.push({ mesh: rune, offset: i * 0.2 });
  }
}

function addWallBroom(parent, x, y, z, angle) {
  const broom = new THREE.Group();
  broom.name = 'broom mounted on witch wall';
  broom.position.set(x, y, z + 0.13);
  broom.rotation.z = angle;
  addMesh(broom, new THREE.CylinderGeometry(0.025, 0.032, 1.38, 8), materials.wood, [0, 0, 0]);
  addMesh(
    broom,
    new THREE.ConeGeometry(0.17, 0.42, 12),
    standardMaterial(0x9a6a35, { roughness: 0.95 }),
    [0, -0.86, 0],
    [1, 1, 1],
    [Math.PI, 0, 0],
  );
  parent.add(broom);
}

function addWallHangingCarpet(parent, x, y, z, scale) {
  const carpet = new THREE.Group();
  carpet.name = 'witch carpet hanging on wall';
  carpet.position.set(x, y, z + 0.13);
  carpet.rotation.z = -0.04;
  addMesh(carpet, new THREE.BoxGeometry(0.92 * scale, 0.58 * scale, 0.035), materials.velvetPurple, [0, 0, 0]);
  addMesh(carpet, new THREE.BoxGeometry(0.68 * scale, 0.36 * scale, 0.04), standardMaterial(0x2b713d, { roughness: 0.75 }), [0, 0, 0.02]);
  addMesh(carpet, new THREE.BoxGeometry(0.78 * scale, 0.035 * scale, 0.05), materials.glowYellow, [0, 0.22 * scale, 0.04]);
  addMesh(carpet, new THREE.BoxGeometry(0.78 * scale, 0.035 * scale, 0.05), materials.glowYellow, [0, -0.22 * scale, 0.04]);
  for (let i = 0; i < 5; i += 1) {
    addMesh(
      carpet,
      new THREE.CylinderGeometry(0.005 * scale, 0.005 * scale, 0.14 * scale, 6),
      materials.glowYellow,
      [-0.34 * scale + i * 0.17 * scale, -0.36 * scale, 0.05],
      [1, 1, 1],
      [Math.PI / 2, 0, 0],
    );
  }
  parent.add(carpet);
}

function addContinuousRightSideWall(parent, bottomY, topY) {
  const height = topY - bottomY;
  const rightWallX = FLOOR_POSITIONS.second.x + 5.45 / 2;
  const wall = addMesh(
    parent,
    new THREE.BoxGeometry(0.18, height, ROOM_DEPTH),
    materials.stoneDark,
    [rightWallX, bottomY + height / 2, ROOM_CENTER_Z],
  );
  wall.name = 'single continuous right side wall';
  wall.receiveShadow = true;
}

function addContinuousLeftSideWall(parent, bottomY, topY, leftWallX) {
  const height = topY - bottomY;
  const wall = addMesh(
    parent,
    new THREE.BoxGeometry(0.18, height, ROOM_DEPTH),
    materials.stoneDark,
    [leftWallX, bottomY + height / 2, ROOM_CENTER_Z],
  );
  wall.name = 'single continuous left side wall';
  wall.receiveShadow = true;
}

function addLeftWallWitchDecor(parent, bottomY, topY, leftWallX) {
  const faceX = leftWallX + 0.13;
  const frontZ = ROOM_BACK_Z + ROOM_DEPTH - 0.72;
  const midZ = ROOM_CENTER_Z + 0.25;
  const backZ = ROOM_BACK_Z + 0.85;

  const addSideShelf = (y, z, width, colors) => {
    addMesh(parent, new THREE.BoxGeometry(0.16, 0.075, width), materials.wood, [faceX + 0.07, y, z]);
    addMesh(parent, new THREE.BoxGeometry(0.055, 0.42, width + 0.08), materials.woodDark, [faceX + 0.03, y + 0.18, z]);
    colors.forEach((color, i) => {
      const bottle = createPotionBottle(color, i % 2 ? 'triangle' : 'round', 0.34);
      bottle.position.set(faceX + 0.18, y + 0.12, z - width * 0.34 + i * (width * 0.34));
      bottle.rotation.y = Math.PI / 2 + i * 0.16;
      parent.add(bottle);
    });
  };

  // Tam tham dung de pha bot mang tuong trong, dat cao hon meo de khong che nhan vat.
  addMesh(parent, new THREE.BoxGeometry(0.035, 1.35, 0.98), materials.velvetPurple, [faceX + 0.035, bottomY + 2.25, frontZ]);
  addMesh(parent, new THREE.BoxGeometry(0.04, 1.02, 0.68), standardMaterial(0x2b713d, { roughness: 0.75 }), [faceX + 0.06, bottomY + 2.25, frontZ]);
  addMesh(parent, new THREE.BoxGeometry(0.05, 0.045, 0.78), materials.glowYellow, [faceX + 0.085, bottomY + 2.83, frontZ]);
  addMesh(parent, new THREE.BoxGeometry(0.05, 0.045, 0.78), materials.glowYellow, [faceX + 0.085, bottomY + 1.67, frontZ]);

  addSideShelf(bottomY + 4.2, frontZ - 0.15, 1.18, [0x67ff7a, 0xb35dff, 0xffdd44]);
  addSideShelf(bottomY + 3.15, midZ, 1.35, [0x55c7ff, 0xff5d79, 0xff8833]);
  addSideShelf(bottomY + 1.15, backZ + 0.15, 1.08, [0x8eff72, 0xa86bff]);

  for (let i = 0; i < 7; i += 1) {
    const z = backZ + i * 0.32;
    const moon = addMesh(
      parent,
      new THREE.SphereGeometry(0.105, 16, 8),
      i % 3 === 1 ? materials.paper : materials.moonBlue,
      [faceX + 0.075, topY - 0.64, z],
      [0.1, 1, 1],
    );
    moon.name = 'left wall moon phase charm';
  }

  const hat = createTinyHat(0.42);
  hat.position.set(faceX + 0.18, bottomY + 3.48, frontZ + 0.48);
  hat.rotation.set(-0.18, Math.PI / 2, -0.2);
  parent.add(hat);

  const broom = new THREE.Group();
  broom.name = 'left wall mounted broom';
  broom.position.set(faceX + 0.1, bottomY + 2.7, backZ + 1.25);
  broom.rotation.set(0.15, Math.PI / 2, -0.72);
  addMesh(broom, new THREE.CylinderGeometry(0.024, 0.032, 1.28, 8), materials.wood, [0, 0, 0]);
  addMesh(broom, new THREE.ConeGeometry(0.15, 0.38, 12), standardMaterial(0x9a6a35, { roughness: 0.95 }), [0, -0.78, 0], [1, 1, 1], [Math.PI, 0, 0]);
  parent.add(broom);

  for (let i = 0; i < 5; i += 1) {
    const z = midZ - 0.7 + i * 0.28;
    addCylinderBetween(parent, [faceX + 0.08, bottomY + 4.0, z], [faceX + 0.08, bottomY + 3.62, z], 0.005, materials.copper);
    const rune = addMesh(
      parent,
      new THREE.TorusGeometry(0.07, 0.007, 8, 18),
      i % 2 ? materials.magicPurple : materials.glowYellow,
      [faceX + 0.1, bottomY + 3.56, z],
      [1, 1, 1],
      [0, Math.PI / 2, i * 0.4],
    );
    rune.name = 'left wall dangling rune';
    animated.runes.push({ mesh: rune, offset: 0.7 + i * 0.18 });
  }
}

function addRelocatedSideDecorToBackWall(parent, z) {
  const miniShelves = [
    { x: -7.25, y: 3.55, width: 1.05, colors: [0x8eff72, 0xa86bff, 0xffcf4a] },
    { x: -7.0, y: 2.25, width: 0.95, colors: [0x67d6ff, 0xff6b9e] },
    { x: -7.28, y: 1.0, width: 1.12, colors: [0x62ff84, 0xff8848, 0xb965ff] },
  ];

  miniShelves.forEach((config, shelfIndex) => {
    const shelf = createShelf(config.width, 0.42, 2);
    shelf.position.set(config.x, config.y, z + 0.12);
    shelf.scale.set(0.78, 0.78, 0.62);
    parent.add(shelf);

    config.colors.forEach((color, i) => {
      const bottle = createPotionBottle(color, i % 2 ? 'triangle' : 'round', 0.32);
      bottle.position.set(config.x - config.width * 0.28 + i * 0.28, config.y + 0.03, z + 0.24);
      bottle.rotation.y = -0.12 + i * 0.18;
      parent.add(bottle);
    });

    const prop = shelfIndex === 1 ? createTinyHat(0.28) : createBook(0.24, 0.08, 0.26, shelfIndex ? 0x7a3b23 : 0x5d2a86);
    prop.position.set(config.x + config.width * 0.28, config.y + 0.08, z + 0.24);
    prop.rotation.set(0.05, 0.16, shelfIndex === 1 ? -0.18 : 0.22);
    parent.add(prop);
  });

  addWallHangingCarpet(parent, -7.42, 4.22, z, 0.72);
  addWallBroom(parent, -7.55, 2.85, z, -0.5);

  for (let i = 0; i < 5; i += 1) {
    const moon = addMesh(
      parent,
      new THREE.SphereGeometry(0.075, 14, 8),
      i % 2 ? materials.paper : materials.moonBlue,
      [-7.72 + i * 0.18, 4.65, z + 0.12],
      [1, 1, 0.08],
    );
    moon.name = 'relocated side wall moon charm';
  }

  for (let i = 0; i < 4; i += 1) {
    const rune = addMesh(
      parent,
      new THREE.TorusGeometry(0.06, 0.007, 8, 16),
      i % 2 ? materials.magicPurple : materials.glowYellow,
      [-7.55 + (i % 2) * 0.26, 0.45 + i * 0.34, z + 0.13],
      [1, 1, 1],
      [Math.PI / 2, 0, i * 0.4],
    );
    rune.name = 'relocated glowing wall rune';
    animated.runes.push({ mesh: rune, offset: 0.35 + i * 0.18 });
  }
}

function addSideWallWitchDecor(parent, wallX) {
  const sideX = wallX + 0.03;
  const plaqueMat = standardMaterial(0x20142d, { roughness: 0.86 });
  const greenClothMat = standardMaterial(0x265d3a, { roughness: 0.78 });

  // Cac ke nay xoay theo truc z de bam vao mat tuong ben trai.
  const shelves = [
    { y: 3.55, z: -1.7, length: 1.18, colors: [0x8eff72, 0xa86bff, 0xffcf4a] },
    { y: 2.35, z: -0.35, length: 1.0, colors: [0x67d6ff, 0xff6b9e] },
    { y: 1.08, z: -1.95, length: 1.28, colors: [0x62ff84, 0xff8848, 0xb965ff] },
  ];

  shelves.forEach((config, shelfIndex) => {
    addMesh(parent, new THREE.BoxGeometry(0.1, 0.09, config.length), materials.wood, [sideX, config.y, config.z]);
    addMesh(parent, new THREE.BoxGeometry(0.12, 0.2, 0.08), materials.woodDark, [sideX + 0.02, config.y - 0.14, config.z - config.length * 0.42]);
    addMesh(parent, new THREE.BoxGeometry(0.12, 0.2, 0.08), materials.woodDark, [sideX + 0.02, config.y - 0.14, config.z + config.length * 0.42]);

    config.colors.forEach((color, i) => {
      const bottle = createPotionBottle(color, i % 2 ? 'triangle' : 'round', 0.34);
      bottle.position.set(sideX + 0.08, config.y + 0.05, config.z - config.length * 0.28 + i * 0.28);
      bottle.rotation.y = Math.PI / 2;
      parent.add(bottle);
    });

    const smallProp = shelfIndex === 1 ? createTinyHat(0.3) : createBook(0.22, 0.08, 0.28, shelfIndex === 0 ? 0x5d2a86 : 0x7a3b23);
    smallProp.position.set(sideX + 0.08, config.y + 0.07, config.z + config.length * 0.32);
    smallProp.rotation.set(0.08, Math.PI / 2, shelfIndex === 1 ? -0.18 : 0.28);
    parent.add(smallProp);
  });

  // Tam tham va bua chu gan vao tuong tao cam giac cua hang co do suu tam.
  const wallCarpet = new THREE.Group();
  wallCarpet.name = 'side wall hanging carpet';
  wallCarpet.position.set(sideX + 0.04, 3.05, 0.75);
  addMesh(wallCarpet, new THREE.BoxGeometry(0.035, 1.16, 0.78), materials.velvetPurple, [0, 0, 0]);
  addMesh(wallCarpet, new THREE.BoxGeometry(0.045, 0.84, 0.5), greenClothMat, [0.02, 0, 0]);
  addMesh(wallCarpet, new THREE.BoxGeometry(0.05, 0.05, 0.68), materials.glowYellow, [0.03, 0.43, 0]);
  addMesh(wallCarpet, new THREE.BoxGeometry(0.05, 0.05, 0.68), materials.glowYellow, [0.03, -0.43, 0]);
  for (let i = 0; i < 5; i += 1) {
    addMesh(
      wallCarpet,
      new THREE.CylinderGeometry(0.006, 0.006, 0.16, 6),
      materials.glowYellow,
      [0.04, -0.64, -0.28 + i * 0.14],
      [1, 1, 1],
      [0, 0, 0],
    );
  }
  parent.add(wallCarpet);

  const moonPlaque = new THREE.Group();
  moonPlaque.name = 'side wall moon phase plaque';
  moonPlaque.position.set(sideX + 0.05, 4.25, -0.4);
  addMesh(moonPlaque, new THREE.BoxGeometry(0.04, 0.32, 1.16), plaqueMat, [0, 0, 0]);
  for (let i = 0; i < 5; i += 1) {
    const moon = addMesh(
      moonPlaque,
      new THREE.SphereGeometry(0.075, 16, 8),
      i % 2 ? materials.paper : materials.moonBlue,
      [0.04, 0, -0.43 + i * 0.22],
      [0.12, 1, 1],
      [0, 0, 0],
    );
    moon.name = 'side wall moon charm';
  }
  parent.add(moonPlaque);

  const broomStart = [sideX + 0.07, 3.86, 1.72];
  const broomEnd = [sideX + 0.07, 2.58, 1.08];
  addCylinderBetween(parent, broomStart, broomEnd, 0.018, materials.wood);
  addMesh(
    parent,
    new THREE.ConeGeometry(0.15, 0.38, 12),
    standardMaterial(0x9a6a35, { roughness: 0.95 }),
    [sideX + 0.07, 2.45, 1.0],
    [1, 1, 1],
    [Math.PI, 0, -0.42],
  );

  const wandRackY = 1.9;
  addMesh(parent, new THREE.BoxGeometry(0.06, 0.08, 0.92), materials.woodDark, [sideX + 0.04, wandRackY, 1.38]);
  for (let i = 0; i < 5; i += 1) {
    addCylinderBetween(
      parent,
      [sideX + 0.08, wandRackY + 0.28, 1.02 + i * 0.16],
      [sideX + 0.08, wandRackY - 0.22, 1.2 + i * 0.16],
      0.009,
      i % 2 ? materials.wood : materials.woodDark,
    );
  }

  const frame = new THREE.Group();
  frame.name = 'side wall spell chart';
  frame.position.set(sideX + 0.06, 2.32, 1.92);
  addMesh(frame, new THREE.BoxGeometry(0.035, 0.62, 0.52), materials.woodDark, [0, 0, 0]);
  addMesh(frame, new THREE.BoxGeometry(0.045, 0.44, 0.36), materials.paper, [0.02, 0, 0]);
  for (let i = 0; i < 3; i += 1) {
    addMesh(frame, new THREE.BoxGeometry(0.052, 0.025, 0.26), materials.copper, [0.055, -0.12 + i * 0.12, 0]);
  }
  parent.add(frame);

  for (let i = 0; i < 4; i += 1) {
    const rune = addMesh(
      parent,
      new THREE.TorusGeometry(0.07, 0.008, 8, 18),
      i % 2 ? materials.magicPurple : materials.glowYellow,
      [sideX + 0.075, 0.5 + i * 0.36, 0.95 + (i % 2) * 0.28],
      [1, 1, 1],
      [0, Math.PI / 2, i * 0.45],
    );
    rune.name = 'glowing side wall rune';
    animated.runes.push({ mesh: rune, offset: 0.45 + i * 0.2 });
  }
}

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
function createCharacters() {
  createManulCat();
  createBerneseDog();
  createDuck();
  createPacmanFrog();
}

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
function createCauldron(hasPotion, scale = 1) {
  const group = new THREE.Group();
  group.name = hasPotion ? 'large glowing cauldron' : 'spare hanging cauldron';

  addMesh(group, new THREE.SphereGeometry(0.64 * scale, 32, 16), materials.black, [0, 0.35 * scale, 0], [1, 0.62, 1]);
  addMesh(group, new THREE.TorusGeometry(0.58 * scale, 0.065 * scale, 12, 36), materials.softBlack, [0, 0.66 * scale, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
  addMesh(group, new THREE.TorusGeometry(0.72 * scale, 0.035 * scale, 8, 28, Math.PI), materials.copper, [0, 0.48 * scale, 0], [1, 1, 1], [0, Math.PI / 2, 0]);

  for (let i = 0; i < 3; i += 1) {
    const angle = (i / 3) * TAU;
    addMesh(
      group,
      new THREE.CylinderGeometry(0.05 * scale, 0.07 * scale, 0.35 * scale, 8),
      materials.softBlack,
      [Math.cos(angle) * 0.45 * scale, 0.03 * scale, Math.sin(angle) * 0.45 * scale],
      [1, 1, 1],
      [0.25 * Math.sin(angle), 0, -0.25 * Math.cos(angle)],
    );
  }

  if (hasPotion) {
    // Mat nuoc doc duoc dat ngang trong noi; phan sang ben tren chi la hieu ung nuoc xoay.
    const potionMat = standardMaterial(0x33dd66, {
      emissive: 0x33dd66,
      emissiveIntensity: 2.3,
      roughness: 0.25,
      transparent: true,
      opacity: 0.82,
    });
    const surface = addMesh(
      group,
      new THREE.CylinderGeometry(0.5 * scale, 0.5 * scale, 0.035 * scale, 48),
      potionMat,
      [0, 0.71 * scale, 0],
    );
    surface.name = 'animated potion color mixing surface';
    animated.potion.surface = surface;
    animated.potion.material = potionMat;

    // Cac vong sang nam ngang tren mat nuoc, quay quanh truc Y de tao cam giac chat long dang xoay.
    for (let i = 0; i < 10; i += 1) {
      const ring = addMesh(
        group,
        new THREE.TorusGeometry((0.12 + i * 0.035) * scale, 0.006 * scale, 6, 24),
        basicMaterial(i % 2 ? 0xb35dff : 0x92ff64, { transparent: true, opacity: 0.65 }),
        [0, 0.735 * scale + i * 0.002, 0],
        [1, 1, 1],
        [Math.PI / 2, i * 0.35, 0],
      );
      animated.potion[`swirl${i}`] = ring;
    }
  }

  return group;
}

function createFirePit() {
  const group = new THREE.Group();
  group.name = 'wood fire under cauldron';

  for (let i = 0; i < 4; i += 1) {
    addMesh(
      group,
      new THREE.CylinderGeometry(0.055, 0.075, 0.9, 8),
      materials.wood,
      [0, 0.05, 0],
      [1, 1, 1],
      [Math.PI / 2, 0, (i / 4) * TAU],
    );
  }

  for (let i = 0; i < 5; i += 1) {
    const flame = addMesh(
      group,
      new THREE.ConeGeometry(0.15 - i * 0.012, 0.55 + i * 0.05, 12),
      standardMaterial(i % 2 ? 0xffd45a : 0xff6825, {
        emissive: i % 2 ? 0xffbb35 : 0xff3a00,
        emissiveIntensity: 1.7,
        roughness: 0.35,
        transparent: true,
        opacity: 0.85,
      }),
      [Math.cos(i) * 0.12, 0.32, Math.sin(i * 1.7) * 0.12],
      [1, 1, 1],
      [0.15 * Math.sin(i), 0, 0.15 * Math.cos(i)],
    );
    animated.fire.push({ mesh: flame, offset: i * 0.7, baseY: flame.scale.y });
  }

  return group;
}

// Tao ke nguyen lieu trong tang ham: lo, re cay va cac vat lieu pha che.
function createIngredientShelf() {
  const group = createShelf(1.55, 1.35, 3);
  group.name = 'ingredient shelf';
  for (let i = 0; i < 12; i += 1) {
    const jar = createPotionBottle(i % 3 === 0 ? 0x65ff70 : i % 3 === 1 ? 0xa855ff : 0xffd84a, i % 2 ? 'tall' : 'round', 0.46);
    jar.position.set(-0.62 + (i % 4) * 0.4, -0.35 + Math.floor(i / 4) * 0.43, 0.04);
    group.add(jar);
  }

  for (let i = 0; i < 7; i += 1) {
    const root = addMesh(
      group,
      new THREE.CylinderGeometry(0.025, 0.04, 0.45, 7),
      standardMaterial(0x5b3721, { roughness: 0.92 }),
      [-0.62 + i * 0.2, 0.58, 0.12],
      [1, 1, 1],
      [0.7, 0.3 * i, 0.2],
    );
    root.name = 'root ingredient';
  }

  return group;
}

// Tao tu sach cu va cac quyen sach phep trong phong nau.
function createBookcase() {
  const group = createShelf(1.25, 1.45, 4);
  group.name = 'old bookcase';
  for (let i = 0; i < 18; i += 1) {
    const book = createBook(0.16 + (i % 3) * 0.02, 0.06, 0.32, i % 4 === 0 ? 0x6a2b83 : i % 4 === 1 ? 0x2f5e66 : i % 4 === 2 ? 0x8a5328 : 0x253250);
    book.position.set(-0.5 + (i % 6) * 0.18, -0.45 + Math.floor(i / 6) * 0.42, 0.1);
    book.rotation.z = (i % 2 ? -0.08 : 0.08);
    group.add(book);
  }
  return group;
}

// Tao khoi, bot bong va tia sang nho quanh noi thuoc.
function createBasementEffects(parent) {
  for (let i = 0; i < 16; i += 1) {
    const bubble = addMesh(
      parent,
      new THREE.SphereGeometry(0.045 + (i % 3) * 0.014, 12, 8),
      basicMaterial(i % 2 ? 0xb85cff : 0x69ff5e, { transparent: true, opacity: 0.72, depthWrite: false }),
      [-0.35 + Math.cos(i) * 0.35, 0.84 + (i % 4) * 0.05, 0.28 + Math.sin(i * 1.7) * 0.35],
    );
    animated.bubbles.push({ mesh: bubble, base: bubble.position.clone(), offset: i * 0.37, height: 0.8 + (i % 4) * 0.1 });
  }

  for (let i = 0; i < 12; i += 1) {
    const smoke = addMesh(
      parent,
      new THREE.SphereGeometry(0.13 + (i % 3) * 0.04, 16, 8),
      materials.smoke.clone(),
      [-0.45 + Math.cos(i * 1.3) * 0.38, 1.05 + (i % 5) * 0.12, 0.3 + Math.sin(i) * 0.28],
      [1.15, 0.75, 1.15],
    );
    animated.smoke.push({ mesh: smoke, base: smoke.position.clone(), offset: i * 0.52, height: 1.0 + i * 0.02 });
  }

  for (let i = 0; i < 14; i += 1) {
    const sparkle = addMesh(
      parent,
      new THREE.SphereGeometry(0.025, 8, 6),
      basicMaterial(i % 2 ? 0xe9a7ff : 0x9fff62, { transparent: true, opacity: 0.86, depthWrite: false }),
      [-0.35 + Math.cos(i) * 0.7, 0.85 + Math.sin(i * 0.8) * 0.25, 0.28 + Math.sin(i * 1.4) * 0.7],
    );
    animated.sparkles.push({ mesh: sparkle, base: sparkle.position.clone(), offset: i * 0.4 });
  }
}

// Tao quay kinh tang 1 va do luu niem ben trong.
function createGlassCounter() {
  const group = new THREE.Group();
  group.name = 'glass display counter with souvenirs';
  const width = 2.35;
  addMesh(group, new THREE.BoxGeometry(width, 0.08, 0.75), materials.wood, [0, 0.43, 0]);
  addMesh(group, new THREE.BoxGeometry(width - 0.1, 0.72, 0.68), materials.clearGlass, [0, 0.05, 0]);
  addMesh(group, new THREE.BoxGeometry(width + 0.05, 0.15, 0.82), materials.woodDark, [0, -0.36, 0]);

  for (let i = 0; i < 7; i += 1) {
    const souvenir = i % 3 === 0
      ? createPotionBottle(0xff5d79, 'round', 0.3)
      : i % 3 === 1
        ? createMushroom(0.25)
        : createTinyHat(0.22);
    souvenir.position.set(-0.9 + i * 0.3, -0.12 + (i % 2) * 0.08, 0.05 + (i % 3) * 0.1);
    souvenir.rotation.y = i * 0.4;
    group.add(souvenir);
  }

  return group;
}

// Them so sach, hoa don, may tinh tien, chuong, can va potion mau len quay.
function addCounterProps(parent) {
  const ledger = createBook(0.55, 0.08, 0.42, 0x243d5f);
  ledger.position.set(-0.78, 0.45, 0.25);
  ledger.rotation.z = -0.12;
  parent.add(ledger);

  const debt = createBook(0.42, 0.08, 0.35, 0x692d2b);
  debt.position.set(-0.4, 0.45, 0.31);
  debt.rotation.z = 0.18;
  parent.add(debt);

  const invoice = addMesh(parent, new THREE.BoxGeometry(0.42, 0.018, 0.32), materials.paper, [-0.05, 0.47, 0.28], [1, 1, 1], [0.02, 0.0, 0.12]);
  invoice.name = 'invoice paper';
  const pen = addMesh(parent, new THREE.CylinderGeometry(0.012, 0.012, 0.52, 8), standardMaterial(0x2f1835, { roughness: 0.65 }), [0.1, 0.53, 0.33], [1, 1, 1], [Math.PI / 2, 0.25, 0.85]);
  pen.name = 'invoice pen';

  const register = new THREE.Group();
  register.name = 'antique cash register';
  register.position.set(0.5, 0.45, 0.21);
  addMesh(register, new THREE.BoxGeometry(0.55, 0.32, 0.35), materials.copper, [0, 0, 0]);
  addMesh(register, new THREE.BoxGeometry(0.42, 0.18, 0.28), materials.woodDark, [0, 0.2, 0.02]);
  for (let i = 0; i < 5; i += 1) {
    addMesh(register, new THREE.BoxGeometry(0.055, 0.025, 0.055), materials.paper, [-0.16 + i * 0.08, 0.19, 0.21]);
  }
  parent.add(register);

  const bell = new THREE.Group();
  bell.name = 'small service bell';
  bell.position.set(0.88, 0.46, 0.31);
  addMesh(bell, new THREE.SphereGeometry(0.12, 16, 8), materials.copper, [0, 0.05, 0], [1, 0.45, 1]);
  addMesh(bell, new THREE.CylinderGeometry(0.025, 0.03, 0.08, 12), materials.copper, [0, 0.16, 0]);
  parent.add(bell);

  const scale = createTinyScale();
  scale.position.set(0.9, 0.43, -0.1);
  parent.add(scale);

  for (let i = 0; i < 4; i += 1) {
    const bottle = createPotionBottle([0x55ff77, 0xb35dff, 0xffdd44, 0x55c7ff][i], ['round', 'tall', 'triangle', 'skull'][i], 0.38);
    bottle.position.set(-0.98 + i * 0.23, 0.45, -0.18);
    parent.add(bottle);
  }

  const banana = createBananaPhone();
  banana.position.set(0.68, 0.55, 0.28);
  banana.rotation.set(-0.08, 0.5, -0.12);
  banana.scale.setScalar(0.72);
  parent.add(banana);
  animated.bananas.push({ group: banana, offset: 2.1 });
}

// Tao bang hieu da treo bang xich phat sang cua shop.
function createShopSign() {
  const group = new THREE.Group();
  group.name = 'crooked stone sign with glowing chains';
  const signMat = materials.stoneDark.clone();
  signMat.emissive = new THREE.Color(0x172035);
  signMat.emissiveIntensity = 0.22;
  addMesh(group, new THREE.BoxGeometry(2.55, 0.58, 0.14), signMat, [0, 0, 0], [1, 1, 1], [0, 0, -0.06]);

  const label = createTextPanel('¿NeedSerene', 2.25, 0.42, {
    font: "bold 96px 'Comic Sans MS', 'Trebuchet MS', cursive",
    fill: '#baff73',
    stroke: '#351143',
    bg: 'rgba(0,0,0,0)',
  });
  label.position.set(0, 0.01, 0.075);
  label.rotation.z = -0.06;
  group.add(label);

  for (const x of [-0.95, 0.95]) {
    addCylinderBetween(group, [x, 0.22, 0.02], [x, 0.8, 0.02], 0.025, materials.copper);
    const glow = addMesh(
      group,
      new THREE.SphereGeometry(0.08, 12, 8),
      standardMaterial(0xbaff73, { emissive: 0x9fff44, emissiveIntensity: 1.4 }),
      [x, 0.52, 0.03],
    );
    animated.runes.push({ mesh: glow, offset: x > 0 ? 0.8 : 0.2 });
  }
  return group;
}

// Tao cum nen nho tren quay de tang anh sang vang am.
function createCandleCluster() {
  const group = new THREE.Group();
  for (let i = 0; i < 3; i += 1) {
    const candle = new THREE.Group();
    candle.position.set((i - 1) * 0.16, i % 2 * 0.05, 0);
    addMesh(candle, new THREE.CylinderGeometry(0.045, 0.045, 0.28, 12), materials.paper, [0, 0.14, 0]);
    const flame = addMesh(
      candle,
      new THREE.ConeGeometry(0.045, 0.18, 12),
      standardMaterial(0xffd16b, { emissive: 0xff8f22, emissiveIntensity: 1.7, transparent: true, opacity: 0.9 }),
      [0, 0.36, 0],
    );
    animated.candles.push({ mesh: flame, offset: i * 0.6 });
    group.add(candle);
  }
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
function createPotionShelf(width, height, tiers) {
  const shelf = createShelf(width, height, tiers);
  shelf.name = 'showroom potion shelf';
  const colors = [0x55ff77, 0xb35dff, 0xffdd44, 0x55c7ff, 0xff5d79, 0xff8833];
  const shapes = ['round', 'triangle', 'tall', 'skull', 'cork'];
  let index = 0;
  for (let row = 0; row < tiers; row += 1) {
    const count = row % 2 ? 6 : 5;
    for (let col = 0; col < count; col += 1) {
      const bottle = createPotionBottle(colors[index % colors.length], shapes[index % shapes.length], 0.34 + (index % 3) * 0.04);
      bottle.position.set(-width / 2 + 0.28 + col * (width - 0.5) / (count - 1), -height / 2 + 0.24 + row * (height / tiers), 0.08);
      bottle.rotation.y = (index % 5) * 0.25;
      shelf.add(bottle);
      index += 1;
    }
  }
  return shelf;
}

// Them cac props showroom: choi, dua phep, sach, mu, nam, scroll va hop bot doc.
function addShowroomProps(parent) {
  const broom = new THREE.Group();
  broom.name = 'witch broom';
  broom.position.set(-2.2, 0.72, 0.95);
  broom.rotation.set(0, 0, -0.55);
  addMesh(broom, new THREE.CylinderGeometry(0.025, 0.035, 1.4, 8), materials.wood, [0, 0, 0], [1, 1, 1], [0.3, 0, 0]);
  addMesh(broom, new THREE.ConeGeometry(0.16, 0.42, 12), standardMaterial(0x9a6a35, { roughness: 0.95 }), [0, -0.78, 0], [1, 1, 1], [Math.PI, 0, 0]);
  parent.add(broom);

  for (let i = 0; i < 5; i += 1) {
    const wand = addMesh(parent, new THREE.CylinderGeometry(0.014, 0.018, 0.7, 8), materials.woodDark, [-2.3 + i * 0.16, 0.34, 1.55], [1, 1, 1], [Math.PI / 2, 0.2, 0.4 + i * 0.16]);
    wand.name = 'wand display';
  }

  for (let i = 0; i < 5; i += 1) {
    const book = createBook(0.32, 0.08, 0.26, i % 2 ? 0x71308c : 0x214c6a);
    book.position.set(-1.2 + i * 0.35, 0.2 + (i % 2) * 0.05, 1.42);
    book.rotation.z = (i % 2 ? -0.2 : 0.25);
    parent.add(book);
  }

  const hat = createTinyHat(0.42);
  hat.position.set(0.85, 0.28, 1.35);
  parent.add(hat);

  for (let i = 0; i < 5; i += 1) {
    const mushroom = createMushroom(0.35);
    mushroom.position.set(1.15 + i * 0.18, 0.2, 1.55 + (i % 2) * 0.2);
    parent.add(mushroom);
  }

  for (let i = 0; i < 3; i += 1) {
    const scroll = new THREE.Group();
    scroll.position.set(-0.55 + i * 0.25, 0.24, 1.7);
    addMesh(scroll, new THREE.CylinderGeometry(0.055, 0.055, 0.38, 12), materials.paper, [0, 0, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
    addMesh(scroll, new THREE.CylinderGeometry(0.018, 0.018, 0.43, 8), materials.wood, [0, 0, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
    parent.add(scroll);
  }

  for (let i = 0; i < 3; i += 1) {
    addMesh(parent, new THREE.BoxGeometry(0.32, 0.22, 0.28), standardMaterial(i % 2 ? 0x533146 : 0x314653, { roughness: 0.8 }), [1.54 + i * 0.36, 0.22, 1.72]);
  }
}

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

function addSoftFoot(parent, material, position, scale = [1, 0.55, 0.75], rotation = [0, 0, 0]) {
  const foot = addMesh(parent, new THREE.SphereGeometry(0.12, 18, 10), material, position, scale, rotation);
  foot.name = 'rounded plush foot';
  return foot;
}

function addCheek(parent, material, position, scale = [1, 0.65, 0.45]) {
  return addMesh(parent, new THREE.SphereGeometry(0.085, 14, 8), material, position, scale);
}

// Meo Manul dung canh noi, cam que khuay bang tay; que khong con quay doc lap o giua noi.
function createManulCat() {
  const cat = new THREE.Group();
  cat.name = 'Pallas cat witch, plush grumpy style';
  cat.position.copy(toWorld('basement', -1.42, 0.24, -0.52));
  cat.rotation.y = -1.45;

  addMesh(cat, new THREE.SphereGeometry(0.43, 32, 16), materials.catFur, [0, 0.35, 0], [1.15, 0.95, 1.0]);
  const head = addMesh(cat, new THREE.SphereGeometry(0.38, 32, 16), materials.catFur, [0, 0.86, 0.06], [1.15, 0.86, 0.82]);
  head.name = 'flat round manul head';
  addMesh(cat, new THREE.SphereGeometry(0.32, 24, 12), materials.catFace, [0, 0.79, 0.34], [1.0, 0.55, 0.35]);

  for (const x of [-0.32, 0.32]) {
    addMesh(cat, new THREE.ConeGeometry(0.13, 0.23, 12), materials.catFur, [x, 1.14, 0], [1, 1, 1], [0.12 * Math.sign(x), 0, -0.16 * Math.sign(x)]);
    addMesh(cat, new THREE.SphereGeometry(0.16, 16, 8), materials.catFace, [x * 0.78, 0.76, 0.31], [1, 0.72, 0.5]);
  }

  const eyes = createEyePair(cat, 0.17, 0.9, 0.43, 0.085, 6.2, 0.2);
  addMesh(cat, new THREE.BoxGeometry(0.18, 0.025, 0.025), materials.black, [-0.17, 1.02, 0.42], [1, 1, 1], [0, 0, 0.22]);
  addMesh(cat, new THREE.BoxGeometry(0.18, 0.025, 0.025), materials.black, [0.17, 1.02, 0.42], [1, 1, 1], [0, 0, -0.22]);
  addMesh(cat, new THREE.SphereGeometry(0.035, 12, 8), materials.black, [0, 0.77, 0.5], [1.1, 0.65, 0.75]);

  const hat = createWitchHat(0.28, 0.56, 0x3a164f, 0x9b4dff);
  hat.position.set(0.08, 1.18, 0.03);
  hat.rotation.set(-0.12, 0.18, -0.22);
  cat.add(hat);

  for (let i = 0; i < 8; i += 1) {
    const fluff = addMesh(
      cat,
      new THREE.SphereGeometry(0.09, 12, 8),
      materials.catFur,
      [Math.cos(i / 8 * TAU) * 0.44, 0.82 + Math.sin(i / 8 * TAU) * 0.18, 0.05],
      [1.2, 0.8, 0.8],
    );
    fluff.name = 'stylized manul fluff mesh';
  }

  const tailPivot = new THREE.Group();
  tailPivot.position.set(-0.42, 0.32, -0.08);
  for (let i = 0; i < 4; i += 1) {
    addMesh(tailPivot, new THREE.SphereGeometry(0.105, 16, 8), materials.catFur, [-0.1 - i * 0.12, 0.05 + i * 0.07, -0.02], [1.1, 0.85, 0.85]);
  }
  const bell = addMesh(tailPivot, new THREE.SphereGeometry(0.055, 16, 8), materials.glowYellow, [-0.58, 0.31, -0.02], [1, 0.85, 1]);
  addMesh(tailPivot, new THREE.TorusGeometry(0.035, 0.005, 6, 12), materials.copper, [-0.58, 0.36, -0.02], [1, 1, 1], [Math.PI / 2, 0, 0]);
  cat.add(tailPivot);

  const pawMat = materials.catFace;
  addSoftLimb(cat, materials.catFur, [-0.18, 0.14, 0.18], 0.07, 0.18, [1, 1, 1], [0.12, 0, 0.08]);
  addSoftLimb(cat, materials.catFur, [0.18, 0.14, 0.18], 0.07, 0.18, [1, 1, 1], [0.12, 0, -0.08]);
  addSoftFoot(cat, pawMat, [-0.2, 0.03, 0.32], [1.15, 0.48, 0.86], [0, 0, 0.08]);
  addSoftFoot(cat, pawMat, [0.2, 0.03, 0.32], [1.15, 0.48, 0.86], [0, 0, -0.08]);
  addCheek(cat, pawMat, [-0.16, 0.75, 0.47], [1.2, 0.7, 0.42]);
  addCheek(cat, pawMat, [0.16, 0.75, 0.47], [1.2, 0.7, 0.42]);

  // Cum nay gan vao meo, nen nguoi xem thay meo dung cam que khuay noi.
  const stirAction = new THREE.Group();
  stirAction.name = 'cat-held stirring stick action';
  stirAction.position.set(0.18, 0.62, 0.36);
  addCylinderBetween(stirAction, [0, 0, 0], [0.78, 0.04, -0.92], 0.026, materials.wood);
  addMesh(stirAction, new THREE.SphereGeometry(0.11, 16, 8), pawMat, [-0.04, 0.02, 0.02], [1, 0.78, 0.72]);
  addMesh(stirAction, new THREE.SphereGeometry(0.1, 16, 8), pawMat, [0.18, -0.03, -0.14], [1, 0.78, 0.72]);
  cat.add(stirAction);

  animated.cat.tailPivot = tailPivot;
  animated.cat.bell = bell;
  animated.cat.group = cat;
  animated.cat.stirAction = stirAction;
  animated.cat.eyes = eyes;
  state.groups.charactersGroup.add(cat);
}

// Cho Bernese tro ly pha che: than tron mem, kinh do, cam cong thuc va do potion.
function createBerneseDog() {
  const dog = new THREE.Group();
  dog.name = 'Bernese Mountain dog assistant, round clumsy plush style';
  const carpetBase = new THREE.Vector3(FLOOR_POSITIONS.basement.x + 10.65, FLOOR_POSITIONS.basement.y + 0.68, 1.08);
  const rideCarpet = createDisplayFlyingCarpet();
  rideCarpet.name = 'dog riding flying carpet';
  rideCarpet.position.copy(carpetBase);
  rideCarpet.rotation.y = Math.PI / 2;
  rideCarpet.scale.set(1.45, 1, 1.55);
  state.groups.effectsGroup.add(rideCarpet);

  dog.position.copy(carpetBase).add(new THREE.Vector3(0, 0.24, 0));
  dog.rotation.y = -0.5;

  addMesh(dog, new THREE.SphereGeometry(0.54, 32, 16), materials.dogBlack, [0, 0.42, 0], [1.08, 0.95, 0.95]);
  addMesh(dog, new THREE.SphereGeometry(0.32, 24, 12), materials.dogWhite, [0, 0.48, 0.34], [0.9, 0.8, 0.38]);
  addSoftLimb(dog, materials.dogBlack, [-0.25, 0.16, 0.1], 0.09, 0.22, [1, 1, 1], [0.05, 0, 0.08]);
  addSoftLimb(dog, materials.dogBlack, [0.25, 0.16, 0.1], 0.09, 0.22, [1, 1, 1], [0.05, 0, -0.08]);
  addSoftFoot(dog, materials.dogWhite, [-0.27, 0.04, 0.34], [1.35, 0.55, 0.9], [0, 0, 0.08]);
  addSoftFoot(dog, materials.dogWhite, [0.27, 0.04, 0.34], [1.35, 0.55, 0.9], [0, 0, -0.08]);
  const head = new THREE.Group();
  head.position.set(0, 1.02, 0.08);
  addMesh(head, new THREE.SphereGeometry(0.43, 32, 16), materials.dogBlack, [0, 0, 0], [1.05, 0.86, 0.9]);
  addMesh(head, new THREE.SphereGeometry(0.24, 24, 12), materials.dogWhite, [0, -0.09, 0.34], [1.0, 0.72, 0.45]);
  addMesh(head, new THREE.SphereGeometry(0.09, 16, 8), materials.dogBrown, [-0.18, -0.04, 0.38], [1, 0.7, 0.5]);
  addMesh(head, new THREE.SphereGeometry(0.09, 16, 8), materials.dogBrown, [0.18, -0.04, 0.38], [1, 0.7, 0.5]);
  addCheek(head, materials.dogWhite, [-0.13, -0.14, 0.43], [1.2, 0.72, 0.5]);
  addCheek(head, materials.dogWhite, [0.13, -0.14, 0.43], [1.2, 0.72, 0.5]);
  addMesh(head, new THREE.SphereGeometry(0.055, 12, 8), materials.black, [0, -0.17, 0.5], [1.15, 0.75, 0.9]);
  const eyes = createEyePair(head, 0.18, 0.06, 0.43, 0.078, 4.8, 1.7);
  for (const x of [-0.34, 0.34]) {
    addMesh(head, new THREE.SphereGeometry(0.14, 16, 8), materials.dogBlack, [x, -0.02, -0.02], [0.58, 1.2, 0.75], [0, 0, 0.25 * Math.sign(x)]);
  }
  const hat = createWitchHat(0.42, 0.44, 0x2d163d, 0x8d53b8);
  hat.position.set(0, 0.34, 0);
  hat.rotation.set(-0.08, -0.04, 0.12);
  head.add(hat);
  const flower = createDroopingFlower();
  flower.position.set(0.2, 0.72, 0.02);
  flower.rotation.z = -0.6;
  head.add(flower);
  dog.add(head);

  const glasses = new THREE.Group();
  glasses.position.set(0, 1.08, 0.51);
  for (const x of [-0.13, 0.13]) {
    addMesh(glasses, new THREE.TorusGeometry(0.11, 0.018, 8, 22), materials.redGlass, [x, 0, 0]);
  }
  addMesh(glasses, new THREE.BoxGeometry(0.1, 0.02, 0.02), materials.redGlass, [0, 0, 0]);
  dog.add(glasses);

  const recipe = addMesh(dog, new THREE.BoxGeometry(0.38, 0.018, 0.48), materials.paper, [-0.45, 0.66, 0.48], [1, 1, 1], [0.2, 0, -0.22]);
  recipe.name = 'recipe sheet in dog paw';
  addMesh(dog, new THREE.SphereGeometry(0.13, 16, 8), materials.dogWhite, [-0.32, 0.62, 0.42], [1, 0.8, 0.8]);

  const pourArm = new THREE.Group();
  pourArm.position.set(0.4, 0.68, 0.35);
  addSoftLimb(pourArm, materials.dogBrown, [0.18, 0.0, 0.05], 0.06, 0.44, [1, 1, 1], [0, 0, -0.8]);
  addMesh(pourArm, new THREE.SphereGeometry(0.095, 16, 8), materials.dogWhite, [0.33, -0.18, 0.1], [1, 0.8, 0.75]);
  const bottle = createPotionBottle(0xff3333, 'tall', 0.42);
  bottle.position.set(0.38, -0.22, 0.1);
  bottle.rotation.z = -0.65;
  pourArm.add(bottle);
  dog.add(pourArm);

  const drops = [];
  for (let i = 0; i < 8; i += 1) {
    const drop = addMesh(
      dog,
      new THREE.SphereGeometry(0.035, 10, 8),
      standardMaterial(0xff4c5d, { emissive: 0xff2222, emissiveIntensity: 1.1, transparent: true, opacity: 0.9 }),
      [0.52 - i * 0.05, 0.56 - i * 0.04, 0.56 - i * 0.02],
    );
    drops.push(drop);
  }

  animated.dog.group = dog;
  animated.dog.basePosition = dog.position.clone();
  animated.dog.rideCarpet = rideCarpet;
  animated.dog.carpetBasePosition = rideCarpet.position.clone();
  animated.dog.head = head;
  animated.dog.pourArm = pourArm;
  animated.dog.glasses = glasses;
  animated.dog.drops = drops;
  animated.dog.eyes = eyes;
  state.groups.charactersGroup.add(dog);
}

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

// Ech Pacman showroom: dang tron mem, be chai potion va chi dan khach.
function createPacmanFrog() {
  const frog = new THREE.Group();
  frog.name = 'Pacman frog showroom assistant, sleepy but helpful';
  frog.position.copy(toWorld('second', -0.45, 0.3, 0.32));
  frog.rotation.y = -Math.PI / 4;

  addMesh(frog, new THREE.SphereGeometry(0.45, 32, 16), materials.frogGreen, [0, 0.4, 0], [1.18, 0.82, 1.0]);
  addMesh(frog, new THREE.SphereGeometry(0.34, 24, 12), materials.frogBelly, [0, 0.3, 0.31], [1.05, 0.42, 0.45]);
  addSoftFoot(frog, materials.frogGreen, [-0.28, 0.08, 0.28], [1.4, 0.5, 0.9], [0, 0, 0.18]);
  addSoftFoot(frog, materials.frogGreen, [0.28, 0.08, 0.28], [1.4, 0.5, 0.9], [0, 0, -0.18]);
  const mouth = addSoftLimb(frog, materials.black, [0, 0.48, 0.49], 0.017, 0.52, [1, 1, 0.6], [0, 0, Math.PI / 2]);
  mouth.name = 'wide sleepy yawn mouth';

  for (const x of [-0.22, 0.22]) {
    addMesh(frog, new THREE.SphereGeometry(0.13, 20, 10), materials.frogGreen, [x, 0.84, 0.12], [1, 1.15, 0.95]);
    const eye = createEye(frog, [x, 0.86, 0.22], 0.082);
    registerBlink(eye, 5.4, x > 0 ? 1.4 : 1.2);
  }

  addMesh(frog, new THREE.SphereGeometry(0.31, 24, 12), materials.shirt, [0, 0.33, 0.5], [1.12, 0.52, 0.18]);
  addMesh(frog, new THREE.SphereGeometry(0.27, 20, 10), materials.trousers, [0, 0.18, 0.51], [1.05, 0.42, 0.16]);
  const bow = createBow(0x5d2a86);
  bow.position.set(0, 0.51, 0.53);
  bow.scale.setScalar(0.75);
  frog.add(bow);

  const hat = createWitchHat(0.2, 0.34, 0x2c173f, 0x82b7ff);
  hat.position.set(0.05, 1.0, 0.03);
  hat.rotation.z = -0.18;
  frog.add(hat);

  const arm = new THREE.Group();
  arm.position.set(0.36, 0.42, 0.28);
  addSoftLimb(arm, materials.frogGreen, [0.12, 0.03, 0.08], 0.055, 0.35, [1, 1, 1], [0, 0, -0.78]);
  const bottle = createPotionBottle(0x55c7ff, 'round', 0.36);
  bottle.position.set(0.34, 0.16, 0.2);
  arm.add(bottle);
  frog.add(arm);

  const pointArm = new THREE.Group();
  pointArm.position.set(-0.34, 0.44, 0.25);
  addSoftLimb(pointArm, materials.frogGreen, [-0.15, 0.04, 0.08], 0.052, 0.38, [1, 1, 1], [0, 0, 0.78]);
  addMesh(pointArm, new THREE.SphereGeometry(0.07, 12, 8), materials.frogGreen, [-0.33, 0.14, 0.12], [1, 0.8, 0.75]);
  frog.add(pointArm);

  animated.frog.group = frog;
  animated.frog.arm = arm;
  animated.frog.pointArm = pointArm;
  animated.frog.mouth = mouth;
  animated.frog.bottle = bottle;
  state.groups.charactersGroup.add(frog);
}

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
function createBananaPhone() {
  const group = new THREE.Group();
  group.name = 'antique copper glowing banana-phone';
  const peelMat = standardMaterial(0xffdd4f, {
    emissive: 0xffc12e,
    emissiveIntensity: 1.05,
    roughness: 0.45,
  });
  const banana = addMesh(group, new THREE.TorusGeometry(0.28, 0.055, 12, 28, Math.PI * 1.22), peelMat, [0, 0, 0], [1, 0.82, 1], [0, 0, -0.45]);
  banana.name = 'glowing yellow banana peel receiver';
  addMesh(group, new THREE.SphereGeometry(0.07, 12, 8), materials.copper, [0.22, -0.18, 0.0], [1, 0.7, 1]);
  addMesh(group, new THREE.SphereGeometry(0.07, 12, 8), materials.copper, [-0.22, 0.18, 0.0], [1, 0.7, 1]);
  addMesh(group, new THREE.CylinderGeometry(0.025, 0.025, 0.58, 10), materials.copper, [0.03, 0.0, -0.07], [1, 1, 1], [0.85, 0.2, -0.5]);
  group.userData.peelMaterial = peelMat;
  return group;
}

// Bang order dung go, co nhieu note giay dang cho xu ly.
function createOrderBoard(title, noteCount) {
  const group = new THREE.Group();
  group.name = `${title} board`;
  addMesh(group, new THREE.BoxGeometry(1.15, 0.8, 0.08), materials.woodDark, [0, 0, 0]);
  addMesh(group, new THREE.BoxGeometry(1.02, 0.64, 0.04), standardMaterial(0x3b251b, { roughness: 0.95 }), [0, -0.03, 0.05]);
  const label = createTextPanel(title, 0.9, 0.16, {
    font: "bold 42px 'Trebuchet MS', sans-serif",
    fill: '#ffdf8b',
    stroke: '#2d130d',
    bg: 'rgba(0,0,0,0)',
  });
  label.position.set(0, 0.29, 0.09);
  group.add(label);

  for (let i = 0; i < noteCount; i += 1) {
    addMesh(
      group,
      new THREE.BoxGeometry(0.2, 0.14, 0.014),
      i % 2 ? materials.warningPaper : materials.paper,
      [-0.38 + (i % 4) * 0.25, 0.09 - Math.floor(i / 4) * 0.2, 0.09],
      [1, 1, 1],
      [0, 0, i % 2 ? -0.06 : 0.05],
    );
  }
  return group;
}

function createShelf(width, height, tiers) {
  const group = new THREE.Group();
  addMesh(group, new THREE.BoxGeometry(width, 0.08, 0.24), materials.wood, [0, -height / 2, 0]);
  addMesh(group, new THREE.BoxGeometry(width, 0.08, 0.24), materials.wood, [0, height / 2, 0]);
  addMesh(group, new THREE.BoxGeometry(0.08, height, 0.24), materials.woodDark, [-width / 2, 0, 0]);
  addMesh(group, new THREE.BoxGeometry(0.08, height, 0.24), materials.woodDark, [width / 2, 0, 0]);
  for (let i = 1; i < tiers; i += 1) {
    addMesh(group, new THREE.BoxGeometry(width, 0.06, 0.23), materials.wood, [0, -height / 2 + (height / tiers) * i, 0]);
  }
  return group;
}

function createPotionBottle(color, shape = 'round', scale = 1) {
  const group = new THREE.Group();
  group.name = `${shape} potion bottle`;
  const potionMat = standardMaterial(color, {
    emissive: color,
    emissiveIntensity: 1.0,
    roughness: 0.22,
    transparent: true,
    opacity: 0.72,
  });
  const glassMat = materials.glass;

  if (shape === 'round') {
    addMesh(group, new THREE.SphereGeometry(0.16 * scale, 20, 10), potionMat, [0, 0.16 * scale, 0], [1, 0.9, 1]);
    addMesh(group, new THREE.CylinderGeometry(0.055 * scale, 0.075 * scale, 0.18 * scale, 14), glassMat, [0, 0.33 * scale, 0]);
  } else if (shape === 'triangle') {
    addMesh(group, new THREE.ConeGeometry(0.18 * scale, 0.34 * scale, 3), potionMat, [0, 0.18 * scale, 0], [1, 1, 1], [0, 0, Math.PI / 3]);
    addMesh(group, new THREE.CylinderGeometry(0.05 * scale, 0.06 * scale, 0.16 * scale, 12), glassMat, [0, 0.42 * scale, 0]);
  } else if (shape === 'skull') {
    addMesh(group, new THREE.SphereGeometry(0.16 * scale, 18, 10), potionMat, [0, 0.2 * scale, 0], [1, 0.88, 1]);
    addMesh(group, new THREE.BoxGeometry(0.19 * scale, 0.1 * scale, 0.13 * scale), potionMat, [0, 0.06 * scale, 0]);
    addMesh(group, new THREE.SphereGeometry(0.026 * scale, 8, 6), materials.black, [-0.055 * scale, 0.22 * scale, 0.135 * scale]);
    addMesh(group, new THREE.SphereGeometry(0.026 * scale, 8, 6), materials.black, [0.055 * scale, 0.22 * scale, 0.135 * scale]);
  } else {
    addMesh(group, new THREE.CylinderGeometry(0.1 * scale, 0.12 * scale, 0.35 * scale, 16), potionMat, [0, 0.18 * scale, 0]);
    addMesh(group, new THREE.CylinderGeometry(0.05 * scale, 0.06 * scale, 0.18 * scale, 12), glassMat, [0, 0.43 * scale, 0]);
  }

  addMesh(group, new THREE.CylinderGeometry(0.055 * scale, 0.06 * scale, 0.07 * scale, 10), materials.wood, [0, 0.54 * scale, 0]);
  addMesh(group, new THREE.BoxGeometry(0.18 * scale, 0.07 * scale, 0.012 * scale), materials.paper, [0, 0.18 * scale, 0.16 * scale]);
  return group;
}

function createMushroom(scale = 1) {
  const group = new THREE.Group();
  group.name = 'glowing mushroom';
  addMesh(group, new THREE.CylinderGeometry(0.05 * scale, 0.07 * scale, 0.28 * scale, 10), standardMaterial(0xd8c6a3, { roughness: 0.9 }), [0, 0.14 * scale, 0]);
  addMesh(
    group,
    new THREE.SphereGeometry(0.14 * scale, 16, 8),
    standardMaterial(0x9b4dff, { emissive: 0x7d3aff, emissiveIntensity: 0.9, roughness: 0.7 }),
    [0, 0.29 * scale, 0],
    [1.1, 0.5, 1.1],
  );
  return group;
}

function createBook(width, height, depth, color) {
  const group = new THREE.Group();
  addMesh(group, new THREE.BoxGeometry(width, height, depth), standardMaterial(color, { roughness: 0.8 }), [0, 0, 0]);
  addMesh(group, new THREE.BoxGeometry(width * 0.84, height * 1.12, depth * 0.78), materials.paper, [0.02, height * 0.1, 0], [1, 1, 1]);
  addMesh(group, new THREE.BoxGeometry(width * 0.12, height * 1.2, depth), materials.copper, [-width * 0.42, 0, 0], [1, 1, 1]);
  return group;
}

function createTinyScale() {
  const group = new THREE.Group();
  group.name = 'tiny potion scale';
  addMesh(group, new THREE.CylinderGeometry(0.12, 0.16, 0.04, 20), materials.copper, [0, 0.02, 0]);
  addMesh(group, new THREE.CylinderGeometry(0.015, 0.018, 0.42, 12), materials.copper, [0, 0.24, 0]);
  addMesh(group, new THREE.BoxGeometry(0.58, 0.025, 0.025), materials.copper, [0, 0.46, 0]);
  for (const x of [-0.23, 0.23]) {
    addCylinderBetween(group, [x, 0.45, 0], [x, 0.31, 0], 0.006, materials.copper);
    addMesh(group, new THREE.CylinderGeometry(0.12, 0.1, 0.025, 18), materials.copper, [x, 0.29, 0], [1, 1, 1]);
  }
  return group;
}

function createCrystalBall() {
  const group = new THREE.Group();
  group.name = 'crystal ball';
  addMesh(group, new THREE.CylinderGeometry(0.22, 0.28, 0.18, 18), materials.copper, [0, 0.09, 0]);
  addMesh(
    group,
    new THREE.SphereGeometry(0.28, 32, 16),
    standardMaterial(0x91eaff, { emissive: 0x3ccfff, emissiveIntensity: 0.85, transparent: true, opacity: 0.48, roughness: 0.05 }),
    [0, 0.42, 0],
  );
  return group;
}

function createTinyHat(scale = 1) {
  const group = createWitchHat(0.2 * scale, 0.38 * scale, 0x331846, 0x9b4dff);
  group.name = 'small witch hat display';
  return group;
}

function createWitchHat(radius, height, color, bandColor) {
  const group = new THREE.Group();
  const hatMat = standardMaterial(color, { roughness: 0.82 });
  const bandMat = standardMaterial(bandColor, { roughness: 0.65, emissive: bandColor, emissiveIntensity: 0.18 });
  addMesh(group, new THREE.TorusGeometry(radius, radius * 0.12, 10, 32), hatMat, [0, 0, 0], [1.2, 1, 1], [Math.PI / 2, 0, 0]);
  addMesh(group, new THREE.ConeGeometry(radius * 0.72, height, 24), hatMat, [0, height * 0.46, 0], [1, 1, 1], [0.08, 0, -0.1]);
  addMesh(group, new THREE.TorusGeometry(radius * 0.48, radius * 0.055, 8, 20), bandMat, [0, height * 0.22, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
  return group;
}

function createBow(color) {
  const group = new THREE.Group();
  const mat = standardMaterial(color, { roughness: 0.7, emissive: color, emissiveIntensity: 0.12 });
  addMesh(group, new THREE.SphereGeometry(0.13, 16, 8), mat, [-0.12, 0, 0], [1.4, 0.8, 0.5], [0, 0, 0.25]);
  addMesh(group, new THREE.SphereGeometry(0.13, 16, 8), mat, [0.12, 0, 0], [1.4, 0.8, 0.5], [0, 0, -0.25]);
  addMesh(group, new THREE.SphereGeometry(0.06, 12, 8), mat, [0, 0, 0], [1, 1, 0.75]);
  return group;
}

function createDroopingFlower() {
  const group = new THREE.Group();
  addMesh(group, new THREE.CylinderGeometry(0.012, 0.012, 0.28, 8), materials.leafLight, [0, -0.1, 0], [1, 1, 1], [0.45, 0, 0.2]);
  for (let i = 0; i < 5; i += 1) {
    addMesh(
      group,
      new THREE.SphereGeometry(0.035, 8, 6),
      standardMaterial(0xff80b7, { roughness: 0.65 }),
      [Math.cos(i / 5 * TAU) * 0.055, -0.24 + Math.sin(i / 5 * TAU) * 0.035, 0],
      [1.2, 0.7, 0.7],
    );
  }
  addMesh(group, new THREE.SphereGeometry(0.028, 8, 6), materials.glowYellow, [0, -0.24, 0]);
  return group;
}

function createEyePair(parent, spacing, y, z, size, period, offset) {
  const left = createEye(parent, [-spacing, y, z], size);
  const right = createEye(parent, [spacing, y, z], size);
  registerBlink(left, period, offset);
  registerBlink(right, period, offset + 0.02);
  return { left, right };
}

function createEye(parent, position, size) {
  const group = new THREE.Group();
  group.position.set(position[0], position[1], position[2]);
  addMesh(group, new THREE.SphereGeometry(size, 16, 8), materials.white, [0, 0, 0], [1, 1.18, 0.42]);
  addMesh(group, new THREE.SphereGeometry(size * 0.48, 12, 8), materials.black, [0, -size * 0.02, size * 0.38], [1, 1, 0.35]);
  addMesh(group, new THREE.SphereGeometry(size * 0.16, 8, 6), basicMaterial(0xffffff), [-size * 0.16, size * 0.18, size * 0.55], [1, 1, 0.3]);
  parent.add(group);
  return group;
}

function registerBlink(group, period, offset) {
  animated.blinks.push({ group, period, offset, baseScaleY: group.scale.y });
}

function createTextPanel(text, width, height, options = {}) {
  const texture = createLabelTexture(text, options);
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
}

function createLabelTexture(text, options = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (options.bg) {
    ctx.fillStyle = options.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.font = options.font ?? "bold 92px 'Comic Sans MS', 'Trebuchet MS', cursive";
  ctx.strokeStyle = options.stroke ?? '#1a0d20';
  ctx.lineWidth = options.lineWidth ?? 10;
  ctx.strokeText(text, canvas.width / 2, canvas.height / 2 + 4);
  ctx.fillStyle = options.fill ?? '#d7ff89';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 4);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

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

function basicMaterial(color, options = {}) {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
    depthWrite: options.depthWrite ?? true,
    side: options.side ?? THREE.FrontSide,
  });
}

function toWorld(floor, x, y, z) {
  const base = FLOOR_POSITIONS[floor];
  return new THREE.Vector3(base.x + x, base.y + y, base.z + z);
}

// Vong lap render: moi frame cap nhat potion, lua, nhan vat, tham bay, note va den.
function animate() {
  requestAnimationFrame(animate);
  const elapsed = state.clock.getElapsedTime();

  updatePotion(elapsed);
  updateFire(elapsed);
  updateSmokeAndBubbles(elapsed);
  updateCharacters(elapsed);
  updateFlyingCarpets(elapsed);
  updateOrderNotes(elapsed);
  updateBananaPhones(elapsed);
  updateLights(elapsed);

  state.controls.update();
  state.renderer.render(state.scene, state.camera);
}

// Cap nhat mau potion, mat nuoc xoay ngang va den glow theo cong thuc pha mau.
function updatePotion(time) {
  const recipeTime = 5.0;
  const recipeIndex = Math.floor(time / recipeTime) % COLOR_RECIPES.length;
  const recipe = COLOR_RECIPES[recipeIndex];
  const local = (time % recipeTime) / recipeTime;
  const c1 = new THREE.Color(recipe.colorA);
  const c2 = new THREE.Color(recipe.colorB);
  const cr = new THREE.Color(recipe.result);
  const blended = new THREE.Color();
  if (local < 0.45) {
    blended.lerpColors(c1, c2, local / 0.45);
  } else {
    blended.lerpColors(c2, cr, (local - 0.45) / 0.55);
  }

  if (animated.potion.material) {
    animated.potion.material.color.copy(blended);
    animated.potion.material.emissive.copy(blended);
    animated.potion.material.emissiveIntensity = 1.8 + Math.sin(time * 6) * 0.35;
  }
  if (animated.potion.surface) {
    animated.potion.surface.rotation.y = time * 1.05;
    animated.potion.surface.rotation.z = Math.sin(time * 2.2) * 0.035;
  }
  for (let i = 0; i < 10; i += 1) {
    const ring = animated.potion[`swirl${i}`];
    if (ring) {
      ring.rotation.x = Math.PI / 2;
      ring.rotation.y = time * (i % 2 ? -1.25 : 1.55) + i * 0.35;
      ring.material.opacity = 0.35 + Math.sin(time * 3 + i) * 0.18;
    }
  }
  animated.lights.potion.color.copy(blended);
  animated.lights.potion.intensity = 2.35 + Math.sin(time * 2.8) * 0.55;

  if (animated.dog.glasses) {
    animated.dog.glasses.children.forEach((child) => {
      if (child.material?.emissive) {
        child.material.emissive.copy(blended);
        child.material.emissiveIntensity = 0.55 + Math.sin(time * 5) * 0.22;
      }
    });
  }
}

// Dao dong lua va point light cam duoi noi.
function updateFire(time) {
  animated.fire.forEach(({ mesh, offset }) => {
    mesh.scale.y = 0.86 + Math.sin(time * 8 + offset) * 0.16;
    mesh.scale.x = 0.9 + Math.cos(time * 7 + offset) * 0.08;
    mesh.material.emissiveIntensity = 1.3 + Math.sin(time * 9 + offset) * 0.35;
  });
  animated.lights.fire.intensity = 1.7 + Math.sin(time * 9.2) * 0.45;
}

// Cap nhat khoi, bong bong va tia sang nho de scene co chuyen dong ma khong dung particle nang.
function updateSmokeAndBubbles(time) {
  animated.bubbles.forEach(({ mesh, base, offset, height }) => {
    const p = (time * 0.38 + offset) % 1;
    mesh.position.y = base.y + p * height;
    mesh.position.x = base.x + Math.sin(time * 2 + offset) * 0.06;
    mesh.position.z = base.z + Math.cos(time * 1.6 + offset) * 0.06;
    const s = 0.65 + p * 0.9;
    mesh.scale.setScalar(s);
    mesh.material.opacity = 0.75 * (1 - p);
  });

  animated.smoke.forEach(({ mesh, base, offset, height }) => {
    const p = (time * 0.16 + offset) % 1;
    mesh.position.y = base.y + p * height;
    mesh.position.x = base.x + Math.sin(time + offset) * 0.18;
    mesh.position.z = base.z + Math.cos(time * 0.8 + offset) * 0.12;
    const s = 0.75 + p * 1.4;
    mesh.scale.set(s, 0.55 + p * 0.7, s);
    mesh.material.opacity = 0.2 * (1 - p);
  });

  animated.sparkles.forEach(({ mesh, base, offset }) => {
    mesh.position.y = base.y + Math.sin(time * 2.8 + offset) * 0.12;
    mesh.material.opacity = 0.35 + Math.sin(time * 7 + offset) * 0.35;
  });
}

// Cap nhat dong tac tung nhan vat: meo khuay, cho do thuoc, vit viet, ech xep chai.
function updateCharacters(time) {
  updateBlinks(time);

  if (animated.cat.stirAction) {
    animated.cat.stirAction.rotation.y = Math.sin(time * 2.4) * 0.18;
    animated.cat.stirAction.rotation.z = -0.08 + Math.sin(time * 2.4 + 0.7) * 0.09;
    animated.cat.stirAction.position.x = 0.18 + Math.sin(time * 2.4) * 0.035;
    animated.cat.stirAction.position.z = 0.36 + Math.cos(time * 2.4) * 0.035;
  }
  if (animated.cat.group) {
    animated.cat.group.rotation.z = Math.sin(time * 2.4 + 0.5) * 0.025;
  }
  if (animated.cat.tailPivot) {
    animated.cat.tailPivot.rotation.z = Math.sin(time * 2.4) * 0.22;
  }
  if (animated.cat.bell) {
    animated.cat.bell.rotation.z = Math.sin(time * 3.1 + 0.7) * 0.35;
  }

  if (animated.dog.head) {
    animated.dog.head.rotation.x = Math.sin(time * 0.9) * 0.035 - 0.02;
    animated.dog.head.rotation.y = 0;
    animated.dog.head.rotation.z = 0;
  }
  if (animated.dog.group && animated.dog.rideCarpet && animated.dog.basePosition && animated.dog.carpetBasePosition) {
    const float = Math.sin(time * 1.45) * 0.07;
    animated.dog.group.position.y = animated.dog.basePosition.y + float;
    animated.dog.rideCarpet.position.y = animated.dog.carpetBasePosition.y + float;
    animated.dog.rideCarpet.rotation.z = Math.sin(time * 2.2) * 0.055;
    animated.dog.rideCarpet.rotation.x = Math.sin(time * 2.8) * 0.035;
  }
  if (animated.dog.pourArm) {
    const pour = (Math.sin(time * 1.25 - 1.1) + 1) / 2;
    animated.dog.pourArm.rotation.z = -0.2 - pour * 0.55;
    animated.dog.pourArm.rotation.y = pour * 0.25;
  }
  animated.dog.drops?.forEach((drop, i) => {
    const p = (time * 0.6 + i * 0.13) % 1;
    drop.visible = p > 0.35;
    drop.position.y = 0.65 - p * 0.65;
    drop.position.x = 0.5 - p * 0.75 + Math.sin(time * 4 + i) * 0.025;
    drop.position.z = 0.58 - p * 0.25;
    drop.material.opacity = 1 - p * 0.6;
  });

  if (animated.duck.chair) {
    animated.duck.chair.position.y = toWorld('ground', 0, 0.48, 0).y + Math.sin(time * 1.6) * 0.09;
    animated.duck.chair.rotation.z = Math.sin(time * 1.2) * 0.035;
  }
  if (animated.duck.head) {
    const glance = Math.sin(time * 1.05);
    animated.duck.head.rotation.y = glance > 0.55 ? -0.38 : Math.sin(time * 0.9) * 0.08;
    animated.duck.head.rotation.z = glance > 0.55 ? 0.12 : 0;
  }
  if (animated.duck.wing) {
    animated.duck.wing.rotation.z = -0.35 + Math.sin(time * 8.0) * 0.16;
    animated.duck.wing.rotation.x = Math.sin(time * 5.2) * 0.1;
  }

  if (animated.frog.group) {
    animated.frog.group.position.y = toWorld('second', 0, 0.3, 0).y + Math.sin(time * 1.7) * 0.045;
  }
  if (animated.frog.arm) {
    const phase = (time * 0.35) % 1;
    animated.frog.arm.rotation.z = -0.15 + Math.sin(phase * TAU) * 0.38;
    animated.frog.arm.position.y = 0.42 + Math.sin(phase * TAU) * 0.11;
  }
  if (animated.frog.pointArm) {
    animated.frog.pointArm.rotation.z = Math.sin(time * 1.4) * 0.28;
  }
  if (animated.frog.mouth) {
    const yawn = Math.max(0, Math.sin(time * 0.9 - 1.2));
    animated.frog.mouth.scale.y = 1 + yawn * 3.2;
    animated.frog.mouth.position.y = 0.48 - yawn * 0.025;
  }
}

function updateBlinks(time) {
  animated.blinks.forEach(({ group, period, offset, baseScaleY }) => {
    const local = (time + offset) % period;
    const closed = local < 0.12;
    const easing = closed ? Math.sin((local / 0.12) * Math.PI) : 0;
    group.scale.y = baseScaleY * (1 - easing * 0.88);
  });
}

// Hai tham bay len xuong nguoc pha va lac nhe.
function updateFlyingCarpets(time) {
  animated.carpets.forEach(({ group, yLow, yHigh, offset }, i) => {
    const wave = (Math.sin(time * 1.05 + offset) + 1) / 2;
    group.position.y = yLow + (yHigh - yLow) * wave;
    group.rotation.z = Math.sin(time * 2.2 + offset) * 0.07;
    group.rotation.x = Math.sin(time * 2.9 + offset) * 0.04;
    group.scale.z = 1 + Math.sin(time * 5.5 + i) * 0.025;
  });
}

// Note giay rung cho den luot, chim giay bay theo duong cong xuong bang tang ham.
function updateOrderNotes(time) {
  animated.notes.forEach(({ mesh, base, offset }, i) => {
    mesh.position.x = base.x + Math.sin(time * 7 + offset) * 0.012;
    mesh.position.y = base.y + Math.cos(time * 6 + offset) * 0.01;
    mesh.rotation.z = (i % 2 ? -0.05 : 0.06) + Math.sin(time * 6.5 + offset) * 0.035;
  });

  if (animated.bird) {
    const phase = (time * 0.12 + 0.08) % 1;
    const p = phase < 0.72 ? phase / 0.72 : 0;
    const point = animated.bird.curve.getPoint(p);
    animated.bird.group.position.copy(point);
    const tangent = animated.bird.curve.getTangent(Math.min(p + 0.01, 1));
    animated.bird.group.rotation.y = Math.atan2(tangent.x, tangent.z);
    animated.bird.group.rotation.z = Math.sin(time * 14) * 0.35;
    animated.bird.group.visible = phase < 0.72;
  }
}

// Banana-phone rung va tang glow theo nhip bao chuong.
function updateBananaPhones(time) {
  animated.bananas.forEach(({ group, offset }) => {
    const ring = Math.max(0, Math.sin(time * 1.55 + offset));
    const pulse = ring > 0.92 ? (ring - 0.92) / 0.08 : 0;
    group.rotation.z += Math.sin(time * 24 + offset) * 0.0015 * pulse;
    group.scale.multiplyScalar(1);
    if (group.userData.peelMaterial) {
      group.userData.peelMaterial.emissiveIntensity = 0.8 + pulse * 1.2 + Math.sin(time * 3 + offset) * 0.12;
    }
  });
}

// Flicker nhe cho nen, den potion showroom va rune.
function updateLights(time) {
  animated.lights.counter.intensity = 1.2 + Math.sin(time * 4.4) * 0.18;
  animated.lights.showroom.intensity = 1.45 + Math.sin(time * 1.8) * 0.2;
  animated.candles.forEach(({ mesh, offset }) => {
    mesh.scale.y = 0.85 + Math.sin(time * 8 + offset) * 0.16;
    mesh.material.emissiveIntensity = 1.3 + Math.sin(time * 8 + offset) * 0.3;
  });
  animated.runes.forEach(({ mesh, offset }) => {
    if (mesh.material?.emissiveIntensity !== undefined) {
      mesh.material.emissiveIntensity = 0.55 + Math.sin(time * 2.1 + offset) * 0.35;
    }
  });
  animated.portals.forEach(({ core, swirls, light, offset }) => {
    core.rotation.z = time * 0.65 + offset;
    core.material.opacity = 0.28 + Math.sin(time * 2.7 + offset) * 0.06;
    swirls.forEach((entry, i) => {
      entry.mesh.rotation.z = time * entry.speed + entry.offset;
      if (entry.sparkle) {
        const pulse = 0.78 + Math.sin(time * 4.1 + entry.offset) * 0.22;
        entry.mesh.scale.setScalar(pulse);
      } else {
        entry.mesh.material.opacity = 0.36 + Math.sin(time * 3.4 + i) * 0.13;
      }
    });
    light.intensity = 2.45 + Math.sin(time * 3.2 + offset) * 0.45;
  });
}

function handleResize() {
  state.camera.aspect = window.innerWidth / window.innerHeight;
  applyResponsiveCamera(false);
  state.camera.updateProjectionMatrix();
  state.renderer.setSize(window.innerWidth, window.innerHeight);
}

function applyResponsiveCamera(forcePosition) {
  const portrait = window.innerWidth / window.innerHeight < 0.75;
  state.camera.fov = portrait ? 108 : 50;
  state.controls.minDistance = 10;
  state.controls.maxDistance = portrait ? 28 : 22;
  state.controls.target.set(VIEW_TARGET.x, VIEW_TARGET.y, VIEW_TARGET.z);

  if (forcePosition || !state.userAdjustedCamera) {
    if (portrait) {
      state.camera.position.set(12.8, 7.2, 18);
    } else {
      state.camera.position.set(10.2, 5.8, 13.5);
    }
    state.camera.lookAt(VIEW_TARGET.x, VIEW_TARGET.y, VIEW_TARGET.z);
  }
}
