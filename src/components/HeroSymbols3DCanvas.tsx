import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

/** Builds a clean sculpted dollar-sign ($) extruded geometry */
function buildDollarSymbol(): THREE.Group {
  const g = new THREE.Group();
  const sShape = new THREE.Shape();
  // Outer thick ribbon of "S" constructed with clean bezier profile
  sShape.moveTo(0.42, 0.56);
  sShape.bezierCurveTo(0.42, 0.88, -0.02, 0.94, -0.28, 0.84);
  sShape.bezierCurveTo(-0.56, 0.72, -0.62, 0.36, -0.42, 0.16);
  sShape.bezierCurveTo(-0.26, 0.0, 0.12, -0.04, 0.24, -0.18);
  sShape.bezierCurveTo(0.36, -0.32, 0.26, -0.58, 0.0, -0.6);
  sShape.bezierCurveTo(-0.24, -0.62, -0.34, -0.46, -0.36, -0.34);
  sShape.lineTo(-0.62, -0.42);
  sShape.bezierCurveTo(-0.58, -0.78, -0.22, -0.92, 0.08, -0.88);
  sShape.bezierCurveTo(0.46, -0.84, 0.64, -0.48, 0.54, -0.14);
  sShape.bezierCurveTo(0.44, 0.18, 0.06, 0.2, -0.12, 0.32);
  sShape.bezierCurveTo(-0.28, 0.42, -0.24, 0.62, 0.0, 0.64);
  sShape.bezierCurveTo(0.18, 0.66, 0.24, 0.52, 0.24, 0.44);
  sShape.closePath();

  const extrudeCfg: THREE.ExtrudeGeometryOptions = {
    depth: 0.26,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.055,
    bevelThickness: 0.055,
    curveSegments: 24,
  };
  const sGeo = new THREE.ExtrudeGeometry(sShape, extrudeCfg);
  sGeo.center();
  const sMesh = new THREE.Mesh(sGeo);
  sMesh.name = 'body';
  g.add(sMesh);

  // Two sculpted vertical bars for the classic $ monogram
  const barGeo = new THREE.BoxGeometry(0.12, 2.24, 0.24);
  const barLeft = new THREE.Mesh(barGeo);
  barLeft.position.set(-0.14, 0, 0);
  barLeft.name = 'accent';
  g.add(barLeft);

  const barRight = new THREE.Mesh(barGeo);
  barRight.position.set(0.14, 0, 0);
  barRight.name = 'accent';
  g.add(barRight);

  return g;
}

/** Builds a clean sculpted Euro (€) extruded geometry */
function buildEuroSymbol(): THREE.Group {
  const g = new THREE.Group();
  const outer = new THREE.Shape();
  // Open mouth on the RIGHT side (angles +0.26*PI counter-clockwise around left to -0.26*PI)
  outer.absarc(0.1, 0, 0.88, Math.PI * 0.24, Math.PI * 1.76, false);
  outer.absarc(0.1, 0, 0.62, Math.PI * 1.76, Math.PI * 0.24, true);
  outer.closePath();

  const arcGeo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.28,
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.055,
    bevelThickness: 0.055,
    curveSegments: 32,
  });
  arcGeo.center();
  const arcMesh = new THREE.Mesh(arcGeo);
  arcMesh.position.x = 0.06;
  arcMesh.name = 'body';
  g.add(arcMesh);

  const barGeo = new THREE.BoxGeometry(1.12, 0.16, 0.34);
  const topBar = new THREE.Mesh(barGeo);
  topBar.position.set(-0.34, 0.19, 0);
  topBar.name = 'accent';
  g.add(topBar);

  const botBar = new THREE.Mesh(barGeo);
  botBar.position.set(-0.34, -0.19, 0);
  botBar.name = 'accent';
  g.add(botBar);

  return g;
}

