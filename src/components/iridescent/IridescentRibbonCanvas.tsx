import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Rounded rectangular glass slab geometry for the continuous iridescent helix ribbon.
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
    bevelThickness: 0.022,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 8,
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
    // Rich translucent prism spectrum: cyan -> sky blue -> violet -> rose pink -> aqua
    vec3 c1 = vec3(0.28, 0.90, 1.00);  // vivid cyan
    vec3 c2 = vec3(0.45, 0.62, 1.00);  // sky periwinkle
    vec3 c3 = vec3(0.76, 0.45, 1.00);  // iridescent violet
    vec3 c4 = vec3(1.00, 0.50, 0.84);  // holographic pink
    vec3 c5 = vec3(0.62, 0.96, 0.98);  // icy pearl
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
    float fresnel = pow(1.0 - ndv, 1.85);
    float edgeHighlight = pow(1.0 - ndv, 3.2);

    // Distance to rounded slab edge for authentic glowing refractive rim
    vec2 q = abs(vLocalPos.xy) / vec2(0.95, 0.54);
    float border = smoothstep(0.72, 1.02, max(q.x, q.y));

    float phase = vSliceU * 1.15 + fresnel * 1.25 + N.y * 0.45 + N.x * 0.35 + uTime * 0.045;
    vec3 irid = thinFilmPalette(phase);

    // Clean pearl-frosted glass core transitioning to luminous rainbow bevel edges
    vec3 pearlBase = vec3(0.93, 0.95, 0.99);
    vec3 lightDir = normalize(vec3(0.55, 0.78, 0.65));
    float spec = pow(max(dot(reflect(-lightDir, N), V), 0.0), 28.0);
    float diff = 0.5 + 0.5 * dot(N, lightDir);

    // Deeper chroma along side bevels and edges (faithful to reference video)
    float sideFace = 1.0 - smoothstep(0.18, 0.65, abs(N.z));
    vec3 color = mix(pearlBase * (0.88 + 0.14 * diff), irid, clamp(fresnel * 0.92 + border * 0.78 + sideFace * 0.65, 0.0, 0.96));

    // Crisp violet/cyan inner refraction ribbon tint
    vec3 innerTint = thinFilmPalette(phase + 0.38);
    color = mix(color, innerTint, 0.24 * (1.0 - ndv));

    // White specular gleam along beveled edge
    color += vec3(1.0, 0.99, 1.0) * (spec * 0.55 + edgeHighlight * 0.28);

    float alpha = clamp(0.46 + border * 0.46 + sideFace * 0.42 + fresnel * 0.38, 0.44, 0.94);
    gl_FragColor = vec4(color, alpha);
  }
