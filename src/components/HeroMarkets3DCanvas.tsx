import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type HeroMarketPillar = 'equities' | 'liquidity' | 'credit';

interface HeroMarkets3DCanvasProps {
  activePillar: HeroMarketPillar;
  onSelectPillar: (pillar: HeroMarketPillar) => void;
}

const PILLAR_CAMERA: Record<
  HeroMarketPillar,
  { yaw: number; pitch: number; accentHex: number }
> = {
  equities: { yaw: 0.24, pitch: 0.14, accentHex: 0x34d399 },
  liquidity: { yaw: -0.26, pitch: 0.18, accentHex: 0xe8c27a },
  credit: { yaw: 0.05, pitch: 0.24, accentHex: 0x6ee7b7 },
};

const HOTSPOTS: Array<{
  id: HeroMarketPillar;
  label: string;
  metric: string;
  posClass: string;
}> = [
  {
    id: 'equities',
    label: '01 · Conviction',
    metric: 'Independent Thinking',
    posClass: 'left-[13%] top-[44%]',
  },
  {
    id: 'liquidity',
    label: '02 · Discipline',
    metric: 'Disciplined Capital',
    posClass: 'left-[48%] top-[10%]',
  },
  {
    id: 'credit',
    label: '03 · Perspective',
    metric: 'Enduring Value',
    posClass: 'right-[12%] top-[52%]',
  },
];

function createMilledCoinGroup(
  radius: number,
  thickness: number,
  rimMat: THREE.Material,
  faceMat: THREE.Material,
  ringMat: THREE.Material,
  disposableGeos: THREE.BufferGeometry[]
): THREE.Group {
  const g = new THREE.Group();

  // Outer fluted milled coin body (36 radial segments mimic reeded edge speculars)
  const bodyGeo = new THREE.CylinderGeometry(radius, radius, thickness, 36, 1);
  disposableGeos.push(bodyGeo);
  const bodyMesh = new THREE.Mesh(bodyGeo, rimMat);
  g.add(bodyMesh);

  // Subtle recessed inner medallion disc
  const faceGeo = new THREE.CylinderGeometry(
    radius * 0.78,
    radius * 0.78,
    thickness * 1.06,
    32,
    1
  );
  disposableGeos.push(faceGeo);
  const faceMesh = new THREE.Mesh(faceGeo, faceMat);
  g.add(faceMesh);

  // Raised chamfered bezel collar on front and back
  const ringGeo = new THREE.TorusGeometry(radius * 0.94, thickness * 0.2, 12, 48);
  disposableGeos.push(ringGeo);
  const topRing = new THREE.Mesh(ringGeo, ringMat);
  topRing.rotation.x = Math.PI / 2;
  topRing.position.y = thickness * 0.45;
  g.add(topRing);

  const botRing = new THREE.Mesh(ringGeo, ringMat);
  botRing.rotation.x = Math.PI / 2;
  botRing.position.y = -thickness * 0.45;
  g.add(botRing);

  return g;
}

function createCrystalAsterisk(
  spokeLength: number,
  spokeRadius: number,
  glassMat: THREE.Material,
  coreMat: THREE.Material,
  disposableGeos: THREE.BufferGeometry[]
): THREE.Group {
  const g = new THREE.Group();
  const cylGeo = new THREE.CylinderGeometry(
    spokeRadius,
    spokeRadius,
    spokeLength,
    18
  );
  const capGeo = new THREE.SphereGeometry(spokeRadius, 16, 14);
  const coreGeo = new THREE.SphereGeometry(spokeRadius * 1.35, 18, 16);
  disposableGeos.push(cylGeo, capGeo, coreGeo);

  // Three intersecting rounded capsule bars (6 rounded spokes)
  const orientations: Array<[number, number, number]> = [
    [0, 0, 0],
    [0, 0, Math.PI / 3],
    [0, 0, -Math.PI / 3],
  ];

  orientations.forEach(([rx, ry, rz]) => {
    const spokeGroup = new THREE.Group();
    spokeGroup.rotation.set(rx, ry, rz);

    const bar = new THREE.Mesh(cylGeo, glassMat);
    spokeGroup.add(bar);

    const capTop = new THREE.Mesh(capGeo, glassMat);
    capTop.position.y = spokeLength * 0.5;
    spokeGroup.add(capTop);

    const capBot = new THREE.Mesh(capGeo, glassMat);
    capBot.position.y = -spokeLength * 0.5;
    spokeGroup.add(capBot);

    g.add(spokeGroup);
  });

  // Fourth tilted diagonal axis for authentic 3D sculptural depth
  const depthSpoke = new THREE.Group();
  depthSpoke.rotation.set(Math.PI / 2.2, 0.35, 0);
  const depthBar = new THREE.Mesh(cylGeo, glassMat);
  depthBar.scale.set(0.9, 0.85, 0.9);
  depthSpoke.add(depthBar);
  g.add(depthSpoke);

  const core = new THREE.Mesh(coreGeo, coreMat);
  g.add(core);

  return g;
}

