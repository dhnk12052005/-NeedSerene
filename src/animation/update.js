// Module src/animation/update.js: cac ham duoc tach tu main.js de de bao tri.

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


// Cap nhat blinks trong moi frame animation.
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
