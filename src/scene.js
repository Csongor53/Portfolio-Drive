import * as THREE from 'three';

export const spawn = { x: 0, z: 5 };
export const zone = { x: 0, z: -4.5, radius: 2.4 };
export const bounds = { minX: -5.8, maxX: 5.8, minZ: -8.7, maxZ: 8.7 };

function mesh(parent, geometry, color, x, y, z) {
  const part = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color }));
  part.position.set(x, y, z);
  parent.add(part);
  return part;
}

function box(parent, width, height, depth, color, x, y, z) {
  return mesh(parent, new THREE.BoxGeometry(width, height, depth), color, x, y, z);
}

function makeCar(scene) {
  const car = new THREE.Group();
  scene.add(car);
  box(car, 1.28, 0.43, 2.2, 0xead8a7, 0, 0.58, 0);
  box(car, 1.04, 0.36, 0.92, 0x284049, 0, 0.94, 0.16);
  box(car, 1.07, 0.09, 0.96, 0xe9a353, 0, 1.15, 0.16);
  box(car, 0.86, 0.14, 0.13, 0xe9a353, 0, 0.64, -1.12);
  for (const x of [-0.63, 0.63]) {
    for (const z of [-0.69, 0.69]) {
      const wheel = mesh(car, new THREE.CylinderGeometry(0.33, 0.33, 0.27, 12), 0x253032, x, 0.33, z);
      wheel.rotation.z = Math.PI / 2;
    }
  }
  return car;
}

function makeCourse(scene) {
  box(scene, 14, 0.38, 20, 0x638d76, 0, -0.22, 0);
  box(scene, 6.7, 0.09, 18.6, 0x364e53, 0, -0.02, 0);
  for (const x of [-3.23, 3.23]) {
    box(scene, 0.09, 0.02, 17.9, 0xb9c9b3, x, 0.04, 0);
  }
  for (let z = -8; z <= 8; z += 1.6) {
    box(scene, 0.09, 0.02, 0.62, 0xc3b788, 0, 0.045, z);
  }

  const ring = mesh(scene, new THREE.RingGeometry(zone.radius - 0.085, zone.radius, 48), 0xffad59, zone.x, 0.065, zone.z);
  ring.rotation.x = -Math.PI / 2;
  box(scene, 1.32, 0.24, 1.06, 0xb56b3c, 2.45, 0.15, zone.z);
  mesh(scene, new THREE.OctahedronGeometry(0.72), 0xffad59, 2.45, 1.06, zone.z);
  for (const [x, z, scale] of [[-5.3,-7,1.3], [5.1,-7.7,1.35], [5.4,-2,1.1], [-5,-1.7,1.05], [4.85,4,0.9], [-5.4,6.7,1.2], [5.5,7.8,0.8]]) {
    box(scene, 0.25, 0.75 * scale, 0.25, 0x584638, x, 0.37 * scale, z);
    mesh(scene, new THREE.ConeGeometry(0.85 * scale, 2.05 * scale, 6), 0x346955, x, 1.42 * scale, z);
  }
}

export function createScene(viewport) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xbfcec7);
  const camera = new THREE.OrthographicCamera(-12, 12, 10, -10, 0.1, 100);
  camera.position.set(0, 19, 17);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  viewport.append(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');

  scene.add(new THREE.HemisphereLight(0xfff0d7, 0x526d61, 2.5));
  const keyLight = new THREE.DirectionalLight(0xffebce, 2);
  keyLight.position.set(-5, 9, 3);
  scene.add(keyLight);
  makeCourse(scene);
  const car = makeCar(scene);

  function resize() {
    const { clientWidth: width, clientHeight: height } = viewport;
    if (!width || !height) return;
    const aspect = width / height;
    const halfHeight = Math.max(9.3, 7.5 / aspect);
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  new ResizeObserver(resize).observe(viewport);
  resize();
  return { scene, camera, renderer, car };
}