/** Builds a faceted glowing capital diamond / octahedron prism (reminiscent of the glowing right crystal in video) */
function buildDiamondPrism(): THREE.Group {
  const g = new THREE.Group();

  const topGeo = new THREE.ConeGeometry(0.76, 1.05, 4);
  topGeo.rotateY(Math.PI / 4);
  const topMesh = new THREE.Mesh(topGeo);
  topMesh.position.y = 0.58;
  topMesh.name = 'body';
  g.add(topMesh);

  const botGeo = new THREE.ConeGeometry(0.76, 0.92, 4);
  botGeo.rotateX(Math.PI);
  botGeo.rotateY(Math.PI / 4);
  const botMesh = new THREE.Mesh(botGeo);
  botMesh.position.y = -0.52;
  botMesh.name = 'body';
  g.add(botMesh);

  // Mid glowing equatorial separator ring
  const ringGeo = new THREE.TorusGeometry(0.56, 0.045, 10, 4);
  ringGeo.rotateX(Math.PI / 2);
  ringGeo.rotateZ(Math.PI / 4);
  const ringMesh = new THREE.Mesh(ringGeo);
  ringMesh.position.y = 0.02;
  ringMesh.name = 'glow';
  g.add(ringMesh);

  return g;
}

/** Builds a clean sculpted Hexagon Capital Ring (matches the gleaming amber-lit hexagon in video) */
function buildHexagonRing(): THREE.Group {
  const g = new THREE.Group();
  const hex = new THREE.Shape();
  const rOut = 0.92;
  const rIn = 0.56;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * rOut;
    const y = Math.sin(a) * rOut;
    if (i === 0) hex.moveTo(x, y);
    else hex.lineTo(x, y);
  }
  hex.closePath();

  const hole = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * rIn;
    const y = Math.sin(a) * rIn;
    if (i === 0) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  hole.closePath();
  hex.holes.push(hole);

  const hexGeo = new THREE.ExtrudeGeometry(hex, {
    depth: 0.34,
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.06,
    bevelThickness: 0.06,
  });
  hexGeo.center();
  const hexMesh = new THREE.Mesh(hexGeo);
  hexMesh.name = 'body';
  g.add(hexMesh);

  // Inner faceted glowing core edge
  const edgeGeo = new THREE.EdgesGeometry(hexGeo, 28);
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0xffa65e,
    transparent: true,
    opacity: 0.85,
  });
  g.add(new THREE.LineSegments(edgeGeo, edgeMat));

  return g;
}

/** Builds a sleek sculpted Rupee-inspired / geometric currency emblem (Origin: India tribute) */
function buildRupeeMonogram(): THREE.Group {
  const g = new THREE.Group();
  const barTop = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.16, 0.3));
  barTop.position.set(0, 0.68, 0);
  barTop.name = 'body';
  g.add(barTop);

  const barMid = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.15, 0.3));
  barMid.position.set(0, 0.3, 0);
  barMid.name = 'accent';
  g.add(barMid);

  const curve = new THREE.Shape();
  curve.moveTo(-0.34, 0.68);
  curve.lineTo(0.14, 0.68);
  curve.bezierCurveTo(0.56, 0.68, 0.56, -0.02, 0.08, -0.06);
  curve.lineTo(-0.08, -0.06);
  curve.lineTo(0.46, -0.82);
  curve.lineTo(0.16, -0.82);
  curve.lineTo(-0.42, -0.04);
  curve.lineTo(-0.42, 0.14);
  curve.lineTo(0.06, 0.14);
  curve.bezierCurveTo(0.28, 0.14, 0.28, 0.5, 0.06, 0.5);
  curve.lineTo(-0.34, 0.5);
  curve.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(curve, {
    depth: 0.26,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.045,
    bevelThickness: 0.045,
    curveSegments: 24,
  });
  bodyGeo.center();
  const bodyMesh = new THREE.Mesh(bodyGeo);
  bodyMesh.position.set(0.02, -0.04, 0);
  bodyMesh.name = 'body';
  g.add(bodyMesh);

  return g;
}

/** Builds a clean sculpted XD monogram emblem bar */
function buildXdFacetBlock(): THREE.Group {
  const g = new THREE.Group();
  const ringGeo = new THREE.TorusGeometry(0.72, 0.14, 16, 6);
  const ring = new THREE.Mesh(ringGeo);
  ring.name = 'body';
  g.add(ring);

  const starShape = new THREE.Shape();
  const outerR = 0.42;
  const innerR = 0.12;
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i / 8) * Math.PI * 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) starShape.moveTo(x, y);
    else starShape.lineTo(x, y);
  }
  starShape.closePath();
  const starGeo = new THREE.ExtrudeGeometry(starShape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.03,
    bevelThickness: 0.03,
  });
  starGeo.center();
  const starMesh = new THREE.Mesh(starGeo);
  starMesh.name = 'glow';
  g.add(starMesh);

  return g;
}

