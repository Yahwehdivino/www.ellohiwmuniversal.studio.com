import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { BRAND } from '../../config/brand';
import { buildEmblem3D } from './emblemGeometry';

interface EmblemScene3DProps {
  selectedLayerId: string | null;
  explodedAmount: number;
  resetSignal: number;
  focusRequestId: number;
  onSelectLayer: (layerId: string) => void;
}

const DEFAULT_CAMERA_POS = new THREE.Vector3(0, 0.45, 7.6);
const DEFAULT_CAMERA_TARGET = new THREE.Vector3(0, 0.25, 0);

// Pre-allocated scratch helpers outside the render loop (zero GC churn)
const _pointer = new THREE.Vector2();
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _layerTarget = new THREE.Vector3();
const _highlightColor = new THREE.Color(0x5a3a08);
const _sapphireHighlight = new THREE.Color(0x0b5ec9);
const _zeroColor = new THREE.Color(0x000000);
const _earthBaseEmissive = new THREE.Color(0x031433);
const _earthHighlight = new THREE.Color(0x0a397a);
const _beamColor = new THREE.Color(0xffd86a);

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

export function EmblemScene3D({
  selectedLayerId,
  explodedAmount,
  resetSignal,
  focusRequestId,
  onSelectLayer,
}: EmblemScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Store reactive React props in refs so WebGL never tears down on UI state changes
  const selectedLayerRef = useRef<string | null>(selectedLayerId);
  const explodedRef = useRef<number>(explodedAmount);
  const onSelectRef = useRef(onSelectLayer);
  const cameraTransitionActiveRef = useRef<boolean>(false);
  const desiredCamPosRef = useRef<THREE.Vector3>(DEFAULT_CAMERA_POS.clone());
  const desiredCamTargetRef = useRef<THREE.Vector3>(DEFAULT_CAMERA_TARGET.clone());
  const requestRenderRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    selectedLayerRef.current = selectedLayerId;
    requestRenderRef.current();
  }, [selectedLayerId]);

  useEffect(() => {
    explodedRef.current = explodedAmount;
    requestRenderRef.current();
  }, [explodedAmount]);

  useEffect(() => {
    onSelectRef.current = onSelectLayer;
  }, [onSelectLayer]);

  // Trigger camera reset when resetSignal increments
  useEffect(() => {
    if (resetSignal === 0) return;
    desiredCamPosRef.current.copy(DEFAULT_CAMERA_POS);
    desiredCamTargetRef.current.copy(DEFAULT_CAMERA_TARGET);
    cameraTransitionActiveRef.current = true;
    requestRenderRef.current();
  }, [resetSignal]);

  // Trigger camera focus onto selected layer when explicitly requested
  const layerRigLookupRef = useRef<
    Map<string, { cameraPosition: THREE.Vector3; cameraTarget: THREE.Vector3 }>
  >(new Map());

  useEffect(() => {
    if (focusRequestId === 0 || !selectedLayerId) return;
    const rig = layerRigLookupRef.current.get(selectedLayerId);
    if (!rig) return;
    desiredCamPosRef.current.copy(rig.cameraPosition);
    desiredCamTargetRef.current.copy(rig.cameraTarget);
    cameraTransitionActiveRef.current = true;
    requestRenderRef.current();
  }, [focusRequestId, selectedLayerId]);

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
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initialW = container.clientWidth || 800;
    const initialH = container.clientHeight || 520;
    renderer.setSize(initialW, initialH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x051535);
    scene.fog = new THREE.FogExp2(0x051535, 0.045);

    const camera = new THREE.PerspectiveCamera(42, initialW / initialH, 0.1, 100);
    camera.position.copy(DEFAULT_CAMERA_POS);

    // Mandatory studio environment reflection via RoomEnvironment on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced 3-Point Warm/Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0x8bc5ff, 0x061a40, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0d4, 2.2);
    keyLight.position.set(4.5, 6.5, 6.5);
    keyLight.castShadow = !isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      keyLight.shadow.camera.left = -5;
      keyLight.shadow.camera.right = 5;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x21a8f6, 1.35);
    rimLight.position.set(-5.5, 3.0, -5.0);
    scene.add(rimLight);

    const warmAccent = new THREE.PointLight(0xffd86a, 1.4, 16, 1.5);
    warmAccent.position.set(0, 1.2, 3.2);
    scene.add(warmAccent);

    // Build 8-layer composite procedural 3D emblem
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const emblem = buildEmblem3D(maxAnisotropy, isSoftwareGl);
    scene.add(emblem.root);

    layerRigLookupRef.current = new Map(
      Array.from(emblem.layers.entries()).map(([id, rig]) => [
        id,
        {
          cameraPosition: rig.cameraPosition.clone(),
          cameraTarget: rig.cameraTarget.clone(),
        },
      ])
    );

    // Subtle deep-sapphire orbital floor grid ring for spatial depth
    const floorRingGeo = new THREE.RingGeometry(2.6, 2.66, 72);
    const floorRingMat = new THREE.MeshBasicMaterial({
      color: 0xd99a24,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -3.22;
    scene.add(floorRing);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.8;
    controls.maxDistance = 12.5;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.maxPolarAngle = Math.PI * 0.84;
    controls.target.copy(DEFAULT_CAMERA_TARGET);
    controls.update();

    // Cancel scripted camera transition immediately when user interacts
    const onControlStart = () => {
      cameraTransitionActiveRef.current = false;
    };
    controls.addEventListener('start', onControlStart);

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for direct click/hover inspection on 3D symbolic layers
    const raycaster = new THREE.Raycaster();
    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastHoverCheck = 0;

    const updatePointer = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (event: PointerEvent) => {
      pointerDownX = event.clientX;
      pointerDownY = event.clientY;
    };

    const onPointerUp = (event: PointerEvent) => {
      const dx = event.clientX - pointerDownX;
      const dy = event.clientY - pointerDownY;
      if (dx * dx + dy * dy > 36) return; // Ignore drag orbits
      updatePointer(event);
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(emblem.clickTargets, true);
      if (hits.length > 0) {
        const layerId = hits[0].object.userData.layerId as string | undefined;
        if (layerId) {
          onSelectRef.current(layerId);
        }
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 60) return;
      lastHoverCheck = now;
      updatePointer(event);
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(emblem.clickTargets, true);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    // WebGL context loss safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // ResizeObserver for smooth responsive modal layout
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

    // Animation loop with software WebGL fenceSync pacing & smooth exponential damping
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
        frameId = window.setTimeout(cb, 80);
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
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      // Gentle earth rotation & subtle living presence (respecting reduced motion)
      if (!prefersReducedMotion) {
        emblem.earthMesh.rotation.y += delta * 0.22;
        emblem.root.position.y = 0.25 + Math.sin(elapsed * 1.1) * 0.04;
      }

      // Smooth exponential damping for exploded-view layer separation & highlight emphasis
      const explode = explodedRef.current;
      const activeId = selectedLayerRef.current;
      emblem.layers.forEach((rig) => {
        _layerTarget
          .copy(rig.basePosition)
          .addScaledVector(rig.explodedOffset, explode);
        rig.group.position.x = THREE.MathUtils.damp(rig.group.position.x, _layerTarget.x, 7, delta);
        rig.group.position.y = THREE.MathUtils.damp(rig.group.position.y, _layerTarget.y, 7, delta);
        rig.group.position.z = THREE.MathUtils.damp(rig.group.position.z, _layerTarget.z, 7, delta);

        const isSelected = activeId === rig.id;
        rig.highlightMaterials.forEach((mat) => {
          if (rig.id === 'central-light-beam') {
            mat.emissive.copy(_beamColor);
            mat.emissiveIntensity = THREE.MathUtils.damp(
              mat.emissiveIntensity,
              isSelected ? 2.4 : 1.1,
              8,
              delta
            );
            mat.opacity = THREE.MathUtils.damp(mat.opacity, isSelected ? 0.72 : 0.36, 8, delta);
          } else if (rig.id === 'planet-earth') {
            mat.emissive.copy(isSelected ? _earthHighlight : _earthBaseEmissive);
            mat.emissiveIntensity = THREE.MathUtils.damp(
              mat.emissiveIntensity,
              isSelected ? 0.5 : 0.18,
              8,
              delta
            );
          } else if (mat.color.getHex() === 0x0874d5) {
            mat.emissive.copy(isSelected ? _sapphireHighlight : _earthBaseEmissive);
            mat.emissiveIntensity = THREE.MathUtils.damp(
              mat.emissiveIntensity,
              isSelected ? 0.85 : 0.25,
              8,
              delta
            );
          } else {
            mat.emissive.copy(isSelected ? _highlightColor : _zeroColor);
            mat.emissiveIntensity = THREE.MathUtils.damp(
              mat.emissiveIntensity,
              isSelected ? 0.55 : 0,
              8,
              delta
            );
          }
        });
      });

      // Smooth damped camera framing when user selects a preset or clicks reset
      if (cameraTransitionActiveRef.current) {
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
          cameraTransitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    requestRenderRef.current = () => {
      // Loop is active; state refs are read directly on the next frame
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      emblem.dispose();
      floorRingGeo.dispose();
      floorRingMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#051535] p-8">
        <img
          src={BRAND.officialLogoPath}
          alt={`${BRAND.fullName} — ${BRAND.corporation}`}
          referrerPolicy="no-referrer"
          className="max-h-full max-w-full object-contain rounded-xl border border-[#D99A24]/45"
        />
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full relative select-none" />;
}
