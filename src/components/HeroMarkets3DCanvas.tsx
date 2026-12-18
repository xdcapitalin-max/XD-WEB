import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type HeroMarketPillar = 'equities' | 'liquidity' | 'credit';

interface HeroMarkets3DCanvasProps {
  activePillar: HeroMarketPillar;
  onSelectPillar: (pillar: HeroMarketPillar) => void;
}

const PILLAR_CAMERA: Record<
  HeroMarketPillar,
  { yaw: number; pitch: number; roll: number }
> = {
  equities: { yaw: 0.16, pitch: 0.08, roll: -0.03 },
  liquidity: { yaw: -0.22, pitch: 0.14, roll: 0.04 },
  credit: { yaw: 0.34, pitch: -0.04, roll: 0.02 },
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
    posClass: 'left-[13%] top-[58%]',
  },
  {
    id: 'liquidity',
    label: '02 · Discipline',
    metric: 'Disciplined Capital',
    posClass: 'left-[48%] top-[6%]',
  },
  {
    id: 'credit',
    label: '03 · Perspective',
    metric: 'Enduring Value',
    posClass: 'right-[12%] top-[44%]',
  },
];

/**
 * Renders the official geometric "xd" brand emblem (bold "x", "d" with 4-point
 * star negative-space cutout, and dual shoulder sparkles) centered at (cx, cy).
 */
