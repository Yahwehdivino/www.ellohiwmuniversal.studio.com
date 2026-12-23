import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';
import { buildEmblem3D } from './emblemGeometry';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 243, 200, 1)');
  grad.addColorStop(0.3, 'rgba(255, 216, 106, 0.75)');
  grad.addColorStop(0.65, 'rgba(33, 168, 246, 0.28)');
  grad.addColorStop(1, 'rgba(6, 26, 64, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDiamondSparkleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;
  
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.25, 'rgba(255, 230, 140, 0.85)');
  grad.addColorStop(0.6, 'rgba(217, 154, 36, 0.25)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Sharp star flare spikes
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, 4); ctx.lineTo(cx, size - 4);
  ctx.moveTo(4, cy); ctx.lineTo(size - 4, cy);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRadialMaskTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.18,
    size / 2,
    size / 2,
    size * 0.5
  );
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.68, '#d8d8d8');
  grad.addColorStop(0.88, '#404040');
  grad.addColorStop(1, '#000000');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

// Pre-allocated scratch helpers outside animation loop
const _layerTarget = new THREE.Vector3();
const _darkBg = new THREE.Color(0x04122d);
const _kaiBg = new THREE.Color(0x021c16);
const _lightBg = new THREE.Color(0xebe6d6);
const _currentBg = new THREE.Color(0x021c16);