`;

/**
 * Scroll-choreographed 3D iridescent holographic glass louver ribbon matching
 * the exact sweeping motion and chromatic glass dispersion of the reference video.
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
    camera.position.set(0, 0, 9.8);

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

    const slabCount = 40;
    const slabGeo = createRoundedSlabGeometry(1.66, 0.92, 0.13, 0.068);
    const materials: THREE.ShaderMaterial[] = [];
    const slabs: THREE.Mesh[] = [];

    const edgeGeo = new THREE.EdgesGeometry(slabGeo, 26);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xe6f2ff,
      transparent: true,
      opacity: 0.42,
    });

    for (let i = 0; i < slabCount; i++) {
      const u = i / (slabCount - 1); // 0..1
      const centered = (u - 0.5) * 2; // -1..1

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
      // Fan spine along X with subtle arc height and continuous helix twist
      mesh.position.set(
        centered * 6.8,
        Math.sin(centered * 1.15) * 0.22,
        Math.cos(centered * 1.4) * 0.18
      );
      mesh.rotation.set(
        0.18,
        0.42 + centered * 0.22,
        centered * 1.18 + 0.35
      );
      const edge = new THREE.LineSegments(edgeGeo, edgeMat);
      mesh.add(edge);

      ribbonGroup.add(mesh);
      slabs.push(mesh);
    }

    const getTargetScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };

    let targetP = getTargetScroll();
    let curP = targetP;
    let targetPtrX = 0;
    let targetPtrY = 0;
    let curPtrX = 0;
    let curPtrY = 0;
    let active = true;
    let frameId = 0;
    let lastMs = performance.now();
    let elapsed = 0;

    // Choreographed ribbon pose keyframes synced identically to the reference video:
    // p = 0.0 -> diagonal across Hero (bottom-left to top-right)
    // p = 0.5 -> tucked sweeping across lower-left / bottom behind the 3 frosted cards
    // p = 1.0 -> floating across upper-right above "Still have unanswered questions?"
    const applyPose = (p: number, t: number, px: number, py: number) => {
      const isMobile = width < 768;
      const baseScale = isMobile ? 0.62 : width < 1100 ? 0.8 : 0.92;

      let gx = 0;
      let gy = 0;
      let rz = 0.56;
      let ry = -0.16;
      let rx = 0.14;
      let twistBias = 0;
      let fanSpacing = 6.9;

      if (p <= 0.5) {
        const k = THREE.MathUtils.smoothstep(p / 0.5, 0, 1);
        gx = THREE.MathUtils.lerp(-0.15, -0.45, k);
        gy = THREE.MathUtils.lerp(0.68, isMobile ? -3.05 : -2.72, k);
        rz = THREE.MathUtils.lerp(0.56, 0.16, k);
        ry = THREE.MathUtils.lerp(-0.16, 0.18, k);
        rx = THREE.MathUtils.lerp(0.14, -0.16, k);
        twistBias = THREE.MathUtils.lerp(0.15, 0.88, k);
        fanSpacing = THREE.MathUtils.lerp(6.9, 7.6, k);
      } else {
        const k = THREE.MathUtils.smoothstep((p - 0.5) / 0.5, 0, 1);
        gx = THREE.MathUtils.lerp(-0.45, isMobile ? 0.45 : 1.75, k);
        gy = THREE.MathUtils.lerp(isMobile ? -3.05 : -2.72, isMobile ? 3.25 : 3.22, k);
        rz = THREE.MathUtils.lerp(0.16, 0.4, k);
        ry = THREE.MathUtils.lerp(0.18, -0.22, k);
        rx = THREE.MathUtils.lerp(-0.16, 0.22, k);
        twistBias = THREE.MathUtils.lerp(0.88, -0.35, k);
        fanSpacing = THREE.MathUtils.lerp(7.6, 7.2, k);
      }

      ribbonGroup.position.set(
        gx + px * 0.28,
        gy + py * 0.16 + Math.sin(t * 0.6) * 0.08,
        0
      );
      ribbonGroup.rotation.set(
        rx + py * 0.08,
        ry + px * 0.12,
        rz
      );
      ribbonGroup.scale.setScalar(baseScale);

      for (let i = 0; i < slabCount; i++) {
        const u = i / (slabCount - 1);
        const centered = (u - 0.5) * 2;
        const mesh = slabs[i];
        mesh.position.x = centered * fanSpacing;
        mesh.position.y = Math.sin(centered * 1.15 + t * 0.35) * 0.22;
        mesh.rotation.x = 0.18 + Math.sin(t * 0.45 + u * 3.1) * 0.06;
        mesh.rotation.y = 0.42 + centered * 0.22 + twistBias * 0.15;
        mesh.rotation.z = centered * 1.18 + 0.35 + twistBias + Math.sin(t * 0.4 + u * 4.0) * 0.05;
        materials[i].uniforms.uTime.value = t;
      }
    };

    const onScroll = () => {
      targetP = getTargetScroll();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      targetPtrX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 0.8;
      targetPtrY = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 0.6;
    };

    const onResize = () => {
      if (!container) return;
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      applyPose(curP, elapsed, curPtrX, curPtrY);
      renderer.render(scene, camera);
    };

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
          frameId = window.setTimeout(cb, 70);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    const tick = () => {
      if (!active) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastMs) / 1000));
      lastMs = now;
      elapsed += prefersReduced ? 0 : dt;

      // In reduced motion / direct jump, snap promptly to target scroll position
      const lambda = isSoftwareGl || prefersReduced ? 18 : 6.2;
      curP = THREE.MathUtils.damp(curP, targetP, lambda, dt);
      curPtrX = THREE.MathUtils.damp(curPtrX, targetPtrX, 3.5, dt);
      curPtrY = THREE.MathUtils.damp(curPtrY, targetPtrY, 3.5, dt);

      applyPose(curP, elapsed, curPtrX, curPtrY);
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    applyPose(curP, 0, 0, 0);
    renderer.render(scene, camera);

    if (isSoftwareGl) afterDraw(tick);
    else frameId = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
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
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
