import * as THREE from 'three';
import { getJourneyPixelRatio } from '@/lib/three/capabilities';
import type { JourneySceneOptions, JourneySceneVariant } from '../catalog';

export interface JourneyScenePalette {
  ribbon: string;
  node: string;
  glow: string;
}

const JOURNEY_SCENE_PALETTES: Record<JourneySceneVariant, JourneyScenePalette> = {
  wonder: { ribbon: '#f59a57', node: '#f3c84b', glow: '#fff8ec' },
  courage: { ribbon: '#64cdb1', node: '#f7688e', glow: '#fff8ec' },
  curiosity: { ribbon: '#69b8e8', node: '#8174d8', glow: '#fff8ec' },
  celebration: { ribbon: '#f7688e', node: '#f3c84b', glow: '#fff8ec' },
  possibility: { ribbon: '#8174d8', node: '#69b8e8', glow: '#fff8ec' },
};

const DEFAULT_SCENE_OPTIONS: JourneySceneOptions = {
  variant: 'wonder',
  speed: 0.8,
  density: 1,
  orbitScale: 1,
  interactive: true,
};

const SCENE_POINT_SEED = 19;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function normalizeNumber(value: number | undefined, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

export function getJourneyScenePalette(variant: JourneySceneVariant): JourneyScenePalette {
  return JOURNEY_SCENE_PALETTES[variant];
}

export function normalizeJourneySceneOptions(
  options: Partial<JourneySceneOptions> = {},
): JourneySceneOptions {
  return {
    variant: options.variant ?? DEFAULT_SCENE_OPTIONS.variant,
    speed: clamp(normalizeNumber(options.speed, DEFAULT_SCENE_OPTIONS.speed), 0, 2),
    density: clamp(normalizeNumber(options.density, DEFAULT_SCENE_OPTIONS.density), 0.5, 2),
    orbitScale: clamp(
      normalizeNumber(options.orbitScale, DEFAULT_SCENE_OPTIONS.orbitScale),
      0.7,
      1.4,
    ),
    interactive: options.interactive ?? DEFAULT_SCENE_OPTIONS.interactive,
  };
}

function fract(value: number): number {
  return value - Math.floor(value);
}

function seeded(index: number, salt: number): number {
  return fract(Math.sin((index + 1) * (salt + SCENE_POINT_SEED) * 12.9898) * 43758.5453);
}

export function createJourneyParticlePositions(count: number, seed = SCENE_POINT_SEED): number[] {
  return Array.from({ length: Math.max(0, count) * 3 }, (_, index) => {
    const particleIndex = Math.floor(index / 3);
    const axis = index % 3;
    const value = seeded(particleIndex + seed, axis + 1);
    return (value * 2 - 1) * (axis === 2 ? 1.4 : 2.7);
  });
}

function disposeMaterial(material: THREE.Material | THREE.Material[]): void {
  if (Array.isArray(material)) {
    material.forEach((entry) => entry.dispose());
    return;
  }
  material.dispose();
}

export interface JourneySceneRenderer {
  resize(width: number, height: number): void;
  render(now: number): void;
  setPointer(x: number, y: number): void;
  dispose(): void;
}

export function createJourneySceneRenderer(
  canvas: HTMLCanvasElement,
  getOptions: () => JourneySceneOptions,
): JourneySceneRenderer {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 0, 7.2);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
      failIfMajorPerformanceCaveat: true,
    });
  } catch (error) {
    throw new Error('Journey WebGL renderer could not be created.', { cause: error });
  }

  renderer.setPixelRatio(getJourneyPixelRatio());
  renderer.setClearColor(0x000000, 0);

  const root = new THREE.Group();
  root.rotation.x = -0.08;
  scene.add(root);

  const particlesGeometry = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(createJourneyParticlePositions(480));
  particlesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(particlePositions, 3));
  const particlesMaterial = new THREE.PointsMaterial({
    color: JOURNEY_SCENE_PALETTES.wonder.glow,
    size: 0.035,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
  });
  const particles = new THREE.Points(particlesGeometry, particlesMaterial);
  root.add(particles);

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.4, -1.6, 0),
    new THREE.Vector3(-1.2, -0.4, 0.25),
    new THREE.Vector3(0, 0.4, -0.1),
    new THREE.Vector3(1.1, 0.95, 0.2),
    new THREE.Vector3(2.35, 1.65, 0),
  ]);
  const ribbonGeometry = new THREE.TubeGeometry(curve, 160, 0.035, 8, false);
  const ribbonMaterial = new THREE.MeshBasicMaterial({
    color: JOURNEY_SCENE_PALETTES.wonder.ribbon,
    transparent: true,
    opacity: 0.82,
  });
  root.add(new THREE.Mesh(ribbonGeometry, ribbonMaterial));

  const nodeGeometries: THREE.BufferGeometry[] = [];
  const nodeMaterials: THREE.MeshBasicMaterial[] = [];
  const nodes = curve.getPoints(4).map((position, index) => {
    const geometry = new THREE.SphereGeometry(index === 4 ? 0.16 : 0.1, 18, 18);
    const material = new THREE.MeshBasicMaterial({
      color: JOURNEY_SCENE_PALETTES.wonder.node,
      transparent: true,
      opacity: index === 4 ? 0.95 : 0.86,
    });
    const node = new THREE.Mesh(geometry, material);
    node.position.copy(position);
    nodeGeometries.push(geometry);
    nodeMaterials.push(material);
    root.add(node);
    return node;
  });

  const portalGeometry = new THREE.TorusGeometry(0.42, 0.025, 8, 64);
  const portalMaterial = new THREE.MeshBasicMaterial({
    color: JOURNEY_SCENE_PALETTES.wonder.glow,
    transparent: true,
    opacity: 0.58,
  });
  const portal = new THREE.Mesh(portalGeometry, portalMaterial);
  portal.position.copy(nodes[nodes.length - 1]?.position ?? new THREE.Vector3(2.35, 1.65, 0));
  portal.rotation.y = Math.PI / 2;
  root.add(portal);

  let responsiveScale = 1;
  let pointerX = 0;
  let pointerY = 0;
  let elapsed = 0;
  let disposed = false;

  return {
    resize(width, height) {
      if (disposed) return;
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
      renderer.setSize(Math.max(1, width), Math.max(1, height), false);
      responsiveScale = width < 640 ? 0.82 : width < 960 ? 0.94 : 1;
      root.scale.setScalar(responsiveScale);
    },
    render(now) {
      if (disposed) return;
      const options = normalizeJourneySceneOptions(getOptions());
      const palette = getJourneyScenePalette(options.variant);
      const delta = elapsed === 0 ? 0 : Math.min(0.1, Math.max(0, (now - elapsed) * 0.001));
      elapsed = now;
      const seconds = now * 0.001;

      ribbonMaterial.color.set(palette.ribbon);
      particlesMaterial.color.set(palette.glow);
      particlesMaterial.size = 0.025 + options.density * 0.018;
      particlesMaterial.opacity = 0.2 + options.density * 0.28;
      portalMaterial.color.set(palette.glow);
      nodeMaterials.forEach((material, index) => {
        material.color.set(index === nodes.length - 1 ? palette.node : palette.ribbon);
      });

      root.scale.setScalar(responsiveScale * options.orbitScale);
      const motion = options.speed * Math.max(delta, 0.001);
      root.rotation.y += motion * 0.00065;
      particles.rotation.y += motion * 0.0011;
      portal.rotation.z += motion * 0.0014;
      if (options.interactive) {
        root.rotation.x += (pointerY * 0.08 - root.rotation.x) * 0.04;
        root.rotation.z += (-pointerX * 0.08 - root.rotation.z) * 0.04;
      }
      portal.scale.setScalar(1 + Math.sin(seconds * 1.6) * 0.05);
      renderer.render(scene, camera);
    },
    setPointer(x, y) {
      pointerX = clamp(x, -1, 1);
      pointerY = clamp(y, -1, 1);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      particlesGeometry.dispose();
      disposeMaterial(particlesMaterial);
      ribbonGeometry.dispose();
      disposeMaterial(ribbonMaterial);
      nodeGeometries.forEach((geometry) => geometry.dispose());
      nodeMaterials.forEach((material) => disposeMaterial(material));
      portalGeometry.dispose();
      disposeMaterial(portalMaterial);
      renderer.dispose();
    },
  };
}