export function HeroMarkets3DCanvas({
  activePillar,
  onSelectPillar,
}: HeroMarkets3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pillarRef = useRef<HeroMarketPillar>(activePillar);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  pillarRef.current = activePillar;

  useEffect(() => {
    const mountEl = mountRef.current;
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
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : isCompactMobile
        ? Math.min(window.devicePixelRatio || 1, 1.35)
        : Math.min(window.devicePixelRatio || 1, 1.75)
    );
    renderer.shadowMap.enabled = !isSoftwareGl && !isCompactMobile;

    const w0 = mountEl.clientWidth || 720;
    const h0 = mountEl.clientHeight || 340;
    renderer.setSize(w0, h0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      34,
      w0 / Math.max(h0, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.45, 7.6);
    camera.lookAt(0, 0.05, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const hemi = new THREE.HemisphereLight(0xfef3c7, 0x091911, 1.05);
    scene.add(hemi);

    const warmSunKey = new THREE.DirectionalLight(0xffe7b8, 2.75);
    warmSunKey.position.set(4.5, 6.5, 5);
    scene.add(warmSunKey);

    const emeraldRim = new THREE.DirectionalLight(0x34d399, 2.0);
    emeraldRim.position.set(-5.5, 1.8, -3.8);
    scene.add(emeraldRim);

    const topSpot = new THREE.DirectionalLight(0xffffff, 1.5);
    topSpot.position.set(0, 7, 2);
    scene.add(topSpot);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];

    // Materials tailored to deep jewel crystal glass + sunlit champagne gold + forest emerald
    const crystalArrowMat = new THREE.MeshPhysicalMaterial({
      color: 0x16a374,
      emissive: 0x053d29,
      emissiveIntensity: 0.45,
      metalness: 0.38,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      ior: 1.56,
      transparent: true,
      opacity: isSoftwareGl || isCompactMobile ? 0.92 : 0.82,
      transmission: isSoftwareGl || isCompactMobile ? 0 : 0.58,
      thickness: 0.95,
    });

    const crystalClearMat = new THREE.MeshPhysicalMaterial({
      color: 0x134e37,
      emissive: 0x0b2e1f,
      emissiveIntensity: 0.35,
      metalness: 0.52,
      roughness: 0.11,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      ior: 1.58,
      transparent: true,
      opacity: isSoftwareGl || isCompactMobile ? 0.92 : 0.82,
      transmission: isSoftwareGl || isCompactMobile ? 0 : 0.6,
    });

    const champagneGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xf3d38c,
      emissive: 0x7c581c,
      emissiveIntensity: 0.24,
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    });

    const brushedEmeraldMat = new THREE.MeshPhysicalMaterial({
      color: 0x104731,
      emissive: 0x064e3b,
      emissiveIntensity: 0.4,
      metalness: 0.65,
      roughness: 0.22,
      clearcoat: 0.9,
    });

    const glowRingMat = new THREE.MeshStandardMaterial({
      color: 0xf3d38c,
      emissive: 0xe8c27a,
      emissiveIntensity: 0.82,
      metalness: 0.72,
      roughness: 0.15,
    });

    const edgeHighlightMat = new THREE.LineBasicMaterial({
      color: 0xfaf0d2,
      transparent: true,
      opacity: 0.72,
    });

    disposableMaterials.push(
      crystalArrowMat,
      crystalClearMat,
      champagneGoldMat,
      brushedEmeraldMat,
      glowRingMat,
      edgeHighlightMat
    );

    // 1. MONUMENTAL 3D CRYSTAL UPWARD TRAJECTORY ARROW (Image 2 inspiration)
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(-2.15, -0.78);
    arrowShape.lineTo(-1.12, 0.24);
    arrowShape.lineTo(-0.42, -0.24);
    arrowShape.lineTo(1.12, 0.88);
    arrowShape.lineTo(0.84, 1.24);
    arrowShape.lineTo(2.05, 1.28);
    arrowShape.lineTo(1.76, 0.16);
    arrowShape.lineTo(1.44, 0.52);
    arrowShape.lineTo(-0.42, -0.76);
    arrowShape.lineTo(-1.12, -0.24);
    arrowShape.lineTo(-1.82, -1.04);
    arrowShape.closePath();

    const arrowGeo = new THREE.ExtrudeGeometry(arrowShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.09,
      bevelSize: 0.075,
      bevelSegments: 4,
    });
    arrowGeo.center();
    const arrowEdgeGeo = new THREE.EdgesGeometry(arrowGeo, 26);
    disposableGeometries.push(arrowGeo, arrowEdgeGeo);

    const arrowGroup = new THREE.Group();
    const crystalArrow = new THREE.Mesh(arrowGeo, crystalArrowMat);
    crystalArrow.scale.set(0.95, 0.95, 0.95);
    arrowGroup.add(crystalArrow);

    const arrowEdges = new THREE.LineSegments(arrowEdgeGeo, edgeHighlightMat);
    arrowEdges.scale.set(0.954, 0.954, 0.954);
    arrowGroup.add(arrowEdges);

    // Interior golden spine rim along arrow
    const arrowCore = new THREE.Mesh(arrowGeo, champagneGoldMat);
    arrowCore.scale.set(0.88, 0.88, 0.26);
    arrowGroup.add(arrowCore);

    arrowGroup.rotation.set(-0.08, -0.14, 0.04);
    arrowGroup.position.set(0.1, 0.08, 0);
    stageGroup.add(arrowGroup);

    // 2. SUNLIT DOUBLE ORBITAL RINGS AROUND SCULPTURE (Image 3 Slide 1 inspiration)
    const ringSegs = isCompactMobile ? 56 : 96;
    const outerRingGeo = new THREE.TorusGeometry(2.52, 0.022, 12, ringSegs);
    const innerRingGeo = new THREE.TorusGeometry(2.08, 0.016, 12, ringSegs);
    disposableGeometries.push(outerRingGeo, innerRingGeo);

    const outerOrbit = new THREE.Mesh(outerRingGeo, glowRingMat);
    outerOrbit.rotation.set(1.26, 0.24, -0.14);
    outerOrbit.position.y = -0.12;
    stageGroup.add(outerOrbit);

    const innerOrbit = new THREE.Mesh(innerRingGeo, emeraldRimMatHelper());
    function emeraldRimMatHelper() {
      const m = new THREE.MeshStandardMaterial({
        color: 0x6ee7b7,
        emissive: 0x34d399,
        emissiveIntensity: 0.8,
        metalness: 0.4,
        roughness: 0.2,
      });
      disposableMaterials.push(m);
      return m;
    }
    innerOrbit.rotation.set(1.38, -0.32, 0.18);
    innerOrbit.position.y = -0.18;
    stageGroup.add(innerOrbit);

    // 3. FLOATING CRYSTAL-GOLD MILLED BULLION COINS + PEDESTAL STACK (Image 2 inspiration)
    const coinConfigs = [
      { pos: [-1.82, 0.72, 0.48], rot: [0.95, 0.35, -0.4], r: 0.44, speed: 0.75 },
      { pos: [1.96, -0.58, 0.62], rot: [1.18, -0.48, 0.32], r: 0.5, speed: -0.65 },
      { pos: [-0.45, -1.04, 0.78], rot: [1.05, 0.2, 0.52], r: 0.38, speed: 0.9 },
      { pos: [0.42, 1.05, -0.38], rot: [0.88, -0.25, -0.3], r: 0.34, speed: -0.85 },
    ];

    const floatingCoins: Array<{
      mesh: THREE.Group;
      baseY: number;
      baseRot: [number, number, number];
      speed: number;
    }> = [];

    coinConfigs.forEach((cfg) => {
      const coin = createMilledCoinGroup(
        cfg.r,
        0.095,
        champagneGoldMat,
        crystalClearMat,
        champagneGoldMat,
        disposableGeometries
      );
      coin.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      coin.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      stageGroup.add(coin);
      floatingCoins.push({
        mesh: coin,
        baseY: cfg.pos[1],
        baseRot: [cfg.rot[0], cfg.rot[1], cfg.rot[2]],
        speed: cfg.speed,
      });
    });

    // Precision Left Bullion Stack on Lower Pedestal
    for (let i = 0; i < 4; i++) {
      const stackedCoin = createMilledCoinGroup(
        0.46,
        0.095,
        champagneGoldMat,
        brushedEmeraldMat,
        champagneGoldMat,
        disposableGeometries
      );
      stackedCoin.position.set(-1.35 + i * 0.03, -1.16 + i * 0.11, -0.25);
      stackedCoin.rotation.z = (i - 1.5) * 0.03;
      stageGroup.add(stackedCoin);
    }

    // 4. FLOATING CRYSTAL 6-SPOKE ASTERISK STARS (Image 1 inspiration)
    const starLeft = createCrystalAsterisk(
      0.95,
      0.085,
      crystalClearMat,
      champagneGoldMat,
      disposableGeometries
    );
    starLeft.position.set(-2.38, -0.18, -0.2);
    stageGroup.add(starLeft);

    const starRight = createCrystalAsterisk(
      0.86,
      0.08,
      crystalArrowMat,
      champagneGoldMat,
      disposableGeometries
    );
    starRight.position.set(2.34, 0.72, -0.35);
    stageGroup.add(starRight);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = mountEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerRef.current = {
        x: THREE.MathUtils.clamp(nx, -1, 1),
        y: THREE.MathUtils.clamp(ny, -1, 1),
      };
    };
    const onPointerLeave = () => {
      pointerRef.current = { x: 0, y: 0 };
    };
    mountEl.addEventListener('pointermove', onPointerMove);
    mountEl.addEventListener('pointerleave', onPointerLeave);

    let isVisible = true;
    const visObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowVis = entry.isIntersecting;
        if (nowVis && !isVisible) {
          isVisible = true;
          lastMs = performance.now();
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
      const w = mountEl.clientWidth || 720;
      const h = mountEl.clientHeight || 340;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mountEl);

    let lastMs = performance.now();
    let elapsedSec = 0;
    let frameId = 0;
    let disposed = false;
    let currentYaw = PILLAR_CAMERA[pillarRef.current].yaw;
    let currentPitch = PILLAR_CAMERA[pillarRef.current].pitch;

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
      const delta = Math.min((nowMs - lastMs) / 1000, 0.1);
      lastMs = nowMs;
      elapsedSec += delta;

      const cfg = PILLAR_CAMERA[pillarRef.current];
      const ptr = pointerRef.current;
      const sway = Math.sin(elapsedSec * 0.6) * 0.08;

      currentYaw = THREE.MathUtils.damp(
        currentYaw,
        cfg.yaw + sway + ptr.x * 0.22,
        4.2,
        delta
      );
      currentPitch = THREE.MathUtils.damp(
        currentPitch,
        cfg.pitch + ptr.y * 0.12,
        4.2,
        delta
      );

      stageGroup.rotation.y = currentYaw;
      stageGroup.rotation.x = currentPitch;

      // Floating trajectory arrow breathing & sheen
      arrowGroup.position.y = 0.08 + Math.sin(elapsedSec * 1.15) * 0.07;
      arrowGroup.rotation.z = 0.04 + Math.sin(elapsedSec * 0.8) * 0.035;

      // Tint crystal arrow emissive subtly per active pillar
      const tr = ((cfg.accentHex >> 16) & 255) / 255;
      const tg = ((cfg.accentHex >> 8) & 255) / 255;
      const tb = (cfg.accentHex & 255) / 255;
      crystalArrowMat.emissive.r = THREE.MathUtils.damp(
        crystalArrowMat.emissive.r,
        tr * 0.48,
        4.5,
        delta
      );
      crystalArrowMat.emissive.g = THREE.MathUtils.damp(
        crystalArrowMat.emissive.g,
        tg * 0.48,
        4.5,
        delta
      );
      crystalArrowMat.emissive.b = THREE.MathUtils.damp(
        crystalArrowMat.emissive.b,
        tb * 0.48,
        4.5,
        delta
      );

      // Orbital rings spin continuously
      outerOrbit.rotation.z = -0.14 + elapsedSec * 0.28;
      innerOrbit.rotation.z = 0.18 - elapsedSec * 0.34;

      // Floating coins levitate & rotate individually
      floatingCoins.forEach((fc, idx) => {
        fc.mesh.position.y =
          fc.baseY + Math.sin(elapsedSec * 1.35 + idx * 1.4) * 0.1;
        fc.mesh.rotation.y = fc.baseRot[1] + elapsedSec * fc.speed;
        fc.mesh.rotation.x =
          fc.baseRot[0] + Math.sin(elapsedSec * 0.9 + idx) * 0.12;
      });

      // Crystal asterisk stars spin smoothly on dual axes
      starLeft.rotation.y = elapsedSec * 0.52;
      starLeft.rotation.z = elapsedSec * 0.28;
      starLeft.position.y = -0.18 + Math.sin(elapsedSec * 1.1) * 0.12;

      starRight.rotation.y = -elapsedSec * 0.48;
      starRight.rotation.x = elapsedSec * 0.32;
      starRight.position.y = 0.72 + Math.cos(elapsedSec * 1.05) * 0.11;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      mountEl.removeEventListener('pointermove', onPointerMove);
      mountEl.removeEventListener('pointerleave', onPointerLeave);
      visObserver.disconnect();
      resizeObserver.disconnect();
      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mountEl) {
        mountEl.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full">
      <div
        ref={mountRef}
        data-testid="hero-markets-3d-canvas"
        aria-label="Interactive 3D crystal trajectory arrow, floating bullion coins, and crystalline star sculpture"
        className="h-[280px] sm:h-[320px] lg:h-[345px] w-full select-none touch-pan-y"
      />

      {/* Interactive Glowing Financial Callout Hotspots */}
      {HOTSPOTS.map((spot) => {
        const isActive = activePillar === spot.id;
        return (
          <button
            key={spot.id}
            type="button"
            onClick={() => onSelectPillar(spot.id)}
            aria-pressed={isActive}
            className={`group absolute ${spot.posClass} -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C27A]`}
          >
            <span
              className={`relative flex h-7 w-7 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-110 ${
                isActive
                  ? 'border-[#F3D38C] bg-[#E8C27A]/35 shadow-[0_0_24px_rgba(232,194,122,0.75)]'
                  : 'border-white/65 bg-white/15'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
            </span>
            <span
              className={`hidden md:flex flex-col items-start rounded-lg border px-2.5 py-1 text-left transition-colors ${
                isActive
                  ? 'border-[#E8C27A]/55 bg-[#08150E]/92 text-white'
                  : 'border-white/15 bg-[#08150E]/82 text-slate-200 group-hover:border-[#E8C27A]/40'
              }`}
            >
              <span className="text-[10px] font-medium text-slate-300 leading-tight whitespace-nowrap">
                {spot.label}
              </span>
              <span className="font-mono-data text-[11px] font-semibold text-[#E8C27A] leading-tight whitespace-nowrap">
                {spot.metric}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
