import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface UniverseCube3DCanvasProps {
  /** Index 0..3 maps to the 4 XD CAPITAL disciplines */
  activeIndex: number;
  onSelectNext: () => void;
}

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

/** Generates a sharp metallic/glass etched emblem face texture for each side of the monolith */
function createFacePlateTexture(
  symbol: string,
  subLabel: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Deep brushed dark obsidian glass base
    const grad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.42,
      20,
      size * 0.5,
      size * 0.5,
      size * 0.68
    );
    grad.addColorStop(0, '#27170d');
    grad.addColorStop(0.45, '#121011');
    grad.addColorStop(1, '#070709');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle hairline square border inset
    ctx.strokeStyle = 'rgba(255, 138, 61, 0.52)';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, size - 72, size - 72);

    // Corner precision ticks
    ctx.strokeStyle = 'rgba(255, 210, 170, 0.9)';
    ctx.lineWidth = 5;
    const t = 28;
    const o = 36;
    const corners: Array<[number, number, number, number]> = [
      [o, o, 1, 1],
      [size - o, o, -1, 1],
      [o, size - o, 1, -1],
      [size - o, size - o, -1, -1],
    ];
    corners.forEach(([x, y, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(x, y + dy * t);
      ctx.lineTo(x, y);
      ctx.lineTo(x + dx * t, y);
      ctx.stroke();
    });

    // Soft glowing molten-amber aura behind emblem
    const glow = ctx.createRadialGradient(
      size / 2,
      size * 0.46,
      12,
      size / 2,
      size * 0.46,
      150
    );
    glow.addColorStop(0, 'rgba(255, 122, 34, 0.52)');
    glow.addColorStop(0.5, 'rgba(234, 88, 12, 0.14)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);

    // Crisp etched centerpiece glyph
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(255, 122, 34, 0.85)';
    ctx.shadowBlur = 24;

    const textGrad = ctx.createLinearGradient(0, size * 0.28, 0, size * 0.64);
    textGrad.addColorStop(0, '#fff2e5');
    textGrad.addColorStop(0.45, '#ff9c54');
    textGrad.addColorStop(1, '#ea580c');
    ctx.fillStyle = textGrad;
    ctx.font =
      symbol.length > 1
        ? '700 172px "Plus Jakarta Sans", sans-serif'
        : '600 206px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(symbol, size / 2, size * 0.465);

    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(244, 244, 245, 0.72)';
    ctx.font = '500 24px "JetBrains Mono", monospace';
    ctx.fillText(subLabel.toUpperCase(), size / 2, size * 0.77);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function UniverseCube3DCanvas({
  activeIndex,
  onSelectNext,
}: UniverseCube3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const targetIndexRef = useRef(activeIndex);

  useEffect(() => {
    targetIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.1, 6.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // Lighting
    scene.add(new THREE.HemisphereLight(0xfafafa, 0x261004, 0.65));
    const keyLight = new THREE.DirectionalLight(0xff8c42, 3.8);
    keyLight.position.set(3.5, 4.5, 5.0);
    scene.add(keyLight);

    const rimLeft = new THREE.DirectionalLight(0xe4e4e7, 2.0);
    rimLeft.position.set(-5.0, 2.0, -1.5);
    scene.add(rimLeft);

    const rimBottom = new THREE.PointLight(0xff6b1a, 12, 12, 1.5);
    rimBottom.position.set(0, -2.5, 2.2);
    scene.add(rimBottom);

    // Composite multi-part beveled monolith cube group
    const monolith = new THREE.Group();
    scene.add(monolith);

    const coreGeo = new RoundedBoxGeometry(2.1, 2.1, 2.1, 5, 0.24);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#191718'),
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    monolith.add(coreMesh);

    // Glowing molten-amber perimeter rail accent (wire edge cage around cube)
    const trimGeo = new RoundedBoxGeometry(2.13, 2.13, 2.13, 4, 0.24);
    const edgeGeo = new THREE.EdgesGeometry(trimGeo, 24);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xff7b29,
      transparent: true,
      opacity: 0.72,
    });
    monolith.add(new THREE.LineSegments(edgeGeo, edgeMat));
    trimGeo.dispose();

    // Four faceplates displaying XD CAPITAL's 4 disciplines
    const faceData = [
      { symbol: 'xd', label: 'Asset Mgmt', pos: [0, 0, 1.055], rotY: 0 },
      { symbol: '₹', label: 'Fund Mgmt', pos: [1.055, 0, 0], rotY: Math.PI / 2 },
      { symbol: '◆', label: 'Inv Banking', pos: [0, 0, -1.055], rotY: Math.PI },
      { symbol: '$', label: 'Proprietary', pos: [-1.055, 0, 0], rotY: -Math.PI / 2 },
    ];

    const plateGeo = new THREE.PlaneGeometry(1.72, 1.72);
    const createdTextures: THREE.CanvasTexture[] = [];
    const createdMats: THREE.Material[] = [];

    faceData.forEach((face) => {
      const tex = createFacePlateTexture(face.symbol, face.label, maxAniso);
      createdTextures.push(tex);
      const plateMat = new THREE.MeshPhysicalMaterial({
        map: tex,
        metalness: 0.42,
        roughness: 0.2,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        emissive: new THREE.Color('#ff6b1a'),
        emissiveMap: tex,
        emissiveIntensity: 0.42,
      });
      createdMats.push(plateMat);
      const plate = new THREE.Mesh(plateGeo, plateMat);
      plate.position.set(face.pos[0], face.pos[1], face.pos[2]);
      plate.rotation.y = face.rotY;
      monolith.add(plate);
    });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let disposed = false;
    let currentRotY = 0;
    let lastMs = performance.now();
    const startMs = lastMs;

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
          frameId = window.setTimeout(cb, 90);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const nowMs = performance.now();
      const dt = Math.min((nowMs - lastMs) / 1000, 0.08);
      lastMs = nowMs;
      const tSec = (nowMs - startMs) * 0.001;

      const targetYaw = -targetIndexRef.current * (Math.PI / 2);
      // Gentle living breathing oscillation around the selected discipline face
      const idleSwing = prefersReducedMotion ? 0 : Math.sin(tSec * 0.7) * 0.24;
      const targetAngle = targetYaw + idleSwing;

      currentRotY = THREE.MathUtils.damp(currentRotY, targetAngle, 4.2, dt);
      monolith.rotation.y = currentRotY;
      monolith.rotation.x = prefersReducedMotion
        ? 0.06
        : Math.cos(tSec * 0.58) * 0.08 + 0.05;
      monolith.position.y = prefersReducedMotion ? 0 : Math.sin(tSec * 1.1) * 0.08;

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      coreGeo.dispose();
      coreMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      plateGeo.dispose();
      createdMats.forEach((m) => m.dispose());
      createdTextures.forEach((t) => t.dispose());
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onSelectNext}
      aria-label="Interactive 3D XD CAPITAL monolith cube — click to cycle business disciplines"
      className="group relative mx-auto block h-[240px] w-[260px] sm:h-[290px] sm:w-[320px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B1A] rounded-2xl"
    >
      <div
        ref={mountRef}
        data-testid="universe-cube-3d"
        className="h-full w-full"
      />
    </button>
  );
}
