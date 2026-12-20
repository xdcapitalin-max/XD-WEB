import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Rounded rectangular beveled glass slab geometry for the continuous 3D serpentine ribbon.
 */
function createRoundedSlabGeometry(
  width: number,
  height: number,
  radius: number,
  depth: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.024,
    bevelSize: 0.022,
    bevelSegments: 2,
    curveSegments: 5,
  });
  geo.center();
  return geo;
}

const IRIDESCENT_VERTEX = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vSliceU;

  uniform float uSliceU;

  void main() {
    vLocalPos = position;
    vSliceU = uSliceU;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const IRIDESCENT_FRAGMENT = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vSliceU;

  uniform float uTime;

  vec3 thinFilmPalette(float t) {
    // Luminous prism spectrum tuned for pure-black luxury aesthetics:
    // electric cyan -> ice sky blue -> iridescent violet -> soft rose magenta -> aqua
    vec3 c1 = vec3(0.24, 0.88, 1.00);
    vec3 c2 = vec3(0.38, 0.58, 1.00);
    vec3 c3 = vec3(0.70, 0.42, 1.00);
    vec3 c4 = vec3(0.96, 0.46, 0.84);
    vec3 c5 = vec3(0.56, 0.96, 0.98);
    float f = fract(t) * 4.0;
    if (f < 1.0) return mix(c1, c2, f);
    if (f < 2.0) return mix(c2, c3, f - 1.0);
    if (f < 3.0) return mix(c3, c4, f - 2.0);
    return mix(c4, c5, f - 3.0);
  }

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(vViewDir);

    float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndv, 1.65);
    float edgeHighlight = pow(1.0 - ndv, 3.0);

    // Distance to rounded slab edge for authentic glowing refractive rim
    vec2 q = abs(vLocalPos.xy) / vec2(0.86, 0.48);
    float border = smoothstep(0.66, 1.0, max(q.x, q.y));
    float innerRim = smoothstep(0.45, 0.95, max(q.x, q.y));

    // Fast chromatic shimmer racing smoothly down the slithering coils
    float phase = vSliceU * 2.4 - uTime * 0.34 + fresnel * 1.35 + N.y * 0.42 + N.x * 0.34;
    vec3 irid = thinFilmPalette(phase);
    vec3 iridAlt = thinFilmPalette(phase + 0.36);

    // Key directional lighting for glossy acrylic bevel reflections
    vec3 lightDir = normalize(vec3(0.52, 0.82, 0.62));
    vec3 fillDir = normalize(vec3(-0.65, -0.35, 0.55));
    float diff = 0.5 + 0.5 * dot(N, lightDir);
    float spec = pow(max(dot(reflect(-lightDir, N), V), 0.0), 34.0);
    float fillSpec = pow(max(dot(reflect(-fillDir, N), V), 0.0), 18.0);

    // Deep smoked sapphire-obsidian glass body (ultra-clean behind white & cyan text)
    vec3 glassCore = vec3(0.028, 0.06, 0.15) * (0.65 + 0.45 * diff);
    glassCore = mix(glassCore, iridAlt * 0.42, innerRim * 0.52);

    // Vivid holographic iridescence concentrated along beveled rims & side faces
    float sideFace = 1.0 - smoothstep(0.16, 0.62, abs(N.z));
    float rimMix = clamp(fresnel * 0.9 + border * 0.9 + sideFace * 0.85, 0.0, 1.0);
    vec3 color = mix(glassCore, irid * 1.05, rimMix);

    // Crisp icy-white specular gleam along rounded bevel edges
    color += vec3(0.92, 0.98, 1.0) * (spec * 0.72 + edgeHighlight * 0.28) + iridAlt * (fillSpec * 0.30);

    // Airy translucent faces with glowing prism bevel rims (truly background-first)
    float alpha = clamp(0.11 + innerRim * 0.10 + border * 0.44 + sideFace * 0.52 + fresnel * 0.30 + spec * 0.22, 0.09, 0.78);
    gl_FragColor = vec4(color, alpha);
  }