export function EmblemBackdrop5D() {
  const { theme, brandAssets, backdrop3D } = useApp();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const themeRef = useRef(theme);
  const backdrop3DRef = useRef(backdrop3D);
  const logoSrc = brandAssets.primaryLogoUrl || BRAND.officialLogoPath;
  const logoSrcRef = useRef(logoSrc);
  const updateLogoTextureRef = useRef<(url: string) => void>(() => undefined);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    backdrop3DRef.current = backdrop3D;
  }, [backdrop3D]);

  useEffect(() => {
    logoSrcRef.current = logoSrc;
    updateLogoTextureRef.current(logoSrc);
  }, [logoSrc]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
        stencil: false,
        depth: true,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = false;

    const initW = window.innerWidth || 1280;
    const initH = window.innerHeight || 720;
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialTheme = themeRef.current;
    const initBgColor = initialTheme === 'kai' ? _kaiBg : initialTheme === 'dark' ? _darkBg : _lightBg;
    _currentBg.copy(initBgColor);
    scene.background = _currentBg.clone();
    scene.fog = new THREE.FogExp2(_currentBg.getHex(), 0.032);

    const camera = new THREE.PerspectiveCamera(44, initW / initH, 0.1, 80);
    camera.position.set(0, 0.35, 8.6);

    // Studio PBR environment for crisp metallic gold & sapphire specular reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced multi-dimensional lighting
    const hemiLight = new THREE.HemisphereLight(0x9bd0ff, 0x061a40, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.15);
    keyLight.position.set(4.5, 6.2, 7.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x21a8f6, 1.7);
    rimLight.position.set(-6.0, 2.8, -5.0);
    scene.add(rimLight);

    const warmOrbitLight = new THREE.PointLight(0xffd86a, 1.8, 24, 1.4);
    warmOrbitLight.position.set(0, 1.4, 4.5);
    scene.add(warmOrbitLight);

    // Master 5D Stage Group (tilts with pointer & shifts with scroll)
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // 1. Official Unaltered Emblem Figure Plane embedded in deep 3D space
    const alphaMaskTex = createRadialMaskTexture();
    const logoPlaneGeo = new THREE.PlaneGeometry(7.8, 7.8);
    const logoPlaneMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      alphaMap: alphaMaskTex,
      transparent: true,
      opacity: themeRef.current === 'light' ? 0.24 : 0.38,
      depthWrite: false,
    });
    const logoPlane = new THREE.Mesh(logoPlaneGeo, logoPlaneMat);
    logoPlane.position.set(0, 0.15, -2.5);
    stageGroup.add(logoPlane);

    const texLoader = new THREE.TextureLoader();
    texLoader.setCrossOrigin('anonymous');
    let currentLogoTex: THREE.Texture | null = null;
    const loadLogoTex = (url: string) => {
      texLoader.load(
        url,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
          if (currentLogoTex) currentLogoTex.dispose();
          currentLogoTex = tex;
          logoPlaneMat.map = tex;
          logoPlaneMat.needsUpdate = true;
        },
        undefined,
        () => {
          // Keep clean atmospheric space if texture fails to load
        }
      );
    };
    loadLogoTex(logoSrcRef.current);
    updateLogoTextureRef.current = loadLogoTex;

    // 2. Sculptural 3D Procedural Emblem floating in foreground parallax depth
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 6);
    const emblem = buildEmblem3D(maxAnisotropy, isSoftwareGl);
    emblem.root.scale.setScalar(1.06);
    emblem.root.position.set(0, 0.25, 0.25);
    stageGroup.add(emblem.root);

    // 3. Dimensional 5D Orbital Rings (tilted multi-axis golden/luminous-blue halos)
    const ring1Geo = new THREE.TorusGeometry(3.45, 0.018, 12, 96);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xd99a24,
      emissive: 0x8a5510,
      emissiveIntensity: 0.45,
      metalness: 0.9,
      roughness: 0.2,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.12, 0);
    stageGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(4.2, 0.014, 12, 96);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x21a8f6,
      emissive: 0x0874d5,
      emissiveIntensity: 0.55,
      metalness: 0.65,
      roughness: 0.25,
      transparent: true,
      opacity: 0.42,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.32, Math.PI * 0.25, 0.2);
    stageGroup.add(ring2);

    // 4. Spatial Depth Golden & Sapphire Field Motes (Primary Atmospheric Dust)
    const particleCount = isSoftwareGl ? 120 : 280;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const radius = 3.5 + Math.random() * 8.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      positions[i * 3] = Math.cos(theta) * Math.cos(phi) * radius;
      positions[i * 3 + 1] = Math.sin(phi) * radius * 0.85;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10.0 - 1.0;
      speeds[i] = 0.4 + Math.random() * 1.6;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleTex = createSoftParticleTexture();
    const particlesMat = new THREE.PointsMaterial({
      map: particleTex,
      size: 0.24,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    stageGroup.add(particles);

    // 5. Additional High-End Diamond Sparkle Field (Shimmering Crystalline Motes)
    const sparkleCount = isSoftwareGl ? 45 : 95;
    const sparklePos = new Float32Array(sparkleCount * 3);
    const sparkleScales = new Float32Array(sparkleCount);
    for (let i = 0; i < sparkleCount; i++) {
      const radius = 2.2 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.8;
      sparklePos[i * 3] = Math.cos(theta) * Math.cos(phi) * radius;
      sparklePos[i * 3 + 1] = Math.sin(phi) * radius;
      sparklePos[i * 3 + 2] = (Math.random() - 0.5) * 6.0;
      sparkleScales[i] = 0.5 + Math.random() * 1.5;
    }
    const sparklesGeo = new THREE.BufferGeometry();
    sparklesGeo.setAttribute('position', new THREE.BufferAttribute(sparklePos, 3));
    const sparkleTex = createDiamondSparkleTexture();
    const sparklesMat = new THREE.PointsMaterial({
      map: sparkleTex,
      size: 0.32,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sparkles = new THREE.Points(sparklesGeo, sparklesMat);
    stageGroup.add(sparkles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Track 5D Scroll Progress & Pointer Parallax
    let targetPointerX = 0;
    let targetPointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let targetScrollRatio = 0;
    let smoothScrollRatio = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    updateScroll();

    const onPointerMove = (e: PointerEvent) => {
      targetPointerX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetPointerY = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    };

    const onResize = () => {
      const w = window.innerWidth || 1280;
      const h = window.innerHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let disposed = false;
    let frameId = 0;
    const clock = new THREE.Clock();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Smoothed kinetic state (phase-accumulated so speed/direction changes never snap)
    let animPhase = 0;
    let orbitAngle = 0;
    let smoothSpeed = backdrop3DRef.current.rotationMode === 'paused' ? 0 : backdrop3DRef.current.speedMultiplier;
    let smoothDir: number = backdrop3DRef.current.rotationDirection;
    let smoothDepth = backdrop3DRef.current.depthExpansion;
    let smoothTilt = backdrop3DRef.current.tiltIntensity;
    let smoothOrbitWeight = backdrop3DRef.current.rotationMode === 'orbit' ? 1 : 0;
    let smoothHarmonicWeight = backdrop3DRef.current.rotationMode === 'harmonic' ? 1 : 0;
    let smoothTiltModeWeight = backdrop3DRef.current.rotationMode === 'tilt' ? 1 : 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 90);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const isDark = themeRef.current === 'dark';
      const cfg = backdrop3DRef.current;

      // Smoothly transition backdrop color & logo visibility between KAI, dark, and light themes
      const desiredBg = theme === 'kai' ? _kaiBg : theme === 'dark' ? _darkBg : _lightBg;
      _currentBg.lerp(desiredBg, Math.min(1, delta * 5));
      (scene.background as THREE.Color).copy(_currentBg);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(_currentBg);
      }
      logoPlaneMat.opacity = THREE.MathUtils.damp(
        logoPlaneMat.opacity,
        theme === 'light' ? 0.24 : 0.38,
        5,
        delta
      );
      particlesMat.opacity = THREE.MathUtils.damp(
        particlesMat.opacity,
        theme === 'light' ? 0.28 : 0.82,
        5,
        delta
      );
      sparklesMat.opacity = THREE.MathUtils.damp(
        sparklesMat.opacity,
        theme === 'light' ? 0.35 : 0.95,
        5,
        delta
      );

      // Smooth 5D scroll, pointer response, and user animation controls
      smoothPointerX = THREE.MathUtils.damp(smoothPointerX, targetPointerX, 4.5, delta);
      smoothPointerY = THREE.MathUtils.damp(smoothPointerY, targetPointerY, 4.5, delta);
      smoothScrollRatio = THREE.MathUtils.damp(smoothScrollRatio, targetScrollRatio, 4.2, delta);

      const targetSpeed = cfg.rotationMode === 'paused' ? 0 : cfg.speedMultiplier;
      smoothSpeed = THREE.MathUtils.damp(smoothSpeed, targetSpeed, 4.5, delta);
      smoothDir = THREE.MathUtils.damp(smoothDir, cfg.rotationDirection, 4.5, delta);
      smoothDepth = THREE.MathUtils.damp(smoothDepth, cfg.depthExpansion, 5, delta);
      smoothTilt = THREE.MathUtils.damp(smoothTilt, cfg.tiltIntensity, 5, delta);
      smoothOrbitWeight = THREE.MathUtils.damp(
        smoothOrbitWeight,
        cfg.rotationMode === 'orbit' ? 1 : 0,
        4.5,
        delta
      );
      smoothHarmonicWeight = THREE.MathUtils.damp(
        smoothHarmonicWeight,
        cfg.rotationMode === 'harmonic' ? 1 : 0,
        4.5,
        delta
      );
      smoothTiltModeWeight = THREE.MathUtils.damp(
        smoothTiltModeWeight,
        cfg.rotationMode === 'tilt' ? 1 : 0,
        4.5,
        delta
      );

      const motionScale = prefersReducedMotion ? 0.15 : 1;
      const effectiveDt = delta * smoothSpeed * smoothDir * motionScale;
      animPhase += effectiveDt;

      // Accumulate continuous 360 orbital angle when in 'orbit' mode, gently decay back when exiting
      if (smoothOrbitWeight > 0.02) {
        orbitAngle += effectiveDt * 0.48 * smoothOrbitWeight;
      } else {
        const wrapped = ((orbitAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const shortest = wrapped > Math.PI ? wrapped - Math.PI * 2 : wrapped;
        orbitAngle = THREE.MathUtils.damp(shortest, 0, 3.8, delta);
      }

      // Dimension 4 + 5: Scroll choreography + pointer parallax + breathing spatial depth
      const scrollWave = Math.sin(smoothScrollRatio * Math.PI * 2);
      const scrollExplode = 0.04 + Math.sin(smoothScrollRatio * Math.PI) * 0.28 + smoothDepth * 0.48;
      const parallaxFactor = (0.45 + smoothTilt * 0.95 + smoothTiltModeWeight * 0.45) * motionScale;

      emblem.earthMesh.rotation.y += delta * 0.26 * smoothSpeed * smoothDir * motionScale;
      emblem.root.position.y =
        0.25 +
        Math.sin(animPhase * 0.9) * 0.09 * motionScale -
        smoothScrollRatio * 0.22;
      emblem.root.position.x =
        Math.sin(smoothScrollRatio * Math.PI * 1.5) * 0.58 * motionScale;

      const harmonicYaw =
        (Math.sin(animPhase * 0.42) * 0.16 + Math.sin(animPhase * 0.84) * 0.05) *
        smoothHarmonicWeight *
        motionScale;
      const tiltModeYaw = Math.sin(animPhase * 0.25) * 0.08 * smoothTiltModeWeight * motionScale;

      emblem.root.rotation.y =
        orbitAngle +
        harmonicYaw +
        tiltModeYaw +
        smoothPointerX * 0.34 * parallaxFactor +
        scrollWave * 0.38 * motionScale;
      emblem.root.rotation.x =
        smoothPointerY * 0.18 * parallaxFactor +
        Math.cos(animPhase * 0.55) * 0.045 * smoothHarmonicWeight * motionScale +
        (smoothScrollRatio - 0.5) * 0.14 * motionScale;
      emblem.root.rotation.z =
        -smoothPointerX * 0.055 * parallaxFactor +
        Math.sin(animPhase * 0.38) * 0.025 * smoothHarmonicWeight * motionScale;

      // Living central light beam shimmer
      const beamMat = emblem.lightBeamMesh.material as THREE.MeshPhysicalMaterial;
      if (beamMat && typeof beamMat.emissiveIntensity === 'number') {
        beamMat.emissiveIntensity = 1.05 + Math.sin(animPhase * 1.35) * 0.35;
      }

      // Official logo plane tracks inverse depth for genuine stereographic 5D parallax
      logoPlane.position.x = -smoothPointerX * 0.34 * parallaxFactor;
      logoPlane.position.y = 0.15 + smoothPointerY * 0.24 * parallaxFactor;
      logoPlane.rotation.y = smoothPointerX * 0.09 * parallaxFactor;
      logoPlane.rotation.x = -smoothPointerY * 0.07 * parallaxFactor;
      const logoScale =
        1 + Math.sin(animPhase * 0.65) * 0.028 * motionScale + smoothScrollRatio * 0.08;
      logoPlane.scale.setScalar(logoScale);

      // Smoothly expand/breathe the 8 symbolic 3D layers with staggered harmonic offsets
      let layerIdx = 0;
      emblem.layers.forEach((rig) => {
        const harmonicPulse = Math.sin(animPhase * 0.85 + layerIdx * 0.42) * 0.07 * smoothDepth;
        _layerTarget
          .copy(rig.basePosition)
          .addScaledVector(rig.explodedOffset, (scrollExplode + harmonicPulse) * motionScale);
        rig.group.position.x = THREE.MathUtils.damp(rig.group.position.x, _layerTarget.x, 5, delta);
        rig.group.position.y = THREE.MathUtils.damp(rig.group.position.y, _layerTarget.y, 5, delta);
        rig.group.position.z = THREE.MathUtils.damp(rig.group.position.z, _layerTarget.z, 5, delta);
        layerIdx += 1;
      });

      // Multi-axis orbital rings & golden atmosphere drift synchronized with speed & direction
      ring1.rotation.z += delta * 0.22 * smoothSpeed * smoothDir * motionScale;
      ring1.rotation.x =
        Math.PI * 0.38 +
        smoothPointerY * 0.18 * parallaxFactor +
        Math.sin(animPhase * 0.5) * 0.06 * motionScale;
      ring2.rotation.z -= delta * 0.16 * smoothSpeed * smoothDir * motionScale;
      ring2.rotation.y =
        Math.PI * 0.25 +
        smoothPointerX * 0.24 * parallaxFactor +
        Math.cos(animPhase * 0.45) * 0.06 * motionScale;

      particles.rotation.y += delta * 0.055 * smoothSpeed * smoothDir * motionScale;
      particles.rotation.x = smoothScrollRatio * 0.35 * motionScale;

      sparkles.rotation.y -= delta * 0.075 * smoothSpeed * smoothDir * motionScale;
      sparkles.rotation.z = Math.sin(animPhase * 0.4) * 0.08 * motionScale;

      // Living warm golden orbit light sweeping across emblem bevels
      warmOrbitLight.position.x = Math.cos(animPhase * 0.7) * 3.9;
      warmOrbitLight.position.y = 1.2 + Math.sin(animPhase * 0.9) * 1.45;

      // Subtle camera depth zoom as visitor journeys through the page
      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        smoothPointerX * 0.48 * parallaxFactor,
        4,
        delta
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        0.35 - smoothPointerY * 0.32 * parallaxFactor,
        4,
        delta
      );
      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        8.4 - Math.sin(smoothScrollRatio * Math.PI) * 0.9 * motionScale,
        4,
        delta
      );
      camera.lookAt(0, 0.15, 0);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      emblem.dispose();
      logoPlaneGeo.dispose();
      logoPlaneMat.dispose();
      alphaMaskTex.dispose();
      if (currentLogoTex) currentLogoTex.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      particleTex.dispose();
      sparklesGeo.dispose();
      sparklesMat.dispose();
      sparkleTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F7F4E8] dark:bg-[#04122d] flex items-center justify-center"
      >
        <img
          src={logoSrc}
          alt=""
          referrerPolicy="no-referrer"
          className="w-[min(92vmin,880px)] h-[min(92vmin,880px)] object-contain opacity-25 dark:opacity-35 select-none"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    />
  );
}
