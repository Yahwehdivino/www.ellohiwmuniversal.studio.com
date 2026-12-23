import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { BRAND } from '../../config/brand';
import { buildEmblem3D } from './emblemGeometry';

export type FeaturedEmblemElementId =
  | 'imperial-crown'
  | 'golden-e-waves'
  | 'planet-earth'
  | 'upper-triangle';

interface EmblemElementDetail3DProps {
  elementId: FeaturedEmblemElementId;
  isolated: boolean;
  autoRotate: boolean;
  speedMultiplier?: number;
  rotationDirection?: 1 | -1;
  resetSignal: number;
}

const ISOLATED_FRAMING: Record<
  FeaturedEmblemElementId,
  { scale: number; camPos: THREE.Vector3; offsetY: number }
> = {
  'imperial-crown': {
    scale: 1.55,
    camPos: new THREE.Vector3(0.4, 0.75, 3.35),
    offsetY: -0.08,
  },
  'golden-e-waves': {
    scale: 1.48,
    camPos: new THREE.Vector3(0.35, 0.15, 3.25),
    offsetY: 0,
  },
  'planet-earth': {
    scale: 1.32,
    camPos: new THREE.Vector3(0.5, 0.35, 3.5),
    offsetY: 0,
  },
  'upper-triangle': {
    scale: 1.65,
    camPos: new THREE.Vector3(0.3, 0.25, 3.15),
    offsetY: -0.05,
  },
};

// Scratch vectors outside animation loop (zero GC churn)
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _layerTarget = new THREE.Vector3();
const _highlightGold = new THREE.Color(0x5a3a08);
const _sapphireHighlight = new THREE.Color(0x0b5ec9);
const _zeroColor = new THREE.Color(0x000000);
const _earthBase = new THREE.Color(0x031433);
const _earthGlow = new THREE.Color(0x0a397a);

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

