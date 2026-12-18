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
    accentHex: 0x34d399,
  },
  rings: {
    yaw: -0.36,
    pitch: 0.28,
    camZ: 7.05,
    ringSpread: 1.24,
    activeChamber: 1,
    accentHex: 0xe8c27a,
  },
  monolith: {
    yaw: 0.68,
    pitch: 0.14,
    camZ: 7.25,
    ringSpread: 0.9,
    activeChamber: 2,
    accentHex: 0x6ee7b7,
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
    renderer.toneMappingExposure = 1.22;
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

    const hemi = new THREE.HemisphereLight(0xfef3c7, 0x071a10, 1.0);
    scene.add(hemi);

    const warmKey = new THREE.DirectionalLight(0xffe7b8, 2.6);
    warmKey.position.set(5, 6.5, 4.5);
    scene.add(warmKey);

    const emeraldFill = new THREE.DirectionalLight(0x34d399, 1.9);
    emeraldFill.position.set(-5.5, 2.5, -3.5);
    scene.add(emeraldFill);

    const stageGroup = new THREE.Group();
    stageGroup.position.set(0.35, -0.1, 0);
    scene.add(stageGroup);

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];

    // Shared sculptural materials inspired by Image 3 (Three illuminated glass architectural chambers + matte stone plinths + brass pipes)
    const stonePlinthMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8dfd3,
      metalness: 0.08,
      roughness: 0.42,
      clearcoat: 0.25,
    });

    const obsidianSlateMat = new THREE.MeshPhysicalMaterial({
      color: 0x0c1b13,
      metalness: 0.55,
      roughness: 0.24,
      clearcoat: 0.85,
    });

    const brushedGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8c27a,
      metalness: 0.94,
      roughness: 0.17,
      clearcoat: 0.78,
    });

    const glassWallMat = new THREE.MeshPhysicalMaterial({
      color: 0xeef7f1,
      metalness: 0.12,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: isSoftwareGl || isCompactMobile ? 0.56 : 0.42,
      transmission: isSoftwareGl || isCompactMobile ? 0 : 0.65,
      ior: 1.5,
      depthWrite: false,
    });

    disposableMaterials.push(
      stonePlinthMat,
      obsidianSlateMat,
      brushedGoldMat,
      glassWallMat
    );

    // 1. THREE ILLUMINATED GLASS ARCHITECTURAL VAULTS ON MATTE STONE PLINTHS (Image 3 Slide 3)
    const chamberSpecs = [
      { x: -1.42, z: -0.22, rotY: 0.14, coreHex: 0x10b981, scaleY: 0.94 },
      { x: 0.0, z: 0.28, rotY: 0.04, coreHex: 0xf59e0b, scaleY: 1.12 }, // Center luminous gold core
      { x: 1.42, z: -0.18, rotY: -0.14, coreHex: 0x34d399, scaleY: 1.02 },
    ];

    const plinthGeo = new THREE.BoxGeometry(1.16, 0.22, 1.02);
    const housingGeo = new THREE.BoxGeometry(0.98, 1.38, 0.86);
    const coreGeo = new THREE.OctahedronGeometry(0.32, 0);
    const coinDiscGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.08, 32);
    disposableGeometries.push(plinthGeo, housingGeo, coreGeo, coinDiscGeo);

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

      // Matte alabaster-olive stone pedestal
      const plinth = new THREE.Mesh(plinthGeo, stonePlinthMat);
      plinth.position.y = -0.8;
      cg.add(plinth);

      // Dark obsidian inset plate
      const inset = new THREE.Mesh(plinthGeo, obsidianSlateMat);
      inset.scale.set(0.88, 0.35, 0.88);
      inset.position.y = -0.66;
      cg.add(inset);

      // Luminous inner crystal core (emerald / warm gold)
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: spec.coreHex,
        emissive: spec.coreHex,
        emissiveIntensity: 0.85,
        metalness: 0.22,
        roughness: 0.14,
        clearcoat: 1.0,
      });
      disposableMaterials.push(coreMat);

      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.scale.set(0.85, 1.35 * spec.scaleY, 0.85);
      coreMesh.position.y = -0.02;
      cg.add(coreMesh);

      // Clear crystal chamber vessel around core
      const chamber = new THREE.Mesh(housingGeo, glassWallMat);
      chamber.scale.set(1, spec.scaleY, 1);
      chamber.position.y = 0.02;
      cg.add(chamber);

      // Gold frame rim on top of chamber
      const rim = new THREE.Mesh(plinthGeo, brushedGoldMat);
      rim.scale.set(0.84, 0.18, 0.84);
      rim.position.y = 0.72 * spec.scaleY;
      cg.add(rim);

      // Arched brass conduit pipe curving from top into neighboring vault
      const pipeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.22, 0.72 * spec.scaleY, 0),
        new THREE.Vector3(-0.22, 0.72 * spec.scaleY + 0.42, 0),
        new THREE.Vector3(idx === 2 ? -0.55 : 0.45, 0.72 * spec.scaleY + 0.48, 0),
        new THREE.Vector3(idx === 2 ? -0.55 : 0.45, 0.72 * spec.scaleY + 0.08, 0),
      ]);
      const pipeGeo = new THREE.TubeGeometry(pipeCurve, 28, 0.032, 10, false);
      disposableGeometries.push(pipeGeo);
      cg.add(new THREE.Mesh(pipeGeo, brushedGoldMat));

      stageGroup.add(cg);
      chamberCores.push({
        group: cg,
        coreMat,
        coreMesh,
        baseColor: spec.coreHex,
      });
    });

    // 2. THREE SUNLIT ORBITAL GYROSCOPE RINGS SWEEPING AROUND CHAMBERS (Image 3 Slide 1)
    const ringDefs = [
      { radius: 2.38, tube: 0.026, rx: 1.18, ry: 0.18, mat: brushedGoldMat },
      { radius: 2.66, tube: 0.02, rx: -1.12, ry: 0.42, mat: brushedGoldMat },
      {
        radius: 2.15,
        tube: 0.018,
        rx: 0.48,
        ry: -0.78,
        mat: emeraldRingMatHelper(),
      },
    ];
    function emeraldRingMatHelper() {
      const m = new THREE.MeshStandardMaterial({
        color: 0x6ee7b7,
        emissive: 0x34d399,
        emissiveIntensity: 0.8,
        metalness: 0.5,
        roughness: 0.2,
      });
      disposableMaterials.push(m);
      return m;
    }

    const rings: THREE.Mesh[] = [];
    const ringSegs = isCompactMobile ? 56 : 96;
    ringDefs.forEach((def) => {
      const rGeo = new THREE.TorusGeometry(def.radius, def.tube, 12, ringSegs);
      disposableGeometries.push(rGeo);
      const rMesh = new THREE.Mesh(rGeo, def.mat);
      rMesh.rotation.set(def.rx, def.ry, 0);
      stageGroup.add(rMesh);
      rings.push(rMesh);
    });

    // 3. FLOATING CRYSTAL COIN SATELLITES ORBITING THE CHAMBERS
    const floatingSatellite = new THREE.Mesh(coinDiscGeo, brushedGoldMat);
    floatingSatellite.rotation.x = Math.PI / 3;
    stageGroup.add(floatingSatellite);

    const spiralPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 28; i++) {
      const t = (i / 28) * Math.PI * 2;
      spiralPts.push(
        new THREE.Vector3(
          Math.cos(t) * 2.25,
          -0.65 + (i / 28) * 1.4,
          Math.sin(t) * 1.55
        )
      );
    }
    const orbitCurve = new THREE.CatmullRomCurve3(spiralPts);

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

      // Animate three vault chambers gently levitating & glowing
      chamberCores.forEach((cc, idx) => {
        cc.group.position.y =
          -0.32 + Math.sin(elapsedSec * 1.1 + idx * 1.2) * 0.055;
        cc.coreMesh.rotation.y = elapsedSec * (0.7 + idx * 0.2);
        const isActive = preset.activeChamber === idx;
        cc.coreMat.emissiveIntensity = THREE.MathUtils.damp(
          cc.coreMat.emissiveIntensity,
          isActive ? 1.45 : 0.65,
          5,
          delta
        );
      });

      // Gyroscope ring motions
      rings[0].rotation.z = elapsedSec * 0.34;
      rings[0].scale.setScalar(curSpread);
      rings[1].rotation.z = -elapsedSec * 0.26;
      rings[1].scale.setScalar(curSpread);
      rings[2].rotation.y = elapsedSec * 0.22;

      // Orbit bullion coin satellite smoothly around the vaults
      const u = (elapsedSec * 0.16) % 1;
      orbitCurve.getPoint(u, _vec);
      floatingSatellite.position.copy(_vec);
      floatingSatellite.rotation.y = elapsedSec * 1.3;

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
      aria-label="Interactive 3D illuminated XD CAPITAL crystal vault chambers and orbiting sunlit rings"
      className="h-full w-full select-none cursor-grab touch-pan-y"
    />
  );
}
