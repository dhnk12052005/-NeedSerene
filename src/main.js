// Module src/main.js: cac ham duoc tach tu main.js de de bao tri.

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


// Gom cac nhan vat chinh vao charactersGroup de de quan ly/animate.
function createCharacters() {
  createManulCat();
  createBerneseDog();
  createDuck();
  createPacmanFrog();
}

// Tao mot phong da cat mat truoc: san, tuong sau, tuong ben va vien gach.
// Co the tat rieng vach trai/phai de view khong bi che nhu ban sketch.


// Cap nhat camera va renderer khi kich thuoc man hinh thay doi.
function handleResize() {
  state.camera.aspect = window.innerWidth / window.innerHeight;
  applyResponsiveCamera(false);
  state.camera.updateProjectionMatrix();
  state.renderer.setSize(window.innerWidth, window.innerHeight);
}


// Dat lai camera cho desktop/mobile khi nguoi dung chua tu xoay canh.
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