`;

interface PoseKeyframe {
  p: number;
  gx: number;
  gy: number;
  rx: number;
  ry: number;
  rz: number;
  twistBias: number;
  waveAmpY: number;
  waveAmpZ: number;
}

/**
 * Computes the serpentine spine point at normalized position `centered` (-1..1).
 */
function sampleSnakeSpine(
  centered: number,
  t: number,
  fanSpacing: number,
  ampY: number,
  ampZ: number
): [number, number, number] {
  const x = centered * fanSpacing;
  const y =
    Math.sin(centered * 4.2 - t * 2.85) * ampY +
    Math.sin(centered * 7.8 - t * 4.6) * (ampY * 0.24) +
    Math.cos(centered * 2.1 + t * 1.55) * (ampY * 0.22);
  const z =
    Math.cos(centered * 3.6 - t * 2.55) * ampZ +
    Math.sin(centered * 6.4 - t * 3.9) * (ampZ * 0.26);
  return [x, y, z];
}

/**
 * Full-bleed scroll-choreographed 3D iridescent box snake ribbon spanning past both
 * viewport edges so neither end is ever visible at any scroll position or aspect ratio.
 */
export function IridescentRibbonCanvas() {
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

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 0, 10.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const ribbonGroup = new THREE.Group();
    scene.add(ribbonGroup);

    // Extra-long ribbon (74 tightly packed slabs spanning ±13.2 units) guarantees
    // neither start nor end is ever exposed even on ultrawide screens or steep twists.
    const slabCount = 74;
    const fanSpacing = 13.2;
    const slabGeo = createRoundedSlabGeometry(1.74, 0.94, 0.14, 0.064);
    const materials: THREE.ShaderMaterial[] = [];
    const slabs: THREE.Mesh[] = [];

    const edgeGeo = new THREE.EdgesGeometry(slabGeo, 46);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xbde8ff,
      transparent: true,
      opacity: 0.16,
    });

    for (let i = 0; i < slabCount; i++) {
      const u = i / (slabCount - 1);

      const mat = new THREE.ShaderMaterial({
        vertexShader: IRIDESCENT_VERTEX,
        fragmentShader: IRIDESCENT_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uSliceU: { value: u },
        },
        transparent: true,
        depthWrite: true,
        side: THREE.DoubleSide,
      });
      materials.push(mat);

      const mesh = new THREE.Mesh(slabGeo, mat);
      const edge = new THREE.LineSegments(edgeGeo, edgeMat);
      mesh.add(edge);

      ribbonGroup.add(mesh);
      slabs.push(mesh);
    }

    const tmpWorldPos = new THREE.Vector3();
    const sortedIndices = Array.from({ length: slabCount }, (_, i) => i);
    const slabDepths = new Float32Array(slabCount);

    const getTargetScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };

    const getKeyframes = (isMobile: boolean): PoseKeyframe[] => [
      // Hero: dynamic diagonal serpentine weave crossing edge-to-edge
      { p: 0.0, gx: 0, gy: 0.06, rx: 0.16, ry: -0.14, rz: 0.44, twistBias: 0.25, waveAmpY: 0.95, waveAmpZ: 0.72 },
      // Divisions / Overview: lower diagonal coil flexing behind frosted cards
      { p: 0.25, gx: 0, gy: -0.42, rx: -0.1, ry: 0.12, rz: 0.22, twistBias: 1.05, waveAmpY: 1.15, waveAmpZ: 0.85 },
      // Global / Calculator: wide sinuous wave undulating across the lower frame
      { p: 0.5, gx: 0, gy: isMobile ? -1.85 : -1.72, rx: -0.16, ry: 0.16, rz: 0.06, twistBias: 1.6, waveAmpY: 1.05, waveAmpZ: 0.82 },
      // Framework / Asset Exposure: counter-diagonal snake rising swiftly back up
      { p: 0.75, gx: 0, gy: 0.72, rx: 0.14, ry: -0.14, rz: -0.28, twistBias: 0.35, waveAmpY: 1.2, waveAmpZ: 0.86 },
      // Contact / Footer: sweeping gracefully across the upper background above sphere
      { p: 1.0, gx: 0, gy: isMobile ? 2.45 : 2.38, rx: 0.2, ry: -0.18, rz: 0.16, twistBias: -0.75, waveAmpY: 0.92, waveAmpZ: 0.72 },
    ];

    let targetP = getTargetScroll();
    let curP = targetP;
    let active = true;
    let frameId = 0;
    let lastMs = performance.now();
    let idleTime = 0;

    const applyPose = (p: number, ambient: number) => {
      const isMobile = width < 768;
      // Scale keeps density rich while ensuring ±13.2 extends well past every viewport width
      const baseScale = isMobile ? 0.72 : width < 1100 ? 0.82 : 0.88;
      const kfs = getKeyframes(isMobile);

      const clampedP = THREE.MathUtils.clamp(p, 0, 1);
      // Fast scroll-driven serpentine phase (only swings rapidly while scrolling)
      const t = 0.35 + clampedP * 5.2;

      let a = kfs[0];
      let b = kfs[kfs.length - 1];
      for (let i = 0; i < kfs.length - 1; i++) {
        if (clampedP >= kfs[i].p && clampedP <= kfs[i + 1].p) {
          a = kfs[i];
          b = kfs[i + 1];
          break;
        }
      }
      const span = Math.max(0.0001, b.p - a.p);
      const k = THREE.MathUtils.smoothstep((clampedP - a.p) / span, 0, 1);

      const gx = THREE.MathUtils.lerp(a.gx, b.gx, k);
      const gy = THREE.MathUtils.lerp(a.gy, b.gy, k);
      const rx = THREE.MathUtils.lerp(a.rx, b.rx, k);
      const ry = THREE.MathUtils.lerp(a.ry, b.ry, k);
      const rz = THREE.MathUtils.lerp(a.rz, b.rz, k);
      const twistBias = THREE.MathUtils.lerp(a.twistBias, b.twistBias, k);
      const waveAmpY = THREE.MathUtils.lerp(a.waveAmpY, b.waveAmpY, k);
      const waveAmpZ = THREE.MathUtils.lerp(a.waveAmpZ, b.waveAmpZ, k);

      // Fast scroll positioning + very gentle breathing float when stopped
      ribbonGroup.position.set(
        gx,
        gy + Math.sin(t * 1.45) * 0.16 + Math.sin(ambient * 0.65) * 0.08,
        0
      );
      ribbonGroup.rotation.set(
        rx + Math.sin(t * 1.1) * 0.05 + Math.sin(ambient * 0.45) * 0.018,
        ry + Math.cos(t * 0.95) * 0.06 + Math.cos(ambient * 0.42) * 0.02,
        rz + Math.sin(t * 0.72) * 0.045
      );
      ribbonGroup.scale.setScalar(baseScale);

      const eps = 0.015;
      for (let i = 0; i < slabCount; i++) {
        const u = i / (slabCount - 1);
        const centered = (u - 0.5) * 2;
        const [sx, sy, sz] = sampleSnakeSpine(centered, t, fanSpacing, waveAmpY, waveAmpZ);
        const [nx, ny, nz] = sampleSnakeSpine(centered + eps, t, fanSpacing, waveAmpY, waveAmpZ);

        // Align every glass vertebra with the live tangent of the scroll-driven curve
        const dx = nx - sx;
        const dy = ny - sy;
        const dz = nz - sz;
        const slopeZ = Math.atan2(dy, dx);
        const slopeY = -Math.atan2(dz, dx);

        // Subtle living hover in place without swinging away while idle
        const idleFloatY = Math.sin(centered * 1.6 + ambient * 0.72) * 0.055;
        const idleTiltZ = Math.sin(ambient * 0.55 + u * 3.8) * 0.045;
        const idleTiltX = Math.sin(ambient * 0.48 + u * 3.1) * 0.035;

        const mesh = slabs[i];
        mesh.position.set(sx, sy + idleFloatY, sz);
        // Fast helical roll wave driven purely by scroll progress + calm micro-breath
        const helixRoll = centered * 3.15 - t * 2.55 + twistBias;
        mesh.rotation.set(
          helixRoll * 0.42 + Math.sin(t * 2.1 + u * 6.0) * 0.18 + idleTiltX,
          0.38 + slopeY * 0.95 + Math.cos(helixRoll) * 0.28,
          slopeZ * 0.85 + helixRoll * 0.55 + idleTiltZ
        );
        materials[i].uniforms.uTime.value = t + ambient * 0.065;
      }

      // Back-to-front ordering prevents translucent slab flicker across fast coils
      ribbonGroup.updateMatrixWorld(true);
      for (let i = 0; i < slabCount; i++) {
        slabs[i].getWorldPosition(tmpWorldPos);
        slabDepths[i] = tmpWorldPos.z;
        sortedIndices[i] = i;
      }
      sortedIndices.sort((i1, i2) => slabDepths[i1] - slabDepths[i2]);
      for (let order = 0; order < slabCount; order++) {
        slabs[sortedIndices[order]].renderOrder = order;
      }
    };

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 100);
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
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    const tick = () => {
      if (!active) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastMs) / 1000));
      lastMs = now;
      if (!prefersReduced) idleTime += dt;

      const delta = Math.abs(targetP - curP);
      if (prefersReduced || isSoftwareGl || delta < 0.00025) {
        curP = targetP;
      } else {
        // Fast snappy scroll-follow damping so the snake whips dynamically as you crawl/scroll
        curP = THREE.MathUtils.damp(curP, targetP, 11.5, dt);
      }

      applyPose(curP, idleTime);
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetP = getTargetScroll();
    };

    const onResize = () => {
      if (!container) return;
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      targetP = getTargetScroll();
      curP = targetP;
      applyPose(curP, idleTime);
      renderer.render(scene, camera);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    applyPose(curP, idleTime);
    renderer.render(scene, camera);

    if (isSoftwareGl) afterDraw(tick);
    else frameId = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      slabGeo.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="iridescent-ribbon-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.54]"
    />
  );
}