export function EmblemElementDetail3D({
  elementId,
  isolated,
  autoRotate,
  speedMultiplier = 1,
  rotationDirection = 1,
  resetSignal,
}: EmblemElementDetail3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const elementIdRef = useRef<FeaturedEmblemElementId>(elementId);
  const isolatedRef = useRef<boolean>(isolated);
  const autoRotateRef = useRef<boolean>(autoRotate);
  const speedRef = useRef<number>(speedMultiplier);
  const dirRef = useRef<1 | -1>(rotationDirection);
  const isVisibleRef = useRef<boolean>(true);
  const transitionActiveRef = useRef<boolean>(true);
  const desiredCamPosRef = useRef<THREE.Vector3>(
    ISOLATED_FRAMING[elementId].camPos.clone()
  );
  const desiredCamTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const layerCameraLookupRef = useRef<
    Map<string, { cameraPosition: THREE.Vector3; cameraTarget: THREE.Vector3 }>
  >(new Map());

  const applyCameraFraming = (id: FeaturedEmblemElementId, isIso: boolean) => {
    if (isIso) {
      desiredCamPosRef.current.copy(ISOLATED_FRAMING[id].camPos);
      desiredCamTargetRef.current.set(0, 0, 0);
    } else {
      const rig = layerCameraLookupRef.current.get(id);
      if (rig) {
        desiredCamPosRef.current.copy(rig.cameraPosition);
        desiredCamTargetRef.current.copy(rig.cameraTarget);
      } else {
        desiredCamPosRef.current.set(0, 0.4, 6.2);
        desiredCamTargetRef.current.set(0, 0.25, 0);
      }
    }
    transitionActiveRef.current = true;
  };

  useEffect(() => {
    elementIdRef.current = elementId;
    isolatedRef.current = isolated;
    applyCameraFraming(elementId, isolated);
  }, [elementId, isolated]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    speedRef.current = speedMultiplier;
  }, [speedMultiplier]);

  useEffect(() => {
    dirRef.current = rotationDirection;
  }, [rotationDirection]);

  useEffect(() => {
    if (resetSignal === 0) return;
    applyCameraFraming(elementIdRef.current, isolatedRef.current);
  }, [resetSignal]);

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
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = false;

    const initW = container.clientWidth || 640;
    const initH = container.clientHeight || 420;
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x041330);
    scene.fog = new THREE.FogExp2(0x041330, 0.055);

    const camera = new THREE.PerspectiveCamera(40, initW / initH, 0.1, 60);
    camera.position.copy(ISOLATED_FRAMING[elementIdRef.current].camPos);

    // Studio PBR environment reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // High-contrast jewelry/studio 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0x9bd0ff, 0x061a40, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.4);
    keyLight.position.set(4.0, 5.5, 5.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x21a8f6, 1.55);
    rimLight.position.set(-4.5, 2.5, -4.5);
    scene.add(rimLight);

    const warmFront = new THREE.PointLight(0xffd86a, 1.4, 14, 1.5);
    warmFront.position.set(0, 0.8, 3.0);
    scene.add(warmFront);

    // Subtle golden inspection pedestal ring
    const ringGeo = new THREE.RingGeometry(1.55, 1.6, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd99a24,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
    });
    const pedestalRing = new THREE.Mesh(ringGeo, ringMat);
    pedestalRing.rotation.x = -Math.PI / 2;
    pedestalRing.position.y = -1.65;
    scene.add(pedestalRing);

    // Build reusable 8-layer 3D emblem
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const emblem = buildEmblem3D(maxAnisotropy, isSoftwareGl);
    emblem.root.position.set(0, 0, 0);
    scene.add(emblem.root);

    layerCameraLookupRef.current = new Map(
      Array.from(emblem.layers.entries()).map(([id, rig]) => [
        id,
        {
          cameraPosition: rig.cameraPosition.clone(),
          cameraTarget: rig.cameraTarget.clone(),
        },
      ])
    );

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.minDistance = 1.9;
    controls.maxDistance = 9.5;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.maxPolarAngle = Math.PI * 0.86;
    controls.update();

    const onControlStart = () => {
      transitionActiveRef.current = false;
    };
    controls.addEventListener('start', onControlStart);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width <= 0 || height <= 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resizeObserver.observe(container);

    // Pause WebGL render loop automatically when scrolled out of viewport
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const wasVisible = isVisibleRef.current;
        isVisibleRef.current = entry.isIntersecting;
        if (!wasVisible && entry.isIntersecting) {
          clock.getDelta();
          scheduleNext();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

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

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 85);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function scheduleNext() {
      if (disposed || !isVisibleRef.current) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    let smoothTurntableVel = 0;
    let smoothEarthVel = 0;

    const tick = () => {
      if (disposed || !isVisibleRef.current) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();
      const activeId = elementIdRef.current;
      const isIso = isolatedRef.current;
      const isoFrame = ISOLATED_FRAMING[activeId];

      // Silky-smooth inertial turntable & earth spin velocity damping
      const motionMul = prefersReducedMotion ? 0 : 1;
      const targetEarthVel = 0.28 * speedRef.current * dirRef.current * motionMul;
      const targetTurntableVel = autoRotateRef.current
        ? (isIso ? 0.44 : 0.22) * speedRef.current * dirRef.current * motionMul
        : 0;

      smoothEarthVel = THREE.MathUtils.damp(smoothEarthVel, targetEarthVel, 5, delta);
      smoothTurntableVel = THREE.MathUtils.damp(smoothTurntableVel, targetTurntableVel, 5, delta);

      emblem.earthMesh.rotation.y += delta * smoothEarthVel;
      emblem.root.rotation.y += delta * smoothTurntableVel;
      warmFront.position.x = Math.sin(elapsed * 0.7 * speedRef.current) * 1.4;

      // Position & isolate/reveal layers cleanly
      const desiredRootScale = isIso ? isoFrame.scale : 1;
      const nextScale = THREE.MathUtils.damp(emblem.root.scale.x, desiredRootScale, 6, delta);
      emblem.root.scale.setScalar(nextScale);
      emblem.root.position.y = THREE.MathUtils.damp(
        emblem.root.position.y,
        isIso ? isoFrame.offsetY + (prefersReducedMotion ? 0 : Math.sin(elapsed * 1.4) * 0.04) : 0.1,
        6,
        delta
      );

      pedestalRing.position.y = THREE.MathUtils.damp(
        pedestalRing.position.y,
        isIso ? -1.45 : -3.1,
        6,
        delta
      );

      emblem.layers.forEach((rig) => {
        const isSelected = rig.id === activeId;
        if (isIso) {
          rig.group.visible = isSelected;
          if (isSelected) {
            // Center the isolated sculptural piece cleanly around world origin
            _layerTarget.set(0, 0, 0);
            rig.group.position.x = THREE.MathUtils.damp(rig.group.position.x, _layerTarget.x, 8, delta);
            rig.group.position.y = THREE.MathUtils.damp(rig.group.position.y, _layerTarget.y, 8, delta);
            rig.group.position.z = THREE.MathUtils.damp(rig.group.position.z, _layerTarget.z, 8, delta);
          }
        } else {
          rig.group.visible = true;
          _layerTarget.copy(rig.basePosition).addScaledVector(rig.explodedOffset, 0.34);
          rig.group.position.x = THREE.MathUtils.damp(rig.group.position.x, _layerTarget.x, 7, delta);
          rig.group.position.y = THREE.MathUtils.damp(rig.group.position.y, _layerTarget.y, 7, delta);
          rig.group.position.z = THREE.MathUtils.damp(rig.group.position.z, _layerTarget.z, 7, delta);
        }

        // Studio emphasis on selected sculptural piece
        rig.highlightMaterials.forEach((mat) => {
          if (rig.id === 'planet-earth') {
            mat.emissive.copy(isSelected ? _earthGlow : _earthBase);
            mat.emissiveIntensity = THREE.MathUtils.damp(
              mat.emissiveIntensity,
              isSelected ? 0.42 : 0.16,
              7,
              delta
            );
          } else if (mat.color.getHex() === 0x0874d5) {
            mat.emissive.copy(isSelected ? _sapphireHighlight : _earthBase);
            mat.emissiveIntensity = THREE.MathUtils.damp(
              mat.emissiveIntensity,
              isSelected ? 0.78 : 0.22,
              7,
              delta
            );
          } else {
            mat.emissive.copy(isSelected ? _highlightGold : _zeroColor);
            mat.emissiveIntensity = THREE.MathUtils.damp(
              mat.emissiveIntensity,
              isSelected ? (isIso ? 0.28 : 0.52) : 0,
              7,
              delta
            );
          }
        });
      });

      // Smooth damped camera transition when switching element or mode
      if (transitionActiveRef.current) {
        _targetPos.copy(desiredCamPosRef.current);
        _targetLook.copy(desiredCamTargetRef.current);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 5.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 5.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 5.5, delta);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 5.5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 5.5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 5.5, delta);

        if (
          camera.position.distanceTo(_targetPos) < 0.04 &&
          controls.target.distanceTo(_targetLook) < 0.04
        ) {
          transitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);
      scheduleNext();
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      emblem.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#041330] p-6">
        <img
          src={BRAND.officialLogoPath}
          alt={`${BRAND.fullName} — ${BRAND.corporation}`}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain rounded-lg border border-[#D99A24]/45"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full relative select-none cursor-grab active:cursor-grabbing"
    />
  );
}
