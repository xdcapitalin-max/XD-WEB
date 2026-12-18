import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type ShowcaseSceneMode = 'vault' | 'rings' | 'monolith';

interface ShowcaseChevron3DCanvasProps {
  mode: ShowcaseSceneMode;
}

const MODE_PRESETS: Record<
  ShowcaseSceneMode,
  {
    yaw: number;
    pitch: number;
    camZ: number;
    ringSpread: number;
    activeChamber: number;
    accentHex: number;
  }
> = {
  vault: {
    yaw: 0.34,
    pitch: 0.18,
    camZ: 7.45,
    ringSpread: 1.0,
    activeChamber: 0,
    accentHex: 0x059669,
  },
  rings: {
    yaw: -0.36,
    pitch: 0.28,
    camZ: 7.05,
    ringSpread: 1.24,
    activeChamber: 1,
    accentHex: 0xc89b3c,
  },
  monolith: {
    yaw: 0.68,
    pitch: 0.14,
    camZ: 7.25,
    ringSpread: 0.9,
    activeChamber: 2,
    accentHex: 0x18181b,
  },
};

const _vec = new THREE.Vector3();

export function ShowcaseChevron3DCanvas({
  mode,
}: ShowcaseChevron3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<ShowcaseSceneMode>(mode);
  const pointerTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  modeRef.current = mode;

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
    renderer.toneMappingExposure = 1.2;
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : isCompactMobile
        ? Math.min(window.devicePixelRatio || 1, 1.35)
        : Math.min(window.devicePixelRatio || 1, 1.75)
    );
    renderer.shadowMap.enabled = !isSoftwareGl && !isCompactMobile;

    const w0 = mountEl.clientWidth || 720;
    const h0 = mountEl.clientHeight || 560;
    renderer.setSize(w0, h0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      w0 / Math.max(h0, 1),
      0.1,
      50
    );
    camera.position.set(0.25, 0.85, MODE_PRESETS[modeRef.current].camZ);
    camera.lookAt(0.15, -0.05, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const hemi = new THREE.HemisphereLight(0xffffff, 0xd4d4d8, 1.3);
    scene.add(hemi);

    const dawnKey = new THREE.DirectionalLight(0xfff1d6, 2.45);
    dawnKey.position.set(5, 6.5, 4.5);
    scene.add(dawnKey);

    const skyFill = new THREE.DirectionalLight(0xe4e4e7, 1.8);
    skyFill.position.set(-5.5, 2.5, -3.5);
    scene.add(skyFill);

    const stageGroup = new THREE.Group();
    stageGroup.position.set(0.35, -0.1, 0);
    scene.add(stageGroup);

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];

    // White / Pearl Plinth & Obsidian + Champagne Gold Skyscraper Vault Materials
    const stonePlinthMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f4f5,
      metalness: 0.14,
      roughness: 0.36,
      clearcoat: 0.35,
    });

    const indigoSlateMat = new THREE.MeshPhysicalMaterial({
      color: 0x18181b,
      metalness: 0.6,
      roughness: 0.26,
      clearcoat: 0.85,
    });

    const dawnAmberMat = new THREE.MeshPhysicalMaterial({
      color: 0xc89b3c,
      metalness: 0.88,
      roughness: 0.18,
      clearcoat: 0.82,
    });

    const glassWallMat = new THREE.MeshPhysicalMaterial({
      color: 0xfafafa,
      metalness: 0.2,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: isSoftwareGl || isCompactMobile ? 0.56 : 0.44,
      transmission: isSoftwareGl || isCompactMobile ? 0 : 0.58,
      ior: 1.5,
      depthWrite: false,
    });

    disposableMaterials.push(
      stonePlinthMat,
      indigoSlateMat,
      dawnAmberMat,
      glassWallMat
    );

    // 1. THREE ILLUMINATED GLASS SKYSCRAPER VAULT TOWERS WITH CANDLESTICK CORES
    const chamberSpecs = [
      { x: -1.42, z: -0.22, rotY: 0.14, coreHex: 0x059669, scaleY: 0.94 },
      { x: 0.0, z: 0.28, rotY: 0.04, coreHex: 0xc89b3c, scaleY: 1.15 },
      { x: 1.42, z: -0.18, rotY: -0.14, coreHex: 0x18181b, scaleY: 1.04 },
    ];

    const plinthGeo = new THREE.BoxGeometry(1.16, 0.22, 1.02);
    const housingGeo = new THREE.BoxGeometry(0.96, 1.48, 0.84);
    const candleCoreGeo = new THREE.BoxGeometry(0.32, 0.82, 0.32);
    const wickGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.18, 10);
    const spireGeo = new THREE.CylinderGeometry(0.01, 0.032, 0.55, 8);
    const planetSatGeo = new THREE.SphereGeometry(0.22, 20, 16);
    const planetRingGeo = new THREE.TorusGeometry(0.36, 0.014, 10, 32);
    disposableGeometries.push(
      plinthGeo,
      housingGeo,
      candleCoreGeo,
      wickGeo,
      spireGeo,
      planetSatGeo,
      planetRingGeo
    );

    const chamberCores: Array<{
      group: THREE.Group;
      coreMat: THREE.MeshPhysicalMaterial;
      coreMesh: THREE.Mesh;
      baseColor: number;
    }> = [];

    chamberSpecs.forEach((spec, idx) => {
      const cg = new THREE.Group();
      cg.position.set(spec.x, -0.32, spec.z);
      cg.rotation.y = spec.rotY;

      // Matte alabaster-slate pedestal
      const plinth = new THREE.Mesh(plinthGeo, stonePlinthMat);
      plinth.position.y = -0.82;
      cg.add(plinth);

      // Deep indigo inset plate
      const inset = new THREE.Mesh(plinthGeo, indigoSlateMat);
      inset.scale.set(0.88, 0.35, 0.88);
      inset.position.y = -0.68;
      cg.add(inset);

      // Luminous inner candlestick core
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: spec.coreHex,
        emissive: spec.coreHex,
        emissiveIntensity: 0.82,
        metalness: 0.28,
        roughness: 0.14,
        clearcoat: 1.0,
      });
      disposableMaterials.push(coreMat);

      const coreGroup = new THREE.Group();
      const coreMesh = new THREE.Mesh(candleCoreGeo, coreMat);
      coreMesh.scale.set(1, spec.scaleY, 1);
      coreGroup.add(coreMesh);

      const wickMesh = new THREE.Mesh(wickGeo, dawnAmberMat);
      wickMesh.scale.set(1, spec.scaleY, 1);
      coreGroup.add(wickMesh);

      coreGroup.position.y = 0.0;
      cg.add(coreGroup);

      // Clear crystal skyscraper housing around candlestick core
      const chamber = new THREE.Mesh(housingGeo, glassWallMat);
      chamber.scale.set(1, spec.scaleY, 1);
      chamber.position.y = 0.04;
      cg.add(chamber);

      // Crown & spire finial matching high-rise silhouette
      const crownRim = new THREE.Mesh(plinthGeo, dawnAmberMat);
      crownRim.scale.set(0.82, 0.2, 0.82);
      crownRim.position.y = 0.78 * spec.scaleY;
      cg.add(crownRim);

      if (idx === 1) {
        const spire = new THREE.Mesh(spireGeo, dawnAmberMat);
        spire.position.y = 0.78 * spec.scaleY + 0.28;
        cg.add(spire);
      }

      // Arched titanium conduit linking towers
      const pipeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.22, 0.78 * spec.scaleY, 0),
        new THREE.Vector3(-0.22, 0.78 * spec.scaleY + 0.42, 0),
        new THREE.Vector3(idx === 2 ? -0.55 : 0.45, 0.78 * spec.scaleY + 0.48, 0),
        new THREE.Vector3(idx === 2 ? -0.55 : 0.45, 0.78 * spec.scaleY + 0.08, 0),
      ]);
      const pipeGeo = new THREE.TubeGeometry(pipeCurve, 28, 0.028, 10, false);
      disposableGeometries.push(pipeGeo);
      cg.add(new THREE.Mesh(pipeGeo, dawnAmberMat));

      stageGroup.add(cg);
      chamberCores.push({
        group: cg,
        coreMat,
        coreMesh,
        baseColor: spec.coreHex,
      });
    });

    // 2. THREE ARCHITECTURAL ORBITAL RINGS SWEEPING AROUND SKYLINE TOWERS
    const cyanRingMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      emissive: 0x18181b,
      emissiveIntensity: 0.3,
      metalness: 0.72,
      roughness: 0.22,
    });
    disposableMaterials.push(cyanRingMat);

    const ringDefs = [
      { radius: 2.38, tube: 0.022, rx: 1.18, ry: 0.18, mat: dawnAmberMat },
      { radius: 2.66, tube: 0.018, rx: -1.12, ry: 0.42, mat: dawnAmberMat },
      { radius: 2.15, tube: 0.016, rx: 0.48, ry: -0.78, mat: cyanRingMat },
    ];

    const rings: THREE.Mesh[] = [];
    const ringSegs = isCompactMobile ? 56 : 96;
    ringDefs.forEach((def) => {
      const rGeo = new THREE.TorusGeometry(def.radius, def.tube, 10, ringSegs);
      disposableGeometries.push(rGeo);
      const rMesh = new THREE.Mesh(rGeo, def.mat);
      rMesh.rotation.set(def.rx, def.ry, 0);
      stageGroup.add(rMesh);
      rings.push(rMesh);
    });

    // 3. ORBITING MINI PLANET WITH RING + STARFIELD
    const satelliteGroup = new THREE.Group();
    satelliteGroup.add(new THREE.Mesh(planetSatGeo, indigoSlateMat));
    const satRing = new THREE.Mesh(planetRingGeo, dawnAmberMat);
    satRing.rotation.x = Math.PI / 2.6;
    satelliteGroup.add(satRing);
    stageGroup.add(satelliteGroup);

    const spiralPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 28; i++) {
      const t = (i / 28) * Math.PI * 2;
      spiralPts.push(
        new THREE.Vector3(
          Math.cos(t) * 2.28,
          -0.65 + (i / 28) * 1.45,
          Math.sin(t) * 1.55
        )
      );
    }
    const orbitCurve = new THREE.CatmullRomCurve3(spiralPts);

    const starCount = isCompactMobile ? 45 : 90;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const angle = (i * 117.3 * Math.PI) / 180;
      const r = 2.4 + (i % 15) * 0.16;
      starPositions[i * 3] = Math.cos(angle) * r;
      starPositions[i * 3 + 1] = -0.8 + (i % 20) * 0.14;
      starPositions[i * 3 + 2] = -1.6 + Math.sin(angle) * 1.2;
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(starPositions, 3)
    );
    const starsMat = new THREE.PointsMaterial({
      color: 0x3f3f46,
      size: 0.04,
      transparent: true,
      opacity: 0.48,
    });
    disposableGeometries.push(starsGeo);
    disposableMaterials.push(starsMat);
    stageGroup.add(new THREE.Points(starsGeo, starsMat));

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = mountEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerTargetRef.current = {
        x: THREE.MathUtils.clamp(nx, -1, 1),
        y: THREE.MathUtils.clamp(ny, -1, 1),
      };
    };
    const onPointerLeave = () => {
      pointerTargetRef.current = { x: 0, y: 0 };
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
      const h = mountEl.clientHeight || 560;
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

    let curYaw = MODE_PRESETS[modeRef.current].yaw;
    let curPitch = MODE_PRESETS[modeRef.current].pitch;
    let curCamZ = MODE_PRESETS[modeRef.current].camZ;
    let curSpread = MODE_PRESETS[modeRef.current].ringSpread;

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

      const preset = MODE_PRESETS[modeRef.current];
      const ptr = pointerTargetRef.current;

      curYaw = THREE.MathUtils.damp(
        curYaw,
        preset.yaw + ptr.x * 0.28 + Math.sin(elapsedSec * 0.45) * 0.16,
        4.0,
        delta
      );
      curPitch = THREE.MathUtils.damp(
        curPitch,
        preset.pitch + ptr.y * 0.14,
        4.0,
        delta
      );
      curCamZ = THREE.MathUtils.damp(curCamZ, preset.camZ, 4, delta);
      curSpread = THREE.MathUtils.damp(curSpread, preset.ringSpread, 4, delta);

      camera.position.z = curCamZ;
      stageGroup.rotation.y = curYaw;
      stageGroup.rotation.x = curPitch;

      chamberCores.forEach((cc, idx) => {
        cc.group.position.y =
          -0.32 + Math.sin(elapsedSec * 1.1 + idx * 1.2) * 0.055;
        cc.coreMesh.rotation.y = elapsedSec * (0.55 + idx * 0.16);
        const isActive = preset.activeChamber === idx;
        cc.coreMat.emissiveIntensity = THREE.MathUtils.damp(
          cc.coreMat.emissiveIntensity,
          isActive ? 1.45 : 0.65,
          5,
          delta
        );
      });

      rings[0].rotation.z = elapsedSec * 0.34;
      rings[0].scale.setScalar(curSpread);
      rings[1].rotation.z = -elapsedSec * 0.26;
      rings[1].scale.setScalar(curSpread);
      rings[2].rotation.y = elapsedSec * 0.22;

      const u = (elapsedSec * 0.15) % 1;
      orbitCurve.getPoint(u, _vec);
      satelliteGroup.position.copy(_vec);
      satelliteGroup.rotation.y = elapsedSec * 0.9;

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
    <div
      ref={mountRef}
      data-testid="showcase-chevron-3d-canvas"
      aria-label="Interactive 3D glass skyscraper vault towers, candlestick cores, and celestial rings"
      className="h-full w-full select-none cursor-grab touch-pan-y"
    />
  );
}
