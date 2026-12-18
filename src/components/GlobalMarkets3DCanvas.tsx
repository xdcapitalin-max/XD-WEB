import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { BusinessCategory } from '../utils/finance';
import { getMarketCameraPreset, latLonToSphereXYZ } from '../utils/scroll3d';

interface GlobalMarkets3DCanvasProps {
  category: BusinessCategory;
}

interface CapitalHubSpec {
  city: string;
  lat: number;
  lon: number;
  color: number;
  ring: number;
}

const CAPITAL_HUBS: CapitalHubSpec[] = [
  { city: 'Mumbai', lat: 19.07, lon: 72.87, color: 0xc89b3c, ring: 0 },
  { city: 'Singapore', lat: 1.35, lon: 103.82, color: 0x059669, ring: 0 },
  { city: 'Tokyo', lat: 35.67, lon: 139.65, color: 0x18181b, ring: 0 },
  { city: 'London', lat: 51.5, lon: -0.12, color: 0xc89b3c, ring: 1 },
  { city: 'Zurich', lat: 47.37, lon: 8.54, color: 0xb45309, ring: 1 },
  { city: 'Frankfurt', lat: 50.11, lon: 8.68, color: 0x18181b, ring: 1 },
  { city: 'Riyadh', lat: 24.71, lon: 46.67, color: 0x059669, ring: 2 },
  { city: 'New York', lat: 40.71, lon: -74.0, color: 0xc89b3c, ring: 2 },
];

const ARC_PAIRS: Array<[number, number]> = [
  [0, 1], // Mumbai -> Singapore
  [0, 3], // Mumbai -> London
  [1, 2], // Singapore -> Tokyo
  [3, 4], // London -> Zurich
  [0, 6], // Mumbai -> Riyadh
  [3, 7], // London -> NY
];

// Reusable module-scope math objects (zero per-frame allocations)
const _v0 = new THREE.Vector3();
const _v1 = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _dummy = new THREE.Object3D();

function createGlobeSurfaceTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.5, '#f1f1f4');
    grad.addColorStop(1, '#e2e2e7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle longitude/latitude grid
    ctx.strokeStyle = 'rgba(24, 24, 27, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Crisp graphite financial corridor dot matrix across continents
    ctx.fillStyle = 'rgba(24, 24, 27, 0.44)';
    const patches = [
      { cx: 290, cy: 170, rx: 88, ry: 56 }, // North America
      { cx: 515, cy: 150, rx: 66, ry: 44 }, // Europe / Nordics
      { cx: 618, cy: 205, rx: 52, ry: 40 }, // Middle East
      { cx: 775, cy: 215, rx: 95, ry: 68 }, // Asia Pacific
      { cx: 345, cy: 325, rx: 46, ry: 62 }, // South America
    ];
    for (const p of patches) {
      for (let gx = -p.rx; gx <= p.rx; gx += 12) {
        for (let gy = -p.ry; gy <= p.ry; gy += 12) {
          const norm = (gx * gx) / (p.rx * p.rx) + (gy * gy) / (p.ry * p.ry);
          if (norm <= 1) {
            ctx.beginPath();
            ctx.arc(p.cx + gx, p.cy + gy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAniso);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

export function GlobalMarkets3DCanvas({
  category,
}: GlobalMarkets3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const preset = getMarketCameraPreset(category);

  const presetRef = useRef(preset);
  presetRef.current = preset;

  const dragStateRef = useRef({
    dragging: false,
    lastX: 0,
    lastY: 0,
    yawOffset: 0,
    pitchOffset: 0,
  });

  const scrollProgressRef = useRef(0);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Sync scroll position of the 3D stage container for Apple-style scroll-driven spin & tilt
  useEffect(() => {
    const updateScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const center = rect.top + rect.height / 2;
      const normalized = (vh * 0.5 - center) / vh; // -1 below -> 0 center -> +1 above
      scrollProgressRef.current = THREE.MathUtils.clamp(normalized, -1.2, 1.2);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const mountEl = containerRef.current;
    if (!mountEl) return;

    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const isCompactMobile =
      window.matchMedia?.('(pointer: coarse)').matches ||
      window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl && !isCompactMobile,
        alpha: true,
        powerPreference: isCompactMobile ? 'default' : 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : isCompactMobile
        ? Math.min(window.devicePixelRatio || 1, 1.35)
        : Math.min(window.devicePixelRatio || 1, 1.75)
    );
    renderer.shadowMap.enabled = !isSoftwareGl && !isCompactMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initWidth = mountEl.clientWidth || 640;
    const initHeight = mountEl.clientHeight || 400;
    renderer.setSize(initWidth, initHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf8f8fa, 0.022);

    const camera = new THREE.PerspectiveCamera(
      40,
      initWidth / Math.max(initHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.25, 7.35);

    // Studio environment map for metallic & physical reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Crisp architectural daylight rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd4d4d8, 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.1);
    keyLight.position.set(5, 6, 5);
    keyLight.castShadow = !isSoftwareGl;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe4e4e7, 1.55);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Root assembly
    const globeAssembly = new THREE.Group();
    scene.add(globeAssembly);

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];

    const maxAniso = isCompactMobile
      ? Math.min(2, renderer.capabilities.getMaxAnisotropy())
      : renderer.capabilities.getMaxAnisotropy();
    const globeTexture = createGlobeSurfaceTexture(maxAniso);
    disposableTextures.push(globeTexture);

    // 1. Primary Globe Core (pearl alabaster & graphite sphere)
    const sphereGeo = new THREE.SphereGeometry(
      1.55,
      isCompactMobile ? 32 : 48,
      isCompactMobile ? 24 : 36
    );
    disposableGeometries.push(sphereGeo);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      map: globeTexture,
      color: 0xffffff,
      metalness: 0.18,
      roughness: 0.36,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
    });
    disposableMaterials.push(sphereMat);
    const globeCore = new THREE.Mesh(sphereGeo, sphereMat);
    globeAssembly.add(globeCore);

    // 2. Subtle outer champagne-silver atmospheric shell
    const haloGeo = new THREE.SphereGeometry(1.63, 36, 24);
    disposableGeometries.push(haloGeo);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
      depthWrite: false,
    });
    disposableMaterials.push(haloMat);
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    globeAssembly.add(haloMesh);

    // 3. Meridian brushed graphite lattice rings
    const meridianGeo = new THREE.TorusGeometry(1.57, 0.009, 10, 84);
    disposableGeometries.push(meridianGeo);
    const meridianMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      metalness: 0.85,
      roughness: 0.26,
      transparent: true,
      opacity: 0.36,
    });
    disposableMaterials.push(meridianMat);

    for (let i = 0; i < 3; i++) {
      const meridian = new THREE.Mesh(meridianGeo, meridianMat);
      meridian.rotation.y = (i * Math.PI) / 3;
      globeAssembly.add(meridian);
    }

    // 4. Three Tilted Orbital Discipline Rings (Champagne Gold, Obsidian, Emerald)
    const ringSpecs = [
      {
        radius: 2.15,
        tube: 0.022,
        tiltX: 0.42,
        tiltZ: -0.25,
        color: 0xc89b3c,
        speed: 0.24,
      },
      {
        radius: 2.38,
        tube: 0.018,
        tiltX: -0.52,
        tiltZ: 0.34,
        color: 0x18181b,
        speed: -0.18,
      },
      {
        radius: 2.6,
        tube: 0.016,
        tiltX: 0.16,
        tiltZ: 0.62,
        color: 0x059669,
        speed: 0.14,
      },
    ];

    const orbitalRings: Array<{
      group: THREE.Group;
      material: THREE.MeshPhysicalMaterial;
      speed: number;
    }> = [];

    const satelliteGeo = new THREE.OctahedronGeometry(0.065, 0);
    disposableGeometries.push(satelliteGeo);

    ringSpecs.forEach((spec) => {
      const ringGroup = new THREE.Group();
      ringGroup.rotation.set(spec.tiltX, 0, spec.tiltZ);

      const ringGeo = new THREE.TorusGeometry(
        spec.radius,
        spec.tube,
        isCompactMobile ? 10 : 16,
        isCompactMobile ? 56 : 96
      );
      disposableGeometries.push(ringGeo);

      const ringMat = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.42,
        metalness: 0.7,
        roughness: 0.22,
        clearcoat: 0.9,
      });
      disposableMaterials.push(ringMat);

      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      ringGroup.add(ringMesh);

      // Orbiting metallic node satellite on each ring
      const satMesh = new THREE.Mesh(satelliteGeo, ringMat);
      satMesh.position.set(spec.radius, 0, 0);
      ringGroup.add(satMesh);

      globeAssembly.add(ringGroup);
      orbitalRings.push({ group: ringGroup, material: ringMat, speed: spec.speed });
    });

    // 5. Composite Multi-Part Regional Capital Hubs (collar + crystal diamond + signal spire)
    const hubBaseGeo = new THREE.CylinderGeometry(0.04, 0.055, 0.025, 16);
    const hubCrystalGeo = new THREE.OctahedronGeometry(0.055, 0);
    const hubSpireGeo = new THREE.CylinderGeometry(0.008, 0.014, 0.18, 8);
    disposableGeometries.push(hubBaseGeo, hubCrystalGeo, hubSpireGeo);

    const collarMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.92,
      roughness: 0.2,
    });
    disposableMaterials.push(collarMat);

    const hubVectors: THREE.Vector3[] = [];
    const hubCrystals: Array<{ mesh: THREE.Mesh; ring: number; mat: THREE.MeshStandardMaterial }> = [];

    CAPITAL_HUBS.forEach((hub) => {
      const [hx, hy, hz] = latLonToSphereXYZ(hub.lat, hub.lon, 1.56);
      const pos = new THREE.Vector3(hx, hy, hz);
      hubVectors.push(pos);

      const hubGroup = new THREE.Group();
      hubGroup.position.copy(pos);

      _v0.copy(pos).normalize();
      hubGroup.quaternion.setFromUnitVectors(_up, _v0);

      const collar = new THREE.Mesh(hubBaseGeo, collarMat);
      collar.position.y = 0.01;
      hubGroup.add(collar);

      const crystalMat = new THREE.MeshStandardMaterial({
        color: hub.color,
        emissive: hub.color,
        emissiveIntensity: 0.95,
        metalness: 0.35,
        roughness: 0.15,
      });
      disposableMaterials.push(crystalMat);

      const spire = new THREE.Mesh(hubSpireGeo, crystalMat);
      spire.position.y = 0.09;
      hubGroup.add(spire);

      const crystal = new THREE.Mesh(hubCrystalGeo, crystalMat);
      crystal.position.y = 0.2;
      hubGroup.add(crystal);

      globeAssembly.add(hubGroup);
      hubCrystals.push({ mesh: crystal, ring: hub.ring, mat: crystalMat });
    });

    // 6. Capital Flow Arcs & Traveling Pulse Packets (InstancedMesh)
    const arcCurves: THREE.QuadraticBezierCurve3[] = [];
    const arcMat = new THREE.MeshStandardMaterial({
      color: 0xb8862d,
      emissive: 0xc89b3c,
      emissiveIntensity: 0.35,
      metalness: 0.45,
      roughness: 0.25,
      transparent: true,
      opacity: 0.78,
    });
    disposableMaterials.push(arcMat);

    ARC_PAIRS.forEach(([aIdx, bIdx]) => {
      const a = hubVectors[aIdx];
      const b = hubVectors[bIdx];
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const arcHeight = 1.78 + a.distanceTo(b) * 0.28;
      mid.normalize().multiplyScalar(arcHeight);

      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      arcCurves.push(curve);

      const tubeGeo = new THREE.TubeGeometry(curve, 36, 0.012, 8, false);
      disposableGeometries.push(tubeGeo);
      globeAssembly.add(new THREE.Mesh(tubeGeo, arcMat));
    });

    const packetCount = arcCurves.length * 4;
    const packetGeo = new THREE.SphereGeometry(0.032, 10, 10);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0x18181b });
    disposableGeometries.push(packetGeo);
    disposableMaterials.push(packetMat);
    const packetInstances = new THREE.InstancedMesh(
      packetGeo,
      packetMat,
      packetCount
    );
    packetInstances.frustumCulled = false;
    globeAssembly.add(packetInstances);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pause animation when scrolled off-screen so only active WebGL viewport ticks
    let isVisible = false;
    const visObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowVis = entry.isIntersecting;
        if (nowVis && !isVisible) {
          isVisible = true;
          lastTimeMs = performance.now();
          tick();
        } else {
          isVisible = nowVis;
        }
      },
      { threshold: 0.05 }
    );
    visObserver.observe(mountEl);

    const handleResize = () => {
      if (!mountEl) return;
      const w = mountEl.clientWidth || 640;
      const h = mountEl.clientHeight || 400;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mountEl);

    // Animation loop with SwiftShader pacing (zero deprecation warnings)
    let lastTimeMs = performance.now();
    let elapsedSec = 0;
    let frameId = 0;
    let disposed = false;
    let currentYaw = presetRef.current.azimuthRad;
    let currentPitch = presetRef.current.elevationRad;
    let currentZoom = presetRef.current.zoom;
    let ambientSpin = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed || !isVisible) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed || !isVisible) return;
      const nowMs = performance.now();
      const delta = Math.min((nowMs - lastTimeMs) / 1000, 0.1);
      lastTimeMs = nowMs;
      elapsedSec += delta;
      const elapsed = elapsedSec;

      const target = presetRef.current;
      const drag = dragStateRef.current;
      const scrollRatio = scrollProgressRef.current;

      ambientSpin += delta * 0.18;

      const targetYaw =
        target.azimuthRad +
        drag.yawOffset +
        scrollRatio * 0.95 +
        ambientSpin;
      const targetPitch = THREE.MathUtils.clamp(
        target.elevationRad + drag.pitchOffset + scrollRatio * 0.28,
        -0.75,
        0.85
      );

      currentYaw = THREE.MathUtils.damp(currentYaw, targetYaw, 5.5, delta);
      currentPitch = THREE.MathUtils.damp(currentPitch, targetPitch, 5.5, delta);
      currentZoom = THREE.MathUtils.damp(currentZoom, target.zoom, 5, delta);

      globeAssembly.rotation.y = currentYaw;
      globeAssembly.rotation.x = currentPitch;
      camera.position.z = 7.35 / currentZoom;

      // Update orbital asset-class rings & highlight selected ring
      orbitalRings.forEach((ringObj, idx) => {
        ringObj.group.rotation.y += delta * ringObj.speed;
        const isHighlighted =
          target.activeRingIndex === null || target.activeRingIndex === idx;
        const desiredGlow = isHighlighted ? 0.62 : 0.12;
        const desiredScale =
          target.activeRingIndex === idx ? 1.05 : 1.0;
        ringObj.material.emissiveIntensity = THREE.MathUtils.damp(
          ringObj.material.emissiveIntensity,
          desiredGlow,
          6,
          delta
        );
        const s = THREE.MathUtils.damp(
          ringObj.group.scale.x,
          desiredScale,
          6,
          delta
        );
        ringObj.group.scale.setScalar(s);
      });

      // Animate capital hub crystals
      hubCrystals.forEach((hc, idx) => {
        hc.mesh.rotation.y = elapsed * 1.4 + idx;
        const highlighted =
          target.activeRingIndex === null || target.activeRingIndex === hc.ring;
        hc.mat.emissiveIntensity = THREE.MathUtils.damp(
          hc.mat.emissiveIntensity,
          highlighted ? 1.15 : 0.22,
          6,
          delta
        );
      });

      // Move instanced capital packets along curved Bezier arcs
      let instIdx = 0;
      for (let c = 0; c < arcCurves.length; c++) {
        const curve = arcCurves[c];
        for (let k = 0; k < 4; k++) {
          const u = (elapsed * 0.24 + c * 0.17 + k * 0.25) % 1;
          curve.getPoint(u, _v1);
          _dummy.position.copy(_v1);
          const pulseScale = 0.7 + Math.sin(u * Math.PI) * 0.55;
          _dummy.scale.setScalar(pulseScale);
          _dummy.updateMatrix();
          packetInstances.setMatrixAt(instIdx++, _dummy.matrix);
        }
      }
      packetInstances.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    // Initial check in case already in viewport on mount
    const rect0 = mountEl.getBoundingClientRect();
    if (rect0.top < (window.innerHeight || 900) && rect0.bottom > 0) {
      isVisible = true;
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      visObserver.disconnect();
      resizeObserver.disconnect();
      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mountEl) {
        mountEl.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current.dragging = true;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.dragging) return;
    const dx = e.clientX - dragStateRef.current.lastX;
    const dy = e.clientY - dragStateRef.current.lastY;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastY = e.clientY;
    dragStateRef.current.yawOffset += dx * 0.008;
    dragStateRef.current.pitchOffset = THREE.MathUtils.clamp(
      dragStateRef.current.pitchOffset + dy * 0.006,
      -0.6,
      0.6
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current.dragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-black/14 bg-gradient-to-br from-white/52 via-[#F6F7FA]/38 to-[#EAECEF]/52 shadow-[0_26px_64px_-22px_rgba(9,9,11,0.18),inset_0_2px_1.5px_rgba(255,255,255,0.98),inset_2px_0_1.5px_rgba(255,255,255,0.85),inset_0_-2px_1.5px_rgba(255,255,255,0.9),inset_0_0_20px_2px_rgba(15,23,42,0.1)]">
      {/* Unobstructed Central 3D Canvas Container */}
      <div
        ref={containerRef}
        data-testid="global-markets-3d-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Interactive 3D Global Markets capital network globe. Drag to rotate."
        className="h-[340px] sm:h-[400px] lg:h-[420px] w-full cursor-grab active:cursor-grabbing touch-pan-y select-none"
      />

      {webglUnavailable && (
        <div className="absolute inset-0 flex items-center justify-center bg-white text-xs text-[#3F3F46]">
          3D Global Markets Preview
        </div>
      )}

      {/* Minimal Top-Left Spec Strip (solid/rgba surface — NO backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
        <div className="rounded-xl border border-black/14 bg-white/76 px-3.5 py-2 shadow-[0_12px_26px_-12px_rgba(9,9,11,0.16),inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1.5px_1px_rgba(255,255,255,0.85),inset_0_0_10px_rgba(15,23,42,0.08)]">
          <div className="text-[11px] font-medium text-[#9A6F18]">
            XD CAPITAL · Global Perspective
          </div>
          <div className="mt-0.5 text-xs font-semibold text-black">
            {preset.focusLabel}
          </div>
        </div>

        <div className="hidden sm:block rounded-xl border border-black/14 bg-white/76 px-3.5 py-2 text-right shadow-[0_12px_26px_-12px_rgba(9,9,11,0.16),inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1.5px_1px_rgba(255,255,255,0.85),inset_0_0_10px_rgba(15,23,42,0.08)]">
          <div className="text-[11px] text-[#52525B]">Intended Focus</div>
          <div className="mt-0.5 text-xs font-semibold text-black">
            {category === 'All' ? 'Integrated Capital Architecture' : category}
          </div>
        </div>
      </div>

      {/* Bottom Interaction Hint Bar (solid/rgba surface — zero viewport center occlusion) */}
      <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#3F3F46]">
        <span className="rounded-lg border border-black/14 bg-white/76 px-2.5 py-1 shadow-[0_10px_22px_-10px_rgba(9,9,11,0.15),inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1px_1px_rgba(255,255,255,0.85),inset_0_0_8px_rgba(15,23,42,0.075)]">
          Drag globe to orbit · Scroll for 3D perspective
        </span>
        <span className="rounded-lg border border-[#B8862D]/35 bg-white/78 px-2.5 py-1 text-black font-medium shadow-[0_10px_22px_-10px_rgba(184,134,45,0.2),inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1px_1px_rgba(255,251,235,0.88),inset_0_0_8px_rgba(184,134,45,0.08)]">
          India Origin · International Ambition
        </span>
      </div>
    </div>
  );
}
