// Hang so, state va cac danh sach animation dung chung cho toan bo scene.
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


// Khoi tao renderer, camera, OrbitControls, tao group lon va goi cac ham dung scene.
