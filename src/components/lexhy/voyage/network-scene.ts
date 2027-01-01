// Browser only: imported dynamically by voyage.tsx.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { Pose } from "./timeline";
import { LOGO_DESIGNS, SLICE_COUNT, portalSliceAt, sliceAt, sliceLayout } from "./logo-slices";

const STAGE = 0x0f231d;
const IVORY = 0xf4ecda;
const WATER = 0x0d241b;
const FLOOR = -2.15;

export type NetworkScene = {
  resize: (width: number, height: number) => void;
  render: (pose: Pose, time: number, dragYaw: number, dragPitch: number) => void;
  dispose: () => void;
};

// Traced from the Lexhy logo (100 x 100 artboard): two interlocking L shapes.
const EMBLEM: [number, number][][] = [
  [[5, 15], [35, 15], [35, 62], [58, 62], [58, 90], [5, 90]],
  [[42, 10], [95, 10], [95, 85], [65, 85], [65, 38], [42, 38]],
];
const EMBLEM_SCALE = 1 / 48;
const toEmblem = (x: number, y: number) =>
  new THREE.Vector2((x - 50) * EMBLEM_SCALE, (50 - y) * EMBLEM_SCALE);

function roundedShape(points: [number, number][], radius: number) {
  const corners = points.map(([x, y]) => toEmblem(x, y));
  const shape = new THREE.Shape();
  corners.forEach((corner, i) => {
    const previous = corners[(i + corners.length - 1) % corners.length] as THREE.Vector2;
    const next = corners[(i + 1) % corners.length] as THREE.Vector2;
    const a = corner.clone().add(previous.clone().sub(corner).setLength(radius));
    const b = corner.clone().add(next.clone().sub(corner).setLength(radius));
    if (i === 0) shape.moveTo(a.x, a.y);
    else shape.lineTo(a.x, a.y);
    shape.quadraticCurveTo(corner.x, corner.y, b.x, b.y);
  });
  shape.closePath();
  return shape;
}

export function createNetworkScene(canvas: HTMLCanvasElement): NetworkScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(STAGE, 9, 19);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.85;

  const camera = new THREE.PerspectiveCamera(35, 1, 0.5, 40);

  const key = new THREE.DirectionalLight(0xffdfae, 2.4);
  key.position.set(-1.5, 8, 2.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 9;
  key.shadow.intensity = 0.55;
  const front = new THREE.DirectionalLight(0xffe6bd, 1.1);
  front.position.set(1.5, 1, 6);
  const rim = new THREE.DirectionalLight(0x8fd1bb, 0.9);
  rim.position.set(4, 2, -4);
  // A pool of warm light on the water that follows the network.
  const pool = new THREE.SpotLight(0xffd9a0, 55, 22, 0.5, 1, 2);
  pool.position.set(0, 5, 1.5);
  scene.add(key, front, rim, pool, pool.target);

  const logoFace = new THREE.MeshStandardMaterial({ color: IVORY, metalness: 0, roughness: 0.84 });
  const logoEdge = new THREE.MeshStandardMaterial({ color: 0x243a34, metalness: 0.25, roughness: 0.65 });

  const network = new THREE.Group();
  const emblem = new THREE.Group();
  network.add(emblem);
  scene.add(network);

  // The Lexhy silhouette is itself the threshold: no separate decorative frame.
  const slices: THREE.Mesh[] = [];

  const depth = 0.028;
  for (let i = 0; i < SLICE_COUNT; i++) {
    const points = EMBLEM[i % 2];
    if (!points) continue;
    const home = sliceLayout(i, 0);
    const geometry = new THREE.ExtrudeGeometry(roundedShape(points, 3 * EMBLEM_SCALE), {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.002,
      bevelSize: 0.002,
      bevelSegments: 2,
      curveSegments: 12,
    });
    geometry.translate(-home.x, -home.y, -depth / 2);
    const mesh = new THREE.Mesh(geometry, [logoFace, logoEdge]);
    mesh.name = `Lexhy L slice ${i + 1}`;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    emblem.add(mesh);
    slices.push(mesh);
  }

  // Plain ground beneath the clean Lexhy mark.
  const waterMaterial = new THREE.MeshStandardMaterial({
    color: WATER,
    roughness: 0.75,
    metalness: 0.15,
    transparent: true,
  });
  const water = new THREE.Mesh(new THREE.CircleGeometry(30, 72), waterMaterial);
  water.rotation.x = -Math.PI / 2;
  water.position.y = FLOOR;
  water.receiveShadow = true;
  scene.add(water);

  return {
    resize(width, height) {
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
    },
    render(pose, time, dragYaw, dragPitch) {
      const portal = pose.assembly === 0 && pose.connections === 0;
      const progress = portal ? Math.min(1, Math.max(0, (pose.gate - 0.72) / 0.28)) : 0;
      const zoom = progress * progress * progress * (progress * (progress * 6 - 15) + 10);
      const cameraZ = 8.5 - zoom * 12;
      camera.position.set(0, pose.camY, cameraZ);
      camera.lookAt(0, -0.15, Math.min(0, cameraZ - 2));
      canvas.dataset["portalCameraZ"] = cameraZ.toFixed(3);
      network.position.set(pose.x, pose.y, 0);
      network.scale.setScalar(pose.s);
      emblem.rotation.set(
        dragPitch * pose.connections + pose.pitch * 0.35,
        pose.turn + (dragYaw + time * 0.18) * pose.connections,
        time * 0.12 * pose.connections,
      );
      canvas.dataset["logoRotation"] = emblem.rotation.z.toFixed(3);
      slices.forEach((slice, i) => {
        const plate = portal
          ? portalSliceAt(i, pose.gate)
          : sliceAt(i, pose.assembly);
        slice.position.set(plate.x, plate.y, plate.z);
        slice.rotation.set(plate.rx, plate.ry, plate.rz);
        slice.scale.setScalar(plate.scale);
      });
      canvas.dataset["logoDesign"] = LOGO_DESIGNS[Math.round(pose.assembly)] ?? "mark";
      canvas.dataset["logoSlices"] = String(slices.length);
      canvas.dataset["doorOpening"] = (pose.assembly === 0 && pose.connections === 0 ? pose.gate : 0).toFixed(3);
      canvas.dataset["connectionsVisible"] = "false";
      pool.position.x = pose.x;
      pool.target.position.set(pose.x, FLOOR, 0);

      waterMaterial.opacity = pose.ground;
      water.visible = pose.ground > 0.01;
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material: THREE.Material) => material.dispose());
        }
      });
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