function drawXdLogoEmblem(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  fillStyle: string
) {
  ctx.save();
  ctx.translate(cx - 42.5 * scale, cy - 26.5 * scale);
  ctx.scale(scale, scale);
  ctx.fillStyle = fillStyle;

  // Geometric "x"
  ctx.beginPath();
  ctx.moveTo(2, 18);
  ctx.lineTo(13.5, 18);
  ctx.lineTo(19, 24.84);
  ctx.lineTo(24.5, 18);
  ctx.lineTo(36, 18);
  ctx.lineTo(24.75, 32);
  ctx.lineTo(36, 46);
  ctx.lineTo(24.5, 46);
  ctx.lineTo(19, 39.16);
  ctx.lineTo(13.5, 46);
  ctx.lineTo(2, 46);
  ctx.lineTo(13.25, 32);
  ctx.closePath();
  ctx.fill();

  // Geometric "d" with true 4-point star negative-space cutout
  ctx.beginPath();
  ctx.moveTo(56.5, 8);
  ctx.lineTo(67, 8);
  ctx.lineTo(67, 46);
  ctx.lineTo(56.5, 46);
  ctx.lineTo(56.5, 45.2);
  ctx.arc(50.8, 32, 14.4, Math.atan2(45.2 - 32, 56.5 - 50.8), Math.atan2(18.8 - 32, 56.5 - 50.8), false);
  ctx.closePath();

  // Inner 4-point star cutout (counter-clockwise / evenodd)
  ctx.moveTo(50.8, 22.3);
  ctx.quadraticCurveTo(51.6, 31.2, 60.5, 32);
  ctx.quadraticCurveTo(51.6, 32.8, 50.8, 41.7);
  ctx.quadraticCurveTo(50.0, 32.8, 41.1, 32);
  ctx.quadraticCurveTo(50.0, 31.2, 50.8, 22.3);
  ctx.closePath();
  ctx.fill('evenodd');

  // Dual 4-point sparkles
  ctx.beginPath();
  ctx.moveTo(73.5, 4.8);
  ctx.quadraticCurveTo(74.2, 10.1, 79.5, 10.8);
  ctx.quadraticCurveTo(74.2, 11.5, 73.5, 16.8);
  ctx.quadraticCurveTo(72.8, 11.5, 67.5, 10.8);
  ctx.quadraticCurveTo(72.8, 10.1, 73.5, 4.8);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(79.8, 14.8);
  ctx.quadraticCurveTo(80.2, 17.8, 83.2, 18.2);
  ctx.quadraticCurveTo(80.2, 18.6, 79.8, 21.6);
  ctx.quadraticCurveTo(79.4, 18.6, 76.4, 18.2);
  ctx.quadraticCurveTo(79.4, 17.8, 79.8, 14.8);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/**
 * Generates high-contrast stamped metallic face bump & color maps
 * for embossed bullion coins (engraved ring legend, shield crest, radial rays).
 */
function paintBullionArtwork(
  ctx: CanvasRenderingContext2D,
  size: number,
  palette: {
    fieldLight: string;
    fieldMid: string;
    fieldDark: string;
    rimLight: string;
    rimShadow: string;
    reliefLight: string;
    reliefShadow: string;
    medallionBg: string;
    textHighlight: string;
  }
) {
  const cx = size / 2;
  const cy = size / 2;

  // Radial/diagonal brushed metallic sheen across coin field
  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, palette.fieldLight);
  bgGrad.addColorStop(0.48, palette.fieldMid);
  bgGrad.addColorStop(1, palette.fieldDark);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric lathe micro-grooves
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  for (let r = 64; r < 225; r += 6) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Stepped dark-bright engraved inner track
  ctx.strokeStyle = palette.rimShadow;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, cy, 182, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = palette.rimLight;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 177, 0, Math.PI * 2);
  ctx.stroke();

  // Radial guilloche sun rays
  ctx.strokeStyle = palette.reliefShadow;
  ctx.lineWidth = 2;
  for (let i = 0; i < 56; i++) {
    const a = (i * Math.PI * 2) / 56;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
    ctx.lineTo(cx + Math.cos(a) * 172, cy + Math.sin(a) * 172);
    ctx.stroke();
  }

  // Embossed architectural shield centerpiece with drop shadow edge
  ctx.save();
  ctx.shadowColor = palette.rimShadow;
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 4;
  const shieldGrad = ctx.createLinearGradient(cx - 80, cy - 110, cx + 80, cy + 120);
  shieldGrad.addColorStop(0, palette.reliefLight);
  shieldGrad.addColorStop(0.55, palette.fieldLight);
  shieldGrad.addColorStop(1, palette.reliefShadow);
  ctx.fillStyle = shieldGrad;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 122);
  ctx.lineTo(cx + 92, cy - 22);
  ctx.lineTo(cx + 64, cy + 102);
  ctx.lineTo(cx, cy + 132);
  ctx.lineTo(cx - 64, cy + 102);
  ctx.lineTo(cx - 92, cy - 22);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Recessed circular seal + official stamped 'xd' star-cutout bullion hallmark
  ctx.fillStyle = palette.medallionBg;
  ctx.beginPath();
  ctx.arc(cx, cy, 55, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = palette.rimLight;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 51, 0, Math.PI * 2);
  ctx.stroke();

  drawXdLogoEmblem(ctx, cx, cy, 0.92, palette.textHighlight);

  // Outer raised rim collar
  const rimGrad = ctx.createLinearGradient(0, 0, size, size);
  rimGrad.addColorStop(0, palette.rimLight);
  rimGrad.addColorStop(0.5, palette.fieldMid);
  rimGrad.addColorStop(1, palette.rimShadow);
  ctx.strokeStyle = rimGrad;
  ctx.lineWidth = 26;
  ctx.beginPath();
  ctx.arc(cx, cy, 236, 0, Math.PI * 2);
  ctx.stroke();

  // Circular stamped bullion legend around perimeter
  const legend = '• XD CAPITAL • RESERVE BULLION • HIGHER STANDARD ';
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = palette.textHighlight;
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const rText = 205;
  for (let i = 0; i < legend.length; i++) {
    const angle = (i / legend.length) * Math.PI * 2;
    ctx.save();
    ctx.rotate(angle);
    ctx.fillText(legend[i], 0, -rText);
    ctx.restore();
  }
  ctx.restore();

  // Fine reeded collar beads
  ctx.fillStyle = palette.textHighlight;
  for (let i = 0; i < 64; i++) {
    const a = (i * Math.PI * 2) / 64;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 180, cy + Math.sin(a) * 180, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function createCoinFaceTextures(maxAnisotropy: number): {
  silverAlbedoMap: THREE.CanvasTexture;
  goldAlbedoMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const cx = size / 2;
  const cy = size / 2;

  const silverCanvas = document.createElement('canvas');
  silverCanvas.width = size;
  silverCanvas.height = size;
  const sCtx = silverCanvas.getContext('2d');

  const goldCanvas = document.createElement('canvas');
  goldCanvas.width = size;
  goldCanvas.height = size;
  const gCtx = goldCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  if (sCtx) {
    paintBullionArtwork(sCtx, size, {
      fieldLight: '#f1f5f9',
      fieldMid: '#cbd5e1',
      fieldDark: '#64748b',
      rimLight: '#ffffff',
      rimShadow: '#334155',
      reliefLight: '#ffffff',
      reliefShadow: '#475569',
      medallionBg: '#334155',
      textHighlight: '#f8fafc',
    });
  }

  if (gCtx) {
    paintBullionArtwork(gCtx, size, {
      fieldLight: '#fef08a',
      fieldMid: '#eab308',
      fieldDark: '#a16207',
      rimLight: '#fffbeb',
      rimShadow: '#713f12',
      reliefLight: '#fef9c3',
      reliefShadow: '#854d0e',
      medallionBg: '#713f12',
      textHighlight: '#fffdf2',
    });
  }

  if (bCtx && rCtx) {
    bCtx.fillStyle = '#242424';
    bCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#222222';
    rCtx.fillRect(0, 0, size, size);

    bCtx.strokeStyle = '#ffffff';
    bCtx.lineWidth = 26;
    bCtx.beginPath();
    bCtx.arc(cx, cy, 236, 0, Math.PI * 2);
    bCtx.stroke();

    bCtx.strokeStyle = '#d4d4d4';
    bCtx.lineWidth = 6;
    bCtx.beginPath();
    bCtx.arc(cx, cy, 180, 0, Math.PI * 2);
    bCtx.stroke();

    bCtx.strokeStyle = '#858585';
    bCtx.lineWidth = 2.4;
    for (let i = 0; i < 56; i++) {
      const a = (i * Math.PI * 2) / 56;
      bCtx.beginPath();
      bCtx.moveTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
      bCtx.lineTo(cx + Math.cos(a) * 174, cy + Math.sin(a) * 174);
      bCtx.stroke();
    }

    bCtx.fillStyle = '#eeeeee';
    bCtx.beginPath();
    bCtx.moveTo(cx, cy - 122);
    bCtx.lineTo(cx + 92, cy - 22);
    bCtx.lineTo(cx + 64, cy + 102);
    bCtx.lineTo(cx, cy + 132);
    bCtx.lineTo(cx - 64, cy + 102);
    bCtx.lineTo(cx - 92, cy - 22);
    bCtx.closePath();
    bCtx.fill();

    rCtx.fillStyle = '#848484';
    rCtx.beginPath();
    rCtx.moveTo(cx, cy - 122);
    rCtx.lineTo(cx + 92, cy - 22);
    rCtx.lineTo(cx + 64, cy + 102);
    rCtx.lineTo(cx, cy + 132);
    rCtx.lineTo(cx - 64, cy + 102);
    rCtx.lineTo(cx - 92, cy - 22);
    rCtx.closePath();
    rCtx.fill();

    bCtx.fillStyle = '#3c3c3c';
    bCtx.beginPath();
    bCtx.arc(cx, cy, 55, 0, Math.PI * 2);
    bCtx.fill();

    drawXdLogoEmblem(bCtx, cx, cy, 0.92, '#ffffff');
    drawXdLogoEmblem(rCtx, cx, cy, 0.92, '#c8c8c8');

    const legend = '• XD CAPITAL • RESERVE BULLION • HIGHER STANDARD ';
    bCtx.save();
    bCtx.translate(cx, cy);
    bCtx.fillStyle = '#fafafa';
    bCtx.font = 'bold 18px monospace';
    bCtx.textAlign = 'center';
    bCtx.textBaseline = 'middle';
    const rText = 205;
    for (let i = 0; i < legend.length; i++) {
      const angle = (i / legend.length) * Math.PI * 2;
      bCtx.save();
      bCtx.rotate(angle);
      bCtx.fillText(legend[i], 0, -rText);
      bCtx.restore();
    }
    bCtx.restore();
  }

  const silverAlbedoMap = new THREE.CanvasTexture(silverCanvas);
  silverAlbedoMap.colorSpace = THREE.SRGBColorSpace;
  silverAlbedoMap.anisotropy = maxAnisotropy;

  const goldAlbedoMap = new THREE.CanvasTexture(goldCanvas);
  goldAlbedoMap.colorSpace = THREE.SRGBColorSpace;
  goldAlbedoMap.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = maxAnisotropy;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = maxAnisotropy;

  return { silverAlbedoMap, goldAlbedoMap, bumpMap, roughnessMap };
}

/**
 * Generates vertical reeded/milled grooves along the cylindrical coin rim.
 */
function createReededEdgeBumpMap(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 512;
  const height = 32;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#333333';
    ctx.fillRect(0, 0, width, height);
    const teeth = 128;
    const step = width / teeth;
    for (let i = 0; i < teeth; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#181818';
      ctx.fillRect(i * step, 0, step * 0.52, height);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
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
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : isCompactMobile
        ? Math.min(window.devicePixelRatio || 1, 1.35)
        : Math.min(window.devicePixelRatio || 1, 1.85)
    );
    renderer.shadowMap.enabled = !isSoftwareGl && !isCompactMobile;

    const w0 = mountEl.clientWidth || 720;
    const h0 = mountEl.clientHeight || 345;
    renderer.setSize(w0, h0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      31,
      w0 / Math.max(h0, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.04, 6.45);
    camera.lookAt(0, 0, 0);

    // Balanced slate studio environment + crisp front diffusion so flat coin faces gleam brightly without dark dead-zones
    const studioScene = new THREE.Scene();
    studioScene.background = new THREE.Color(0x3a4250);
    const softboxGeo = new THREE.PlaneGeometry(1, 1);
    const softboxes: Array<{
      pos: [number, number, number];
      lookAt: [number, number, number];
      scale: [number, number];
      color: number;
    }> = [
      { pos: [0.0, 0.3, 8.2], lookAt: [0, 0, 0], scale: [12.0, 8.0], color: 0xe6ecf5 },
      { pos: [-5.5, 4.8, 5.5], lookAt: [0, 0, 0], scale: [6.0, 4.2], color: 0xffffff },
      { pos: [-5.8, -3.4, 5.2], lookAt: [0, 0, 0], scale: [5.5, 3.6], color: 0xdbe4ef },
      { pos: [5.2, 3.8, 5.5], lookAt: [0, 0, 0], scale: [5.0, 3.4], color: 0xfef3c7 },
      { pos: [5.6, -3.5, 5.0], lookAt: [0, 0, 0], scale: [5.4, 3.8], color: 0xfde047 },
      { pos: [0.0, 6.0, -4.5], lookAt: [0, 0, 0], scale: [9.0, 3.5], color: 0xe2e8f0 },
    ];
    const softboxMats: THREE.MeshBasicMaterial[] = [];
    softboxes.forEach((sb) => {
      const mat = new THREE.MeshBasicMaterial({
        color: sb.color,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(softboxGeo, mat);
      mesh.position.set(...sb.pos);
      mesh.scale.set(sb.scale[0], sb.scale[1], 1);
      mesh.lookAt(...sb.lookAt);
      studioScene.add(mesh);
      softboxMats.push(mat);
    });
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(studioScene, 0.032);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();
    softboxGeo.dispose();
    softboxMats.forEach((m) => m.dispose());

    // Crisp studio directional lights pairing platinum silver key & gentle warm gold fill
    const hemi = new THREE.HemisphereLight(0xffffff, 0x52525b, 1.15);
    scene.add(hemi);

    const frontKey = new THREE.DirectionalLight(0xffffff, 2.2);
    frontKey.position.set(-1.5, 2.5, 6.0);
    scene.add(frontKey);

    const silverCoolKey = new THREE.DirectionalLight(0xf1f5f9, 2.0);
    silverCoolKey.position.set(-5.0, 4.2, 3.8);
    scene.add(silverCoolKey);

    const goldWarmKey = new THREE.DirectionalLight(0xffe082, 1.65);
    goldWarmKey.position.set(5.2, -1.8, 4.5);
    scene.add(goldWarmKey);

    const rimBack = new THREE.DirectionalLight(0xe4e4e7, 1.3);
    rimBack.position.set(0.0, 4.2, -4.8);
    scene.add(rimBack);

    const helixGroup = new THREE.Group();
    scene.add(helixGroup);

    const maxAnisotropy = Math.min(
      renderer.capabilities.getMaxAnisotropy?.() || 4,
      8
    );
    const {
      silverAlbedoMap,
      goldAlbedoMap,
      bumpMap: faceBumpMap,
      roughnessMap: faceRoughMap,
    } = createCoinFaceTextures(maxAnisotropy);
    const reededEdgeBump = createReededEdgeBumpMap(maxAnisotropy);

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [
      silverAlbedoMap,
      goldAlbedoMap,
      faceBumpMap,
      faceRoughMap,
      reededEdgeBump,
    ];

    // Shared bullion coin geometries
    const coinRadius = 0.74;
    const coinThickness = 0.088;
    const radSegs = isCompactMobile ? 42 : 64;

    const rimCylGeo = new THREE.CylinderGeometry(
      coinRadius,
      coinRadius,
      coinThickness,
      radSegs,
      1,
      true
    );
    const faceGeo = new THREE.CircleGeometry(coinRadius * 0.992, radSegs);
    const collarGeo = new THREE.TorusGeometry(
      coinRadius * 0.98,
      0.017,
      10,
      radSegs
    );
    disposableGeometries.push(rimCylGeo, faceGeo, collarGeo);

    // Build 19-coin twisting S-ribbon cascade with fanned silver & gold faces
    const COIN_COUNT = 19;
    interface CoinNode {
      group: THREE.Group;
      basePos: THREE.Vector3;
      baseRot: THREE.Euler;
      u: number;
    }
    const coinNodes: CoinNode[] = [];

    const silverFaceMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f6f9,
      map: silverAlbedoMap,
      metalness: 0.76,
      roughness: 0.24,
      roughnessMap: faceRoughMap,
      bumpMap: faceBumpMap,
      bumpScale: 0.04,
      clearcoat: 0.55,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.25,
    });

    const gunmetalSilverFaceMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd2dc,
      map: silverAlbedoMap,
      metalness: 0.78,
      roughness: 0.26,
      roughnessMap: faceRoughMap,
      bumpMap: faceBumpMap,
      bumpScale: 0.04,
      clearcoat: 0.48,
      envMapIntensity: 1.2,
    });

    const brushedGoldFaceMat = new THREE.MeshPhysicalMaterial({
      color: 0xffd54f,
      map: goldAlbedoMap,
      emissive: 0x6b4b06,
      emissiveIntensity: 0.16,
      metalness: 0.74,
      roughness: 0.22,
      roughnessMap: faceRoughMap,
      bumpMap: faceBumpMap,
      bumpScale: 0.04,
      clearcoat: 0.65,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.35,
    });

    const silverEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xd0d5dd,
      metalness: 0.88,
      roughness: 0.24,
      bumpMap: reededEdgeBump,
      bumpScale: 0.04,
      envMapIntensity: 1.3,
    });

    const goldEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xf5c43d,
      emissive: 0x4d3404,
      emissiveIntensity: 0.14,
      metalness: 0.88,
      roughness: 0.2,
      bumpMap: reededEdgeBump,
      bumpScale: 0.04,
      envMapIntensity: 1.4,
    });

    disposableMaterials.push(
      silverFaceMat,
      gunmetalSilverFaceMat,
      brushedGoldFaceMat,
      silverEdgeMat,
      goldEdgeMat
    );

    // Smooth S-coil spline matching the sculptural silhouette from reference
    const cascadeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.34, 0.66, -0.68),
      new THREE.Vector3(-1.38, 0.24, -0.22),
      new THREE.Vector3(-1.05, -0.36, 0.34),
      new THREE.Vector3(-0.02, 0.02, 0.06),
      new THREE.Vector3(1.06, 0.22, -0.45),
      new THREE.Vector3(1.3, -0.32, 0.06),
      new THREE.Vector3(0.5, -0.58, 0.62),
    ]);
    const sampledPositions = cascadeCurve.getSpacedPoints(COIN_COUNT - 1);

    // Keyframe orientation knots along u=[0, 0.22, 0.42, 0.52, 0.68, 0.84, 1.0]
    const rotKnots: Array<{ u: number; rx: number; ry: number; rz: number }> = [
      { u: 0.0, rx: 0.32, ry: -0.22, rz: 0.18 },
      { u: 0.22, rx: 0.26, ry: 0.16, rz: 0.1 },
      { u: 0.42, rx: 0.38, ry: 1.06, rz: -0.28 },
      { u: 0.52, rx: 0.2, ry: 1.52, rz: -0.6 },
      { u: 0.68, rx: -0.24, ry: 1.88, rz: -0.34 },
      { u: 0.84, rx: -0.28, ry: 2.66, rz: -0.14 },
      { u: 1.0, rx: -0.22, ry: 2.98, rz: 0.12 },
    ];

    const evalRot = (u: number): [number, number, number] => {
      for (let k = 0; k < rotKnots.length - 1; k++) {
        const a = rotKnots[k];
        const b = rotKnots[k + 1];
        if (u >= a.u && u <= b.u) {
          const t = (u - a.u) / Math.max(b.u - a.u, 0.0001);
          const s = t * t * (3 - 2 * t);
          return [
            THREE.MathUtils.lerp(a.rx, b.rx, s),
            THREE.MathUtils.lerp(a.ry, b.ry, s),
            THREE.MathUtils.lerp(a.rz, b.rz, s),
          ];
        }
      }
      const last = rotKnots[rotKnots.length - 1];
      return [last.rx, last.ry, last.rz];
    };

    for (let i = 0; i < COIN_COUNT; i++) {
      const u = i / (COIN_COUNT - 1);
      const coinGroup = new THREE.Group();

      // Graduated bullion transition: left/upper wing in pure chrome silver -> center gold rims -> right/front radiant 24K gold
      const isGoldEdge = u > 0.44;
      const frontMat =
        u > 0.66
          ? brushedGoldFaceMat
          : u < 0.2
          ? gunmetalSilverFaceMat
          : silverFaceMat;
      const backMat = u >= 0.72 ? brushedGoldFaceMat : silverFaceMat;
      const edgeMat = isGoldEdge ? goldEdgeMat : silverEdgeMat;

      // 1. Reeded Cylindrical Rim (axis along Z so faces lie on +Z / -Z)
      const cyl = new THREE.Mesh(rimCylGeo, edgeMat);
      cyl.rotation.x = Math.PI / 2;
      coinGroup.add(cyl);

      // 2. Front Stamped Relief Face (+Z)
      const frontFace = new THREE.Mesh(faceGeo, frontMat);
      frontFace.position.z = coinThickness * 0.5 + 0.001;
      coinGroup.add(frontFace);

      // 3. Back Stamped Relief Face (-Z)
      const backFace = new THREE.Mesh(faceGeo, backMat);
      backFace.position.z = -coinThickness * 0.5 - 0.001;
      backFace.rotation.y = Math.PI;
      coinGroup.add(backFace);

      // 4. Beveled Outer Rim Collars
      const frontCollar = new THREE.Mesh(collarGeo, edgeMat);
      frontCollar.position.z = coinThickness * 0.46;
      coinGroup.add(frontCollar);

      const backCollar = new THREE.Mesh(collarGeo, edgeMat);
      backCollar.position.z = -coinThickness * 0.46;
      coinGroup.add(backCollar);

      const pos = sampledPositions[i];
      const [rx, ry, rz] = evalRot(u);

      coinGroup.position.copy(pos);
      coinGroup.rotation.set(rx, ry, rz);

      helixGroup.add(coinGroup);
      coinNodes.push({
        group: coinGroup,
        basePos: pos.clone(),
        baseRot: new THREE.Euler(rx, ry, rz),
        u,
      });
    }

    // Subtle floating metallic micro-glints orbiting around the coin cascade
    const glintCount = isCompactMobile ? 16 : 28;
    const glintPositions = new Float32Array(glintCount * 3);
    for (let i = 0; i < glintCount; i++) {
      const a = (i * 137.5 * Math.PI) / 180;
      const r = 1.85 + (i % 5) * 0.24;
      glintPositions[i * 3] = Math.cos(a) * r * 1.35;
      glintPositions[i * 3 + 1] = Math.sin(a) * r * 0.55;
      glintPositions[i * 3 + 2] = -0.6 + ((i * 17) % 10) * 0.14;
    }
    const glintsGeo = new THREE.BufferGeometry();
    glintsGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(glintPositions, 3)
    );
    const glintsMat = new THREE.PointsMaterial({
      color: 0xc89b3c,
      size: 0.036,
      transparent: true,
      opacity: 0.5,
    });
    disposableGeometries.push(glintsGeo);
    disposableMaterials.push(glintsMat);
    const glintField = new THREE.Points(glintsGeo, glintsMat);
    helixGroup.add(glintField);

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
      const h = mountEl.clientHeight || 345;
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
    let currentRoll = PILLAR_CAMERA[pillarRef.current].roll;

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
      const sway = Math.sin(elapsedSec * 0.65) * 0.1;

      currentYaw = THREE.MathUtils.damp(
        currentYaw,
        cfg.yaw + sway + ptr.x * 0.24,
        4.2,
        delta
      );
      currentPitch = THREE.MathUtils.damp(
        currentPitch,
        cfg.pitch + ptr.y * 0.12,
        4.2,
        delta
      );
      currentRoll = THREE.MathUtils.damp(currentRoll, cfg.roll, 4.2, delta);

      helixGroup.rotation.y = currentYaw;
      helixGroup.rotation.x = currentPitch;
      helixGroup.rotation.z = currentRoll;

      // Living metallic ripple wave cascading across all 19 silver & gold coins
      coinNodes.forEach((node) => {
        const wavePhase = elapsedSec * 1.65 - node.u * Math.PI * 2.4;
        const floatY = Math.sin(wavePhase) * 0.065;
        const floatZ = Math.cos(wavePhase * 0.85) * 0.045;
        const twistY = Math.cos(wavePhase) * 0.18;
        const twistX = Math.sin(wavePhase * 0.9) * 0.09;

        node.group.position.set(
          node.basePos.x,
          node.basePos.y + floatY,
          node.basePos.z + floatZ
        );
        node.group.rotation.set(
          node.baseRot.x + twistX,
          node.baseRot.y + twistY,
          node.baseRot.z
        );
      });

      glintField.rotation.y = elapsedSec * 0.06;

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
      disposableTextures.forEach((t) => t.dispose());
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
        aria-label="Interactive 3D cascading silver and gold bullion coins sculpture"
        className="h-[290px] sm:h-[335px] lg:h-[365px] w-full select-none touch-pan-y"
      />

      {/* Interactive Callout Hotspots */}
      {HOTSPOTS.map((spot) => {
        const isActive = activePillar === spot.id;
        return (
          <button
            key={spot.id}
            type="button"
            onClick={() => onSelectPillar(spot.id)}
            aria-pressed={isActive}
            className={`group absolute ${spot.posClass} -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8862D]`}
          >
            <span
              className={`relative flex h-7 w-7 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-110 ${
                isActive
                  ? 'border-[#B8862D] bg-[#FFFBEB] shadow-[0_0_20px_rgba(184,134,45,0.45)]'
                  : 'border-black/25 bg-white/95 shadow-sm'
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  isActive ? 'bg-[#B8862D]' : 'bg-[#18181B]'
                }`}
              />
            </span>
            <span
              className={`hidden md:flex flex-col items-start rounded-xl border px-3 py-1.5 text-left transition-all ${
                isActive
                  ? 'border-[#B8862D]/45 bg-white/74 text-black shadow-[0_14px_30px_-12px_rgba(184,134,45,0.28),inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1.5px_1px_rgba(255,251,235,0.88),inset_0_0_10px_rgba(184,134,45,0.1)]'
                  : 'border-black/14 bg-white/68 text-[#27272A] shadow-[0_12px_26px_-12px_rgba(9,9,11,0.16),inset_0_1.5px_1px_rgba(255,255,255,0.98),inset_0_-1.5px_1px_rgba(255,255,255,0.85),inset_0_0_9px_rgba(15,23,42,0.08)] group-hover:border-black/25'
              }`}
            >
              <span className="text-[10px] font-medium text-[#52525B] leading-tight whitespace-nowrap">
                {spot.label}
              </span>
              <span className="font-mono-data text-[11px] font-semibold text-[#9A6F18] leading-tight whitespace-nowrap">
                {spot.metric}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
