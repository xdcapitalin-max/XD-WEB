import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * Original Three.js composite metallic architectural sculpture representing
 * capital, intelligence, global equilibrium, and interconnected systems.
 * Uses RoomEnvironment PBR reflections, brushed platinum & champagne-gold
 * materials, smooth damped pointer response, and software-WebGL pacing.
 */
export function HeroSculptureCanvas({ className = '' }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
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

    let width = Math.max(1, container.clientWidth);
    let height = Math.max(1, container.clientHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x091321);
    scene.fog = new THREE.FogExp2(0x091321, 0.068);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(0, 0.15, 8.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.32;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    // Procedural studio reflection environment for authentic metal highlights
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // Warm/cool studio lighting contrast (champagne key + navy sky hemisphere + platinum rim)
    const hemi = new THREE.HemisphereLight(0xedf2fa, 0x102038, 1.15);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfbe8c6, 3.2);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const champagneFill = new THREE.DirectionalLight(0xd4b27c, 1.85);
    champagneFill.position.set(5, -3, 6);
    scene.add(champagneFill);

    const rimLight = new THREE.DirectionalLight(0xb8cae6, 2.0);
    rimLight.position.set(-7, 2, -4);
    scene.add(rimLight);

    const sculpture = new THREE.Group();
    // Architectural offset toward the right on wide screens so left typography breathes cleanly
    sculpture.position.set(width >= 1024 ? 2.15 : 0, 0.0, 0);
    scene.add(sculpture);

    // Material library — distinct metalness & roughness contrast between adjacent parts
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x16263d,
      metalness: 0.86,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });

    const platinumMat = new THREE.MeshStandardMaterial({
      color: 0xe6e2da,
      metalness: 0.92,
      roughness: 0.2,
      emissive: new THREE.Color(0x1f2630),
      emissiveIntensity: 0.22,
    });

    const champagneMat = new THREE.MeshStandardMaterial({
      color: 0xd6b57c,
      metalness: 0.92,
      roughness: 0.18,
      emissive: new THREE.Color(0x4a381d),
      emissiveIntensity: 0.28,
    });

    const bronzeWireMat = new THREE.LineBasicMaterial({
      color: 0xd4b47e,
      transparent: true,
      opacity: 0.72,
    });

    const disposables: Array<{ dispose: () => void }> = [
      envTex,
      obsidianMat,
      platinumMat,
      champagneMat,
      bronzeWireMat,
    ];

    // 1. Primary architectural meridian ring (brushed platinum)
    const outerRingGeo = new THREE.TorusGeometry(2.38, 0.068, 24, 128);
    const outerRing = new THREE.Mesh(outerRingGeo, platinumMat);
    outerRing.rotation.set(0.42, 0.28, 0);
    sculpture.add(outerRing);
    disposables.push(outerRingGeo);

    // 2. Inner precision bevel ring (champagne gold)
    const goldRingGeo = new THREE.TorusGeometry(1.88, 0.042, 20, 112);
    const goldRing = new THREE.Mesh(goldRingGeo, champagneMat);
    goldRing.rotation.set(-0.62, 0.48, 0.35);
    sculpture.add(goldRing);
    disposables.push(goldRingGeo);

    // 3. Counter-balanced architectural structural ring (dark anodized navy steel)
    const steelRingGeo = new THREE.TorusGeometry(1.42, 0.088, 16, 96);
    const steelRing = new THREE.Mesh(steelRingGeo, obsidianMat);
    steelRing.rotation.set(1.12, -0.35, 0.22);
    sculpture.add(steelRing);
    disposables.push(steelRingGeo);

    // 4. Central faceted monolithic core (sculpted octahedron + delicate champagne edges)
    const coreGroup = new THREE.Group();
    const coreGeo = new THREE.OctahedronGeometry(0.78, 0);
    const coreMesh = new THREE.Mesh(coreGeo, obsidianMat);
    coreGroup.add(coreMesh);
    const coreEdgesGeo = new THREE.EdgesGeometry(coreGeo);
    const coreEdges = new THREE.LineSegments(coreEdgesGeo, bronzeWireMat);
    coreEdges.scale.setScalar(1.06);
    coreGroup.add(coreEdges);
    // Thin champagne equatorial collar around core
    const collarGeo = new THREE.TorusGeometry(0.86, 0.014, 12, 72);
    const collar = new THREE.Mesh(collarGeo, champagneMat);
    collar.rotation.x = Math.PI * 0.5;
    coreGroup.add(collar);
    sculpture.add(coreGroup);
    disposables.push(coreGeo, coreEdgesGeo, collarGeo);

    // 5. Three poised orbital balance markers (accent scale detail)
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
    const nodeAngles = [0.4, 2.55, 4.7];
    const nodeMeshes: THREE.Mesh[] = [];
    nodeAngles.forEach((a) => {
      const m = new THREE.Mesh(nodeGeo, champagneMat);
      m.position.set(Math.cos(a) * 2.38, Math.sin(a) * 2.38, 0);
      outerRing.add(m);
      nodeMeshes.push(m);
    });
    disposables.push(nodeGeo);

    // 6. Quiet radial depth field (subtle platinum star-dust particles)
    const dustCount = 90;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const radius = 3.2 + ((i * 37) % 100) * 0.032;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - 2 * ((i + 0.5) / dustCount));
      dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      dustPositions[i * 3 + 2] = radius * Math.cos(phi) - 1.2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xc5a879,
      size: 0.028,
      transparent: true,
      opacity: 0.36,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    sculpture.add(dustPoints);
    disposables.push(dustGeo, dustMat);

    // Pointer interaction targets (zero GC inside animation loop)
    let targetPtrX = 0;
    let targetPtrY = 0;
    let curPtrX = 0;
    let curPtrY = 0;
    let active = true;
    let visible = true;
    let frameId = 0;
    let lastMs = performance.now();
    let elapsed = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      targetPtrX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.45;
      targetPtrY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.28;
    };

    const onResize = () => {
      if (!container) return;
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      sculpture.position.x = width >= 1024 ? 2.15 : 0;
      const scale = width < 640 ? 0.68 : width < 1024 ? 0.84 : 0.94;
      sculpture.scale.setScalar(scale);
      if (prefersReduced) renderer.render(scene, camera);
    };

    onResize();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 120);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (!active) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    const tick = () => {
      if (!active || !visible) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastMs) / 1000));
      lastMs = now;
      elapsed += dt;

      curPtrX = THREE.MathUtils.damp(curPtrX, targetPtrX, 3.2, dt);
      curPtrY = THREE.MathUtils.damp(curPtrY, targetPtrY, 3.2, dt);

      sculpture.rotation.y = curPtrX * 0.8 + elapsed * 0.085;
      sculpture.rotation.x = curPtrY * 0.45;
      outerRing.rotation.z = elapsed * 0.06;
      goldRing.rotation.y = 0.48 - elapsed * 0.11;
      goldRing.rotation.x = -0.62 + Math.sin(elapsed * 0.25) * 0.06;
      steelRing.rotation.z = 0.22 + elapsed * 0.075;
      coreGroup.rotation.y = -elapsed * 0.18;
      coreGroup.rotation.x = Math.sin(elapsed * 0.3) * 0.12;
      dustPoints.rotation.y = -elapsed * 0.025;

      renderer.render(scene, camera);

      if (prefersReduced) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !prefersReduced) {
          lastMs = performance.now();
          if (isSoftwareGl) frameId = window.setTimeout(tick, 40);
          else frameId = window.requestAnimationFrame(tick);
        } else {
          window.cancelAnimationFrame(frameId);
          window.clearTimeout(frameId);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    // Initial synchronous frame
    renderer.render(scene, camera);
    if (!prefersReduced) {
      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      active = false;
      io.disconnect();
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="hero-sculpture-canvas"
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    />
  );
}
