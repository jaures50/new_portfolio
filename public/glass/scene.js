import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

const shapeUrl = '/glass/prism.svg';

function createGlassMaterial() {
  const glass = new THREE.MeshPhysicalMaterial({
    color: '#f5f8ff',
    metalness: 0,
    roughness: 0.035,
    transmission: 1,
    thickness: 0.55,
    ior: 1.46,
    attenuationColor: new THREE.Color('#dce8ff'),
    attenuationDistance: 7,
    clearcoat: 0.7,
    clearcoatRoughness: 0.02,
    iridescence: 0.55,
    iridescenceIOR: 1.3,
    iridescenceThicknessRange: [100, 420],
    envMapIntensity: 1.1,
    side: THREE.DoubleSide,
  });

  glass.onBeforeCompile = (shader) => {
    shader.uniforms.uChromaticSpread = { value: 0.018 };
    shader.fragmentShader = `uniform float uChromaticSpread;\n${shader.fragmentShader}`;
    const transmission = THREE.ShaderChunk.transmission_fragment.replace(
      /vec4 transmitted = getIBLVolumeRefraction\([\s\S]*?\);/,
      `float chromaticSpread = uChromaticSpread * mix(0.35, 1.0,
        smoothstep(0.15, 0.85, 1.0 - abs(dot(n, v))));
      vec4 transmitted = getIBLVolumeRefraction(
        n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
        pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
        material.attenuationColor, material.attenuationDistance );
      vec4 transmittedRed = getIBLVolumeRefraction(
        n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
        pos, modelMatrix, viewMatrix, projectionMatrix, material.ior - chromaticSpread, material.thickness,
        material.attenuationColor, material.attenuationDistance );
      vec4 transmittedBlue = getIBLVolumeRefraction(
        n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
        pos, modelMatrix, viewMatrix, projectionMatrix, material.ior + chromaticSpread, material.thickness,
        material.attenuationColor, material.attenuationDistance );
      transmitted = vec4(transmittedRed.r, transmitted.g, transmittedBlue.b,
        (transmittedRed.a + transmitted.a + transmittedBlue.a) / 3.0);`,
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <transmission_fragment>',
      transmission,
    );
  };
  glass.customProgramCacheKey = () => 'portfolio-glass-dispersion-v1';
  return glass;
}

function createEnvironment(renderer) {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color('#080b10');
  const panels = [
    [2.8, 8, -4, 2, 3, '#ffffff', 2.6],
    [0.65, 7, 3, 1, 2, '#dceeff', 4],
    [5, 0.7, 0, 5, -1, '#ffffff', 3.5],
    [0.5, 6, -2, 0, -4, '#a78bfa', 3],
    [1, 5, 3, -1, -3, '#ffc2e0', 2.4],
    [4, 0.35, 0, -3, 3, '#92bbff', 3],
  ];

  panels.forEach(([width, height, x, y, z, color, intensity]) => {
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      }),
    );
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  });

  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio, 0.025, 0.1, 100).texture;
  studio.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose();
      object.material.dispose();
    }
  });
  pmrem.dispose();
  return environment;
}

export function mountGlassPrism(canvas, reducedMotion) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.65;

  const scene = new THREE.Scene();
  scene.environment = createEnvironment(renderer);
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 5.2);
  scene.add(new THREE.AmbientLight('#ffffff', 0.6));

  const keyLight = new THREE.DirectionalLight('#ffffff', 2.4);
  keyLight.position.set(3, 4, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight('#f24c4c', 34, 12);
  rimLight.position.set(-2.2, -1.6, 2.4);
  scene.add(rimLight);

  const pivot = new THREE.Group();
  scene.add(pivot);
  const glass = createGlassMaterial();
  let geometry;
  let disposed = false;

  new SVGLoader().load(
    shapeUrl,
    (data) => {
      if (disposed) return;
      const shape = data.paths.flatMap((path) => SVGLoader.createShapes(path));
      geometry = new THREE.ExtrudeGeometry(shape, {
        depth: 34,
        steps: 1,
        bevelEnabled: true,
        bevelSegments: 5,
        bevelSize: 12,
        bevelThickness: 10,
        curveSegments: 18,
      });
      geometry.center();
      geometry.scale(0.0042, -0.0042, 0.0042);
      const prism = new THREE.Mesh(geometry, glass);
      prism.rotation.x = -0.12;
      pivot.add(prism);
    },
    undefined,
    (error) => console.error('Unable to load the portfolio glass prism.', error),
  );

  let width = 1;
  let height = 1;
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;
  let frameId = 0;
  const clock = new THREE.Clock();

  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  const onPointerMove = (event) => {
    const bounds = canvas.getBoundingClientRect();
    targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
  };
  canvas.addEventListener('pointermove', onPointerMove);

  const animate = () => {
    if (disposed) return;
    frameId = window.requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();
    pointerX += (targetX - pointerX) * 0.035;
    pointerY += (targetY - pointerY) * 0.035;
    if (pivot.children.length) {
      pivot.rotation.y = (reducedMotion ? 0 : elapsed * 0.13) + pointerX * 0.28;
      pivot.rotation.x = -pointerY * 0.18 + Math.sin(elapsed * 0.32) * (reducedMotion ? 0 : 0.035);
      pivot.position.y = reducedMotion ? 0 : Math.sin(elapsed * 0.7) * 0.045;
    }
    renderer.render(scene, camera);
  };
  animate();

  return () => {
    disposed = true;
    window.cancelAnimationFrame(frameId);
    observer.disconnect();
    canvas.removeEventListener('pointermove', onPointerMove);
    geometry?.dispose();
    glass.dispose();
    scene.environment?.dispose();
    renderer.dispose();
  };
}
