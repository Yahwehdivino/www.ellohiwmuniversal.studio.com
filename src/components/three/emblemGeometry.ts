import * as THREE from 'three';

export interface EmblemLayerRig {
  id: string;
  group: THREE.Group;
  basePosition: THREE.Vector3;
  explodedOffset: THREE.Vector3;
  cameraPosition: THREE.Vector3;
  cameraTarget: THREE.Vector3;
  highlightMaterials: THREE.MeshPhysicalMaterial[];
}

export interface BuiltEmblem3D {
  root: THREE.Group;
  layers: Map<string, EmblemLayerRig>;
  earthMesh: THREE.Mesh;
  lightBeamMesh: THREE.Mesh;
  clickTargets: THREE.Object3D[];
  dispose: () => void;
}

function createEarthTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Deep ocean gradient using mandatory brand blues
    const ocean = ctx.createLinearGradient(0, 0, 0, canvas.height);
    ocean.addColorStop(0, '#061A40');
    ocean.addColorStop(0.25, '#06489A');
    ocean.addColorStop(0.55, '#0874D5');
    ocean.addColorStop(0.82, '#06489A');
    ocean.addColorStop(1, '#061A40');
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle luminous blue ocean currents
    ctx.fillStyle = 'rgba(33, 168, 246, 0.28)';
    for (let i = 0; i < 14; i++) {
      ctx.beginPath();
      ctx.ellipse(
        (i * 89) % 1024,
        120 + ((i * 57) % 270),
        90 + (i % 3) * 35,
        24 + (i % 2) * 14,
        (i % 4) * 0.25,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    // Stylized continents (Americas centered on front + Europe/Africa/Asia) in Terrestrial Green (#487A35)
    const drawContinent = (points: [number, number][], fill: string, stroke: string) => {
      ctx.beginPath();
      points.forEach(([x, y], idx) => {
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    };

    // North America (facing front hemisphere around u=0.5 -> x=512)
    drawContinent(
      [
        [370, 95],
        [455, 82],
        [520, 118],
        [505, 175],
        [462, 222],
        [442, 248],
        [418, 232],
        [388, 178],
        [355, 138],
      ],
      '#487A35',
      'rgba(33, 168, 246, 0.55)'
    );

    // South America
    drawContinent(
      [
        [466, 260],
        [525, 272],
        [558, 326],
        [534, 396],
        [496, 444],
        [475, 412],
        [472, 344],
        [454, 294],
      ],
      '#487A35',
      'rgba(33, 168, 246, 0.55)'
    );

    // Europe & Africa
    drawContinent(
      [
        [670, 108],
        [755, 98],
        [782, 165],
        [756, 222],
        [790, 280],
        [762, 385],
        [715, 412],
        [682, 325],
        [658, 236],
        [662, 165],
      ],
      '#3F6E2E',
      'rgba(33, 168, 246, 0.4)'
    );

    // Eurasia & Oceania
    drawContinent(
      [
        [795, 105],
        [945, 112],
        [975, 195],
        [910, 248],
        [832, 238],
        [790, 178],
      ],
      '#487A35',
      'rgba(33, 168, 246, 0.35)'
    );

    // Subtle high-altitude diamond-white atmospheric cloud ribbons
    ctx.strokeStyle = 'rgba(247, 244, 232, 0.36)';
    ctx.lineCap = 'round';
    for (let c = 0; c < 18; c++) {
      ctx.lineWidth = 6 + (c % 3) * 4;
      ctx.beginPath();
      const y = 70 + ((c * 39) % 370);
      const x = (c * 113) % 920;
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 70, y - 16, x + 145, y + 6);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function createHebrewTriangleTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const bg = ctx.createRadialGradient(256, 260, 20, 256, 260, 240);
    bg.addColorStop(0, '#132D63');
    bg.addColorStop(0.65, '#061A40');
    bg.addColorStop(1, '#041028');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // Golden inner triangle accent
    ctx.strokeStyle = '#D99A24';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(256, 54);
    ctx.lineTo(458, 434);
    ctx.lineTo(54, 434);
    ctx.closePath();
    ctx.stroke();

    // Hebrew inscription יהוה in bright imperial gold
    ctx.fillStyle = '#FFD86A';
    ctx.font = '700 104px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(255, 216, 106, 0.55)';
    ctx.shadowBlur = 16;
    ctx.fillText('יהוה', 256, 318);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createCorporatePlaqueTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 0, 384);
    bg.addColorStop(0, '#072252');
    bg.addColorStop(1, '#041330');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 384);

    // Outer imperial gold double hairline
    ctx.strokeStyle = '#D99A24';
    ctx.lineWidth = 5;
    ctx.strokeRect(18, 18, 988, 348);

    ctx.fillStyle = '#FFD86A';
    ctx.font = '600 34px Cinzel, Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('JOURNEY', 512, 92);

    const goldGrad = ctx.createLinearGradient(220, 120, 800, 215);
    goldGrad.addColorStop(0, '#D99A24');
    goldGrad.addColorStop(0.5, '#FFD86A');
    goldGrad.addColorStop(1, '#D99A24');
    ctx.fillStyle = goldGrad;
    ctx.font = '700 88px Cinzel, Georgia, serif';
    ctx.fillText('ELLOHIWM®', 512, 188);

    ctx.fillStyle = '#F7F4E8';
    ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('UNIVERSAL ESSENCE CORPORATION', 512, 256);

    ctx.strokeStyle = 'rgba(217, 154, 36, 0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(220, 286);
    ctx.lineTo(804, 286);
    ctx.stroke();

    ctx.fillStyle = '#C9CCD0';
    ctx.font = '500 22px Cinzel, Georgia, serif';
    ctx.fillText('IDEAS QUE TRANSCIENDEN  ·  IDEAS THAT TRANSCEND', 512, 330);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
    grad.addColorStop(0, 'rgba(2, 8, 24, 0.65)');
    grad.addColorStop(0.5, 'rgba(4, 15, 40, 0.28)');
    grad.addColorStop(1, 'rgba(6, 26, 64, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createFeatherGeometry(length: number, width: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -width * 0.35);
  shape.quadraticCurveTo(length * 0.52, -width * 0.55, length, 0);
  shape.quadraticCurveTo(length * 0.52, width * 0.55, 0, width * 0.35);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geo.translate(0, 0, -0.03);
  return geo;
}

function createGoldenEGeometry(): THREE.Group {
  const group = new THREE.Group();
  const extrudeOpts: THREE.ExtrudeGeometryOptions = {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 3,
    curveSegments: 14,
  };

  // Sculpted classical serif E backbone + top & bottom arms
  const spine = new THREE.Shape();
  spine.moveTo(-0.56, -0.68);
  spine.lineTo(0.56, -0.68);
  spine.lineTo(0.62, -0.46);
  spine.lineTo(-0.24, -0.46);
  spine.lineTo(-0.24, 0.46);
  spine.lineTo(0.6, 0.46);
  spine.lineTo(0.54, 0.68);
  spine.lineTo(-0.56, 0.68);
  spine.lineTo(-0.56, 0.54);
  spine.lineTo(-0.44, 0.5);
  spine.lineTo(-0.44, -0.5);
  spine.lineTo(-0.56, -0.54);
  spine.closePath();

  const spineGeo = new THREE.ExtrudeGeometry(spine, extrudeOpts);
  spineGeo.translate(0, 0, -0.07);
  group.add(new THREE.Mesh(spineGeo));

  // Upper flowing wave ribbon across the center of the "E"
  const waveTop = new THREE.Shape();
  waveTop.moveTo(-0.74, -0.02);
  waveTop.bezierCurveTo(-0.34, 0.24, 0.14, 0.18, 0.68, -0.04);
  waveTop.lineTo(0.62, -0.14);
  waveTop.bezierCurveTo(0.14, 0.04, -0.32, 0.09, -0.7, -0.1);
  waveTop.closePath();

  const waveTopGeo = new THREE.ExtrudeGeometry(waveTop, {
    ...extrudeOpts,
    depth: 0.16,
  });
  waveTopGeo.translate(0, 0.06, -0.06);
  group.add(new THREE.Mesh(waveTopGeo));

  // Lower parallel flowing wave ribbon
  const waveBottom = new THREE.Shape();
  waveBottom.moveTo(-0.68, -0.16);
  waveBottom.bezierCurveTo(-0.26, 0.08, 0.18, 0.02, 0.64, -0.18);
  waveBottom.lineTo(0.56, -0.26);
  waveBottom.bezierCurveTo(0.16, -0.1, -0.24, -0.05, -0.62, -0.23);
  waveBottom.closePath();

  const waveBottomGeo = new THREE.ExtrudeGeometry(waveBottom, {
    ...extrudeOpts,
    depth: 0.15,
  });
  waveBottomGeo.translate(0, -0.02, -0.05);
  group.add(new THREE.Mesh(waveBottomGeo));

  return group;
}

function tagLayerRecursive(obj: THREE.Object3D, layerId: string) {
  obj.userData.layerId = layerId;
  obj.traverse((child) => {
    child.userData.layerId = layerId;
  });
}

export function buildEmblem3D(
  maxAnisotropy: number,
  isSoftwareGl: boolean
): BuiltEmblem3D {
  const root = new THREE.Group();
  const layers = new Map<string, EmblemLayerRig>();
  const clickTargets: THREE.Object3D[] = [];
  const disposableGeometries: THREE.BufferGeometry[] = [];
  const disposableMaterials: THREE.Material[] = [];
  const disposableTextures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposableGeometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposableMaterials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    disposableTextures.push(t);
    return t;
  };

  // Shared factory for distinct PBR finishes (varied metalness/roughness >= 0.25 across adjacent parts)
  const makeGoldMat = (colorHex = 0xd99a24, roughness = 0.22) =>
    trackMat(
      new THREE.MeshPhysicalMaterial({
        color: colorHex,
        metalness: 0.94,
        roughness,
        clearcoat: 0.4,
        clearcoatRoughness: 0.18,
        anisotropy: isSoftwareGl ? 0 : 0.65,
        emissive: new THREE.Color(0x000000),
        emissiveIntensity: 0,
      })
    );

  const makeSilverMat = (roughness = 0.28) =>
    trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xc9ccd0,
        metalness: 0.92,
        roughness,
        clearcoat: 0.25,
        anisotropy: isSoftwareGl ? 0 : 0.55,
        emissive: new THREE.Color(0x000000),
        emissiveIntensity: 0,
      })
    );

  // ── 1. UPPER TRIANGLE WITH HEBREW INSCRIPTION ──────────────────────────────
  const triGroup = new THREE.Group();
  const triGoldMat = makeGoldMat(0xffd86a, 0.2);
  const triTex = trackTex(createHebrewTriangleTexture(maxAnisotropy));
  const triFaceMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: triTex,
      metalness: 0.15,
      roughness: 0.52,
      clearcoat: 0.6,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0,
    })
  );

  // Outer beveled triangle frame
  const outerTriShape = new THREE.Shape();
  outerTriShape.moveTo(0, 0.72);
  outerTriShape.lineTo(0.68, -0.44);
  outerTriShape.lineTo(-0.68, -0.44);
  outerTriShape.closePath();

  const innerHole = new THREE.Path();
  innerHole.moveTo(0, 0.54);
  innerHole.lineTo(0.52, -0.34);
  innerHole.lineTo(-0.52, -0.34);
  innerHole.closePath();
  outerTriShape.holes.push(innerHole);

  const triFrameGeo = trackGeo(
    new THREE.ExtrudeGeometry(outerTriShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 2,
    })
  );
  triFrameGeo.translate(0, 0, -0.08);
  const triFrameMesh = new THREE.Mesh(triFrameGeo, triGoldMat);
  triFrameMesh.castShadow = !isSoftwareGl;
  triGroup.add(triFrameMesh);

  // Inner triangular plaque with Hebrew inscription UV-mapped cleanly
  const plaqueGeo = trackGeo(new THREE.BufferGeometry());
  const plaqueVerts = new Float32Array([
    0, 0.56, 0.04,
    -0.54, -0.35, 0.04,
    0.54, -0.35, 0.04,
  ]);
  const plaqueUvs = new Float32Array([
    0.5, 0.9,
    0.1, 0.14,
    0.9, 0.14,
  ]);
  plaqueGeo.setAttribute('position', new THREE.BufferAttribute(plaqueVerts, 3));
  plaqueGeo.setAttribute('uv', new THREE.BufferAttribute(plaqueUvs, 2));
  plaqueGeo.computeVertexNormals();
  const plaqueFront = new THREE.Mesh(plaqueGeo, triFaceMat);
  triGroup.add(plaqueFront);

  const plaqueBack = new THREE.Mesh(plaqueGeo, triFaceMat);
  plaqueBack.rotation.y = Math.PI;
  triGroup.add(plaqueBack);

  // Subtle golden radiant halo behind upper triangle
  const haloGeo = trackGeo(new THREE.TorusGeometry(0.95, 0.018, 12, 64, Math.PI * 1.15));
  const haloMesh = new THREE.Mesh(haloGeo, triGoldMat);
  haloMesh.rotation.z = -Math.PI * 0.075;
  haloMesh.position.set(0, -0.32, -0.14);
  triGroup.add(haloMesh);

  const triBase = new THREE.Vector3(0, 2.52, 0);
  triGroup.position.copy(triBase);
  tagLayerRecursive(triGroup, 'upper-triangle');
  root.add(triGroup);
  clickTargets.push(triGroup);
  layers.set('upper-triangle', {
    id: 'upper-triangle',
    group: triGroup,
    basePosition: triBase,
    explodedOffset: new THREE.Vector3(0, 1.05, 0.35),
    cameraPosition: new THREE.Vector3(0, 2.85, 3.35),
    cameraTarget: new THREE.Vector3(0, 2.52, 0),
    highlightMaterials: [triGoldMat, triFaceMat],
  });

  // ── 2. GOLDEN CROWN WITH BLUE SAPPHIRES ────────────────────────────────────
  const crownGroup = new THREE.Group();
  const crownGoldMat = makeGoldMat(0xd99a24, 0.2);
  const sapphireMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x0874d5,
      metalness: 0.08,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      ior: 1.77,
      emissive: new THREE.Color(0x06489a),
      emissiveIntensity: 0.25,
    })
  );
  const crownDiamondMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xf7f4e8,
      metalness: 0.1,
      roughness: 0.06,
      clearcoat: 1.0,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0,
    })
  );

  // Crown base band (LatheGeometry)
  const bandPts = [
    new THREE.Vector2(0.76, 0),
    new THREE.Vector2(0.84, 0.06),
    new THREE.Vector2(0.88, 0.24),
    new THREE.Vector2(0.8, 0.3),
    new THREE.Vector2(0.74, 0.24),
    new THREE.Vector2(0.74, 0.04),
  ];
  const crownBandGeo = trackGeo(new THREE.LatheGeometry(bandPts, 36));
  const crownBand = new THREE.Mesh(crownBandGeo, crownGoldMat);
  crownBand.castShadow = !isSoftwareGl;
  crownGroup.add(crownBand);

  // 7 sculpted crown points + arches around the rim
  const spireGeo = trackGeo(new THREE.ConeGeometry(0.11, 0.44, 6));
  const finialGeo = trackGeo(new THREE.SphereGeometry(0.06, 12, 12));
  const gemGeo = trackGeo(new THREE.OctahedronGeometry(0.11, 0));

  for (let i = 0; i < 7; i++) {
    const angle = ((i - 3) / 3) * (Math.PI * 0.42);
    const isCenter = i === 3;
    const x = Math.sin(angle) * 0.8;
    const z = Math.cos(angle) * 0.34 - 0.1;

    const spire = new THREE.Mesh(spireGeo, crownGoldMat);
    spire.position.set(x, isCenter ? 0.56 : 0.46, z);
    spire.scale.set(isCenter ? 1.3 : 0.9, isCenter ? 1.3 : 1.0, 0.85);
    spire.rotation.z = -angle * 0.35;
    crownGroup.add(spire);

    const finial = new THREE.Mesh(finialGeo, crownGoldMat);
    finial.position.set(x * 1.06, isCenter ? 0.82 : 0.68, z);
    crownGroup.add(finial);

    // Blue sapphires on center & side arches
    if (isCenter || i === 1 || i === 5) {
      const gem = new THREE.Mesh(gemGeo, sapphireMat);
      gem.position.set(x, isCenter ? 0.42 : 0.34, z + 0.14);
      gem.scale.set(isCenter ? 1.25 : 0.85, isCenter ? 1.55 : 1.1, 0.7);
      crownGroup.add(gem);
    }
  }

  // Front sapphire centerpiece & small diamonds on band
  const frontBandGem = new THREE.Mesh(gemGeo, sapphireMat);
  frontBandGem.position.set(0, 0.14, 0.84);
  frontBandGem.scale.set(0.85, 1.05, 0.6);
  crownGroup.add(frontBandGem);

  const tinyDiamondGeo = trackGeo(new THREE.OctahedronGeometry(0.045, 0));
  for (let d = -4; d <= 4; d++) {
    if (d === 0) continue;
    const ang = d * 0.22;
    const bead = new THREE.Mesh(tinyDiamondGeo, crownDiamondMat);
    bead.position.set(Math.sin(ang) * 0.86, 0.14, Math.cos(ang) * 0.86);
    crownGroup.add(bead);
  }

  const crownBase = new THREE.Vector3(0, 1.48, 0.04);
  crownGroup.position.copy(crownBase);
  tagLayerRecursive(crownGroup, 'imperial-crown');
  root.add(crownGroup);
  clickTargets.push(crownGroup);
  layers.set('imperial-crown', {
    id: 'imperial-crown',
    group: crownGroup,
    basePosition: crownBase,
    explodedOffset: new THREE.Vector3(0, 0.68, 0.55),
    cameraPosition: new THREE.Vector3(0.45, 2.05, 3.45),
    cameraTarget: new THREE.Vector3(0, 1.75, 0.08),
    highlightMaterials: [crownGoldMat, sapphireMat],
  });

  // ── 3. GOLDEN AND SILVER WINGS ─────────────────────────────────────────────
  const wingsGroup = new THREE.Group();
  const wingGoldMat = makeGoldMat(0xd99a24, 0.2);
  const wingSilverMat = makeSilverMat(0.28);

  const buildSingleWing = (side: -1 | 1) => {
    const wing = new THREE.Group();

    // Primary outer golden feathers (8 sweeping tiered plumes)
    for (let i = 0; i < 8; i++) {
      const t = i / 7;
      const length = 1.95 - t * 0.72;
      const width = 0.24 - t * 0.05;
      const featherGeo = trackGeo(createFeatherGeometry(length, width));
      const mesh = new THREE.Mesh(featherGeo, i % 3 === 1 ? wingSilverMat : wingGoldMat);
      const angle = 0.92 - t * 1.48;
      mesh.position.set(side * 1.28, 0.35 - t * 0.92, -0.18 - i * 0.015);
      mesh.rotation.z = side === 1 ? angle : Math.PI - angle;
      mesh.rotation.y = side * (-0.18 + t * 0.08);
      mesh.castShadow = !isSoftwareGl;
      wing.add(mesh);
    }

    // Secondary inner silver/gold layered feathers (6 shorter plumes)
    for (let j = 0; j < 6; j++) {
      const t = j / 5;
      const length = 1.25 - t * 0.42;
      const width = 0.2 - t * 0.04;
      const featherGeo = trackGeo(createFeatherGeometry(length, width));
      const mesh = new THREE.Mesh(featherGeo, j % 2 === 0 ? wingSilverMat : wingGoldMat);
      const angle = 0.65 - t * 1.15;
      mesh.position.set(side * 1.2, 0.22 - t * 0.68, -0.05 - j * 0.012);
      mesh.rotation.z = side === 1 ? angle : Math.PI - angle;
      mesh.rotation.y = side * -0.12;
      wing.add(mesh);
    }

    return wing;
  };

  wingsGroup.add(buildSingleWing(-1));
  wingsGroup.add(buildSingleWing(1));

  const wingsBase = new THREE.Vector3(0, 0.2, -0.12);
  wingsGroup.position.copy(wingsBase);
  tagLayerRecursive(wingsGroup, 'golden-silver-wings');
  root.add(wingsGroup);
  clickTargets.push(wingsGroup);
  layers.set('golden-silver-wings', {
    id: 'golden-silver-wings',
    group: wingsGroup,
    basePosition: wingsBase,
    explodedOffset: new THREE.Vector3(0, 0.05, -0.95),
    cameraPosition: new THREE.Vector3(2.85, 0.75, 5.45),
    cameraTarget: new THREE.Vector3(0, 0.25, -0.1),
    highlightMaterials: [wingGoldMat, wingSilverMat],
  });

  // ── 4. GOLDEN RING WITH BRILLIANT DIAMOND STONES ───────────────────────────
  const ringGroup = new THREE.Group();
  const ringGoldMat = makeGoldMat(0xc98a1c, 0.22);
  const ringDarkGoldMat = makeGoldMat(0x8a5510, 0.38);
  const diamondMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xf7f4e8,
      metalness: 0.06,
      roughness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 2.4,
      emissive: new THREE.Color(0x222018),
      emissiveIntensity: 0.15,
    })
  );

  const outerRingGeo = trackGeo(new THREE.TorusGeometry(1.42, 0.14, 24, 72));
  const outerRing = new THREE.Mesh(outerRingGeo, ringGoldMat);
  outerRing.castShadow = !isSoftwareGl;
  ringGroup.add(outerRing);

  const innerBezelGeo = trackGeo(new THREE.TorusGeometry(1.22, 0.065, 16, 64));
  const innerBezel = new THREE.Mesh(innerBezelGeo, ringDarkGoldMat);
  ringGroup.add(innerBezel);

  // 32 instanced faceted brilliant-cut diamonds set around the golden ring
  const diamondCount = 32;
  const stoneGeo = trackGeo(new THREE.OctahedronGeometry(0.082, 0));
  const diamondInstanced = new THREE.InstancedMesh(stoneGeo, diamondMat, diamondCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < diamondCount; i++) {
    const theta = (i / diamondCount) * Math.PI * 2;
    dummy.position.set(Math.cos(theta) * 1.35, Math.sin(theta) * 1.35, 0.11);
    dummy.rotation.set(0, 0, theta);
    dummy.scale.set(1, 1, 0.72);
    dummy.updateMatrix();
    diamondInstanced.setMatrixAt(i, dummy.matrix);
  }
  diamondInstanced.instanceMatrix.needsUpdate = true;
  diamondInstanced.computeBoundingSphere();
  ringGroup.add(diamondInstanced);

  const ringBase = new THREE.Vector3(0, 0.15, 0);
  ringGroup.position.copy(ringBase);
  tagLayerRecursive(ringGroup, 'diamond-ring');
  root.add(ringGroup);
  clickTargets.push(ringGroup);
  layers.set('diamond-ring', {
    id: 'diamond-ring',
    group: ringGroup,
    basePosition: ringBase,
    explodedOffset: new THREE.Vector3(0, 0, 0.45),
    cameraPosition: new THREE.Vector3(-1.85, 0.55, 4.15),
    cameraTarget: new THREE.Vector3(0.25, 0.15, 0.1),
    highlightMaterials: [ringGoldMat, diamondMat],
  });

  // ── 5. PLANET EARTH ────────────────────────────────────────────────────────
  const earthGroup = new THREE.Group();
  const earthTex = trackTex(createEarthTexture(maxAnisotropy));
  const earthMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: earthTex,
      metalness: 0.06,
      roughness: 0.46,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
      emissive: new THREE.Color(0x031433),
      emissiveIntensity: 0.2,
    })
  );
  const earthGeo = trackGeo(new THREE.SphereGeometry(1.06, 48, 36));
  const earthMesh = new THREE.Mesh(earthGeo, earthMat);
  earthMesh.rotation.y = -Math.PI * 0.52;
  earthMesh.castShadow = !isSoftwareGl;
  earthMesh.receiveShadow = !isSoftwareGl;
  earthGroup.add(earthMesh);

  // Subtle luminous atmospheric shell
  const atmoGeo = trackGeo(new THREE.SphereGeometry(1.12, 36, 28));
  const atmoMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x21a8f6,
      transparent: true,
      opacity: 0.14,
      roughness: 0.2,
      metalness: 0,
      depthWrite: false,
      side: THREE.FrontSide,
    })
  );
  const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
  atmoMesh.renderOrder = 3;
  earthGroup.add(atmoMesh);

  const earthBase = new THREE.Vector3(0, 0.15, 0);
  earthGroup.position.copy(earthBase);
  tagLayerRecursive(earthGroup, 'planet-earth');
  root.add(earthGroup);
  clickTargets.push(earthGroup);
  layers.set('planet-earth', {
    id: 'planet-earth',
    group: earthGroup,
    basePosition: earthBase,
    explodedOffset: new THREE.Vector3(0, 0, -0.15),
    cameraPosition: new THREE.Vector3(-1.55, 0.35, 3.65),
    cameraTarget: new THREE.Vector3(0, 0.15, 0),
    highlightMaterials: [earthMat],
  });

  // ── 6. GOLDEN "E" WITH FLOWING WAVES ───────────────────────────────────────
  const letterGroup = new THREE.Group();
  const letterGoldMat = makeGoldMat(0xffd86a, 0.16);
  const letterStructure = createGoldenEGeometry();
  letterStructure.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      trackGeo(child.geometry);
      child.material = letterGoldMat;
      child.castShadow = !isSoftwareGl;
    }
  });
  letterGroup.add(letterStructure);

  const letterBase = new THREE.Vector3(0, 0.15, 1.18);
  letterGroup.position.copy(letterBase);
  tagLayerRecursive(letterGroup, 'golden-e-waves');
  root.add(letterGroup);
  clickTargets.push(letterGroup);
  layers.set('golden-e-waves', {
    id: 'golden-e-waves',
    group: letterGroup,
    basePosition: letterBase,
    explodedOffset: new THREE.Vector3(0, 0, 1.35),
    cameraPosition: new THREE.Vector3(0.65, 0.25, 3.85),
    cameraTarget: new THREE.Vector3(0, 0.15, 1.15),
    highlightMaterials: [letterGoldMat],
  });

  // ── 7. CENTRAL VERTICAL LIGHT BEAM ─────────────────────────────────────────
  const beamGroup = new THREE.Group();
  const beamCoreMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xffd86a,
      emissive: new THREE.Color(0xffd86a),
      emissiveIntensity: 1.4,
      transparent: true,
      opacity: 0.42,
      roughness: 0.1,
      metalness: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  const beamOuterMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xf7f4e8,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );

  const beamCoreGeo = trackGeo(new THREE.CylinderGeometry(0.055, 0.055, 4.95, 16, 1, true));
  const lightBeamMesh = new THREE.Mesh(beamCoreGeo, beamCoreMat);
  lightBeamMesh.renderOrder = 5;
  beamGroup.add(lightBeamMesh);

  const beamOuterGeo = trackGeo(new THREE.CylinderGeometry(0.14, 0.18, 4.8, 16, 1, true));
  const beamOuterMesh = new THREE.Mesh(beamOuterGeo, beamOuterMat);
  beamOuterMesh.renderOrder = 4;
  beamGroup.add(beamOuterMesh);

  // Invisible wider raycast proxy for effortless selection
  const beamProxyGeo = trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 4.6, 8));
  const beamProxyMat = trackMat(new THREE.MeshBasicMaterial({ visible: false }));
  const beamProxy = new THREE.Mesh(beamProxyGeo, beamProxyMat);
  beamGroup.add(beamProxy);

  const beamBase = new THREE.Vector3(0, 0.6, 0.05);
  beamGroup.position.copy(beamBase);
  tagLayerRecursive(beamGroup, 'central-light-beam');
  root.add(beamGroup);
  clickTargets.push(beamGroup);
  layers.set('central-light-beam', {
    id: 'central-light-beam',
    group: beamGroup,
    basePosition: beamBase,
    explodedOffset: new THREE.Vector3(0, 0, -0.55),
    cameraPosition: new THREE.Vector3(1.25, 0.55, 5.2),
    cameraTarget: new THREE.Vector3(0, 0.55, 0),
    highlightMaterials: [beamCoreMat],
  });

  // ── 8. SILVER PEDESTAL & CORPORATE SIGNATURE PLAQUE ────────────────────────
  const sigGroup = new THREE.Group();
  const pedestalSilverMat = makeSilverMat(0.24);
  const pedestalGoldTrimMat = makeGoldMat(0xd99a24, 0.24);
  const plaqueTex = trackTex(createCorporatePlaqueTexture(maxAnisotropy));
  const plaqueMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: plaqueTex,
      metalness: 0.2,
      roughness: 0.45,
      clearcoat: 0.4,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0,
    })
  );

  // Turned metallic silver chalice base beneath the golden ring
  const chalicePts = [
    new THREE.Vector2(0.01, -0.55),
    new THREE.Vector2(0.72, -0.55),
    new THREE.Vector2(0.56, -0.42),
    new THREE.Vector2(0.32, -0.22),
    new THREE.Vector2(0.66, 0.12),
    new THREE.Vector2(0.78, 0.2),
    new THREE.Vector2(0.01, 0.2),
  ];
  const chaliceGeo = trackGeo(new THREE.LatheGeometry(chalicePts, 40));
  const chaliceMesh = new THREE.Mesh(chaliceGeo, pedestalSilverMat);
  chaliceMesh.castShadow = !isSoftwareGl;
  chaliceMesh.receiveShadow = !isSoftwareGl;
  sigGroup.add(chaliceMesh);

  // Sculpted corporate name plaque at the base
  const plaqueBoxGeo = trackGeo(new THREE.BoxGeometry(3.2, 1.15, 0.12));
  const plaqueMaterials = [
    pedestalGoldTrimMat,
    pedestalGoldTrimMat,
    pedestalGoldTrimMat,
    pedestalGoldTrimMat,
    plaqueMat,
    pedestalGoldTrimMat,
  ];
  const plaqueMesh = new THREE.Mesh(plaqueBoxGeo, plaqueMaterials);
  plaqueMesh.position.set(0, -1.28, 0.22);
  plaqueMesh.castShadow = !isSoftwareGl;
  sigGroup.add(plaqueMesh);

  // Soft radial contact shadow plane directly beneath the plinth
  const shadowTex = trackTex(createContactShadowTexture());
  const shadowPlaneGeo = trackGeo(new THREE.PlaneGeometry(5.6, 5.6));
  const shadowPlaneMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    })
  );
  const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, -2.02, 0);
  sigGroup.add(shadowPlane);

  const sigBase = new THREE.Vector3(0, -1.48, 0);
  sigGroup.position.copy(sigBase);
  tagLayerRecursive(sigGroup, 'corporate-signature');
  root.add(sigGroup);
  clickTargets.push(sigGroup);
  layers.set('corporate-signature', {
    id: 'corporate-signature',
    group: sigGroup,
    basePosition: sigBase,
    explodedOffset: new THREE.Vector3(0, -0.68, 0.35),
    cameraPosition: new THREE.Vector3(0, -1.85, 4.35),
    cameraTarget: new THREE.Vector3(0, -2.25, 0.15),
    highlightMaterials: [pedestalSilverMat, pedestalGoldTrimMat, plaqueMat],
  });

  // Shift entire emblem slightly up so visual center sits cleanly above bottom control dock
  root.position.y = 0.25;

  const dispose = () => {
    disposableGeometries.forEach((g) => g.dispose());
    disposableMaterials.forEach((m) => m.dispose());
    disposableTextures.forEach((t) => t.dispose());
  };

  return {
    root,
    layers,
    earthMesh,
    lightBeamMesh,
    clickTargets,
    dispose,
  };
}