export function HeroSymbols3DCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 0.25, 11.4);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Mandatory Studio Reflection Environment for luxury chrome & molten copper metals
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // Warm Molten-Amber & Cool Silver Studio Lighting Rig
    const hemi = new THREE.HemisphereLight(0xf3f4f6, 0x261206, 0.72);
    scene.add(hemi);

    const amberKey = new THREE.DirectionalLight(0xff8a3d, 3.6);
    amberKey.position.set(0, 4.5, 6.2);
    scene.add(amberKey);

    const leftRim = new THREE.DirectionalLight(0xe4e4e7, 2.1);
    leftRim.position.set(-8.5, 2.0, 2.5);
    scene.add(leftRim);

    const rightRim = new THREE.DirectionalLight(0xff6b1a, 3.0);
    rightRim.position.set(8.5, 1.5, -2.0);
    scene.add(rightRim);

    const centerGlow = new THREE.PointLight(0xff7722, 14, 14, 1.6);
    centerGlow.position.set(0, 0.0, 2.8);
    scene.add(centerGlow);

    // Luxury Alternating PBR Materials
    const silverChromeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#c8ccd4'),
      metalness: 0.96,
      roughness: 0.16,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      emissive: new THREE.Color('#1c110a'),
      emissiveIntensity: 0.35,
    });

    const obsidianChromeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#474240'),
      metalness: 0.94,
      roughness: 0.19,
      clearcoat: 0.92,
      clearcoatRoughness: 0.14,
      emissive: new THREE.Color('#4a1d08'),
      emissiveIntensity: 0.42,
    });

    const moltenAmberMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ff8533'),
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      emissive: new THREE.Color('#ff5a0a'),
      emissiveIntensity: 1.15,
    });

    const coreEmissiveMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ffd8b5'),
      emissive: new THREE.Color('#ff731c'),
      emissiveIntensity: 2.2,
      metalness: 0.3,
      roughness: 0.2,
    });

    const assignMaterials = (
      group: THREE.Group,
      bodyMat: THREE.Material,
      accentMat: THREE.Material
    ) => {
      group.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          if (child.name === 'glow') child.material = coreEmissiveMat;
          else if (child.name === 'accent') child.material = accentMat;
          else child.material = bodyMat;
        }
      });
    };

    // Assemble horizontal parade of 6 sculptural capital symbols matching video composition
    const specs: Array<{
      build: () => THREE.Group;
      bodyMat: THREE.Material;
      accentMat: THREE.Material;
      baseX: number;
      baseY: number;
      baseZ: number;
      scale: number;
      rotY: number;
      spinSpeed: number;
      phase: number;
    }> = [
      {
        build: buildDollarSymbol,
        bodyMat: silverChromeMat,
        accentMat: silverChromeMat,
        baseX: -5.3,
        baseY: 0.08,
        baseZ: -0.4,
        scale: 0.94,
        rotY: 0.38,
        spinSpeed: 0.44,
        phase: 0.0,
      },
      {
        build: buildRupeeMonogram,
        bodyMat: obsidianChromeMat,
        accentMat: moltenAmberMat,
        baseX: -2.85,
        baseY: -0.06,
        baseZ: -0.8,
        scale: 0.88,
        rotY: -0.42,
        spinSpeed: 0.36,
        phase: 1.1,
      },
      {
        build: buildEuroSymbol,
        bodyMat: moltenAmberMat,
        accentMat: obsidianChromeMat,
        baseX: -0.42,
        baseY: 0.05,
        baseZ: 0.65,
        scale: 1.06,
        rotY: -0.24,
        spinSpeed: 0.48,
        phase: 2.2,
      },
      {
        build: buildDiamondPrism,
        bodyMat: silverChromeMat,
        accentMat: moltenAmberMat,
        baseX: 2.25,
        baseY: 0.1,
        baseZ: 0.45,
        scale: 0.96,
        rotY: 0.28,
        spinSpeed: 0.56,
        phase: 3.1,
      },
      {
        build: buildHexagonRing,
        bodyMat: moltenAmberMat,
        accentMat: obsidianChromeMat,
        baseX: 4.95,
        baseY: -0.04,
        baseZ: -0.2,
        scale: 0.94,
        rotY: -0.35,
        spinSpeed: 0.42,
        phase: 4.0,
      },
      {
        build: buildXdFacetBlock,
        bodyMat: obsidianChromeMat,
        accentMat: moltenAmberMat,
        baseX: 7.45,
        baseY: 0.02,
        baseZ: -0.9,
        scale: 0.92,
        rotY: 0.2,
        spinSpeed: 0.5,
        phase: 5.0,
      },
    ];

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Subtle floating molten-gold atmospheric dust specks for cinematic depth
    const moteCount = 42;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 14 - 7;
      motePos[i * 3 + 1] = ((Math.sin(i * 78.233) * 19283.1) % 1) * 4.4 - 2.2;
      motePos[i * 3 + 2] = ((Math.sin(i * 39.425) * 28471.7) % 1) * 4 - 2.5;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: new THREE.Color('#ffad66'),
      size: 0.055,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    const items = specs.map((spec) => {
      const mesh = spec.build();
      assignMaterials(mesh, spec.bodyMat, spec.accentMat);
      mesh.scale.setScalar(spec.scale);
      mesh.position.set(spec.baseX, spec.baseY, spec.baseZ);
      mesh.rotation.y = spec.rotY;
      rootGroup.add(mesh);
      return { mesh, spec };
    });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      // Scale distance gently on narrow mobile screens so symbols stay framed cleanly
      camera.position.z = w < 640 ? 15.2 : w < 1024 ? 12.8 : 11.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Track scroll parallax slightly
    let scrollBias = 0;
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      scrollBias = Math.min(1, Math.max(0, window.scrollY / vh));
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / (window.innerWidth || 1440) - 0.5) * 2;
      pointerY = (e.clientY / (window.innerHeight || 900) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let frameId = 0;
    let disposed = false;
    const startTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const renderFrame = (tSec: number) => {
      // Smooth continuous carousel flow across stage with wrap-around
      const carouselSpeed = prefersReducedMotion ? 0 : 0.34;
      const span = 15.6;
      const halfSpan = span / 2;

      items.forEach(({ mesh, spec }) => {
        let x = spec.baseX - tSec * carouselSpeed;
        // Wrap smoothly inside [-halfSpan, halfSpan]
        x = ((((x + halfSpan) % span) + span) % span) - halfSpan;
        mesh.position.x = x;

        // Arc depth slightly forward near the center amber slit
        const centerProx = Math.max(0, 1 - Math.abs(x) / 5.5);
        mesh.position.z = spec.baseZ * 0.4 + centerProx * 1.15 - scrollBias * 1.2;
        mesh.position.y =
          spec.baseY +
          Math.sin(tSec * 1.15 + spec.phase) * (prefersReducedMotion ? 0 : 0.14);

        // Rotate smoothly on Y and gentle pitch wobble
        mesh.rotation.y =
          spec.rotY + (prefersReducedMotion ? 0 : tSec * spec.spinSpeed);
        mesh.rotation.x =
          Math.sin(tSec * 0.72 + spec.phase) * (prefersReducedMotion ? 0 : 0.16) +
          pointerY * 0.1;

        // Slightly amplify central hero symbols for strong cinematic focus
        const scaleBoost = 0.88 + centerProx * 0.24;
        mesh.scale.setScalar(spec.scale * scaleBoost);
      });

      rootGroup.rotation.y = THREE.MathUtils.lerp(
        rootGroup.rotation.y,
        pointerX * 0.08,
        0.04
      );
      rootGroup.position.y = scrollBias * 0.9;

      if (!prefersReducedMotion) {
        motes.rotation.y = tSec * 0.035;
        motes.position.y = Math.sin(tSec * 0.4) * 0.14;
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (disposed) return;
      const tSec = (performance.now() - startTime) * 0.001;
      renderFrame(tSec);
      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      rootGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      moteGeo.dispose();
      moteMat.dispose();
      silverChromeMat.dispose();
      obsidianChromeMat.dispose();
      moltenAmberMat.dispose();
      coreEmissiveMat.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="hero-symbols-3d"
      role="img"
      aria-label="Interactive 3D rotating metallic currency and capital symbols"
      className="h-full w-full"
    />
  );
}
