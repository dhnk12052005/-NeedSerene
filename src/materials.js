// Module src/materials.js: cac ham duoc tach tu main.js de de bao tri.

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
