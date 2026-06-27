// Module src/props/shop.js: cac ham duoc tach tu main.js de de bao tri.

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
