import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Dimensions
    let width = currentMount.clientWidth;
    let height = currentMount.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6;

    // Renderer
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      currentMount.appendChild(renderer.domElement);
    } catch (e) {
      console.warn("WebGL not supported or context error", e);
      return;
    }

    // Lighting (Light theme adapted)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x2563EB, 3.5, 20);
    blueLight.position.set(4, 3, 4);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight(0x7C3AED, 3.0, 20);
    violetLight.position.set(-4, -3, 3);
    scene.add(violetLight);

    const frontLight = new THREE.DirectionalLight(0xffffff, 1.0);
    frontLight.position.set(0, 5, 5);
    scene.add(frontLight);

    // Group for mouse interaction
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central Core: High-end Icosahedron with glass-like/metallic physical material
    const coreGeometry = new THREE.IcosahedronGeometry(1.4, 1);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.15,
      transmission: 0.7,
      thickness: 1.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    mainGroup.add(coreMesh);

    // 2. Wireframe Cage: Outer geometric geodesic outline
    const wireframeGeometry = new THREE.IcosahedronGeometry(1.65, 1);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x3B82F6,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    mainGroup.add(wireframeMesh);

    // 3. Orbiting Torus Ring
    const torusGeometry = new THREE.TorusGeometry(2.1, 0.04, 16, 100);
    const torusMaterial = new THREE.MeshStandardMaterial({
      color: 0x7C3AED,
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
    const torusMesh = new THREE.Mesh(torusGeometry, torusMaterial);
    torusMesh.rotation.x = Math.PI / 3;
    mainGroup.add(torusMesh);

    // 4. Secondary Counter-Orbiting Thin Ring
    const torus2Geometry = new THREE.TorusGeometry(2.4, 0.02, 16, 100);
    const torus2Material = new THREE.MeshBasicMaterial({
      color: 0x60A5FA,
      transparent: true,
      opacity: 0.5,
    });
    const torus2Mesh = new THREE.Mesh(torus2Geometry, torus2Material);
    torus2Mesh.rotation.x = -Math.PI / 4;
    torus2Mesh.rotation.y = Math.PI / 6;
    mainGroup.add(torus2Mesh);

    // 5. Floating satellite nodes / small spheres
    const satellitesGroup = new THREE.Group();
    const sphereGeometry = new THREE.SphereGeometry(0.08, 16, 16);
    const sphereMaterial = new THREE.MeshStandardMaterial({
      color: 0x2563EB,
      emissive: 0x1D4ED8,
      emissiveIntensity: 0.4,
      metalness: 0.7,
      roughness: 0.2,
    });

    const satelliteCount = 8;
    for (let i = 0; i < satelliteCount; i++) {
      const angle = (i / satelliteCount) * Math.PI * 2;
      const radius = 2.1;
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
      sphere.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * (radius * 0.45),
        Math.sin(angle) * radius * 0.6
      );
      satellitesGroup.add(sphere);
    }
    mainGroup.add(satellitesGroup);

    // Mouse / Pointer Parallax
    let targetRotationX = 0;
    let targetRotationY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handlePointerMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
      targetRotationY = mouseX * 0.45;
      targetRotationX = -mouseY * 0.35;
    };

    window.addEventListener('pointermove', handlePointerMove);

    // Resize Observer
    const handleResize = () => {
      if (!currentMount) return;
      width = currentMount.clientWidth;
      height = currentMount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(currentMount);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Continuous gentle idle spin
      coreMesh.rotation.y += 0.004;
      coreMesh.rotation.x += 0.002;

      wireframeMesh.rotation.y -= 0.003;
      wireframeMesh.rotation.z += 0.002;

      torusMesh.rotation.z = elapsedTime * 0.15;
      torus2Mesh.rotation.z = -elapsedTime * 0.12;

      satellitesGroup.rotation.y = elapsedTime * 0.25;

      // Mouse Parallax Smooth Lerp
      mainGroup.rotation.y += (targetRotationY - mainGroup.rotation.y) * 0.05;
      mainGroup.rotation.x += (targetRotationX - mainGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();

      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }

      // Dispose Three.js objects
      [coreGeometry, wireframeGeometry, torusGeometry, torus2Geometry, sphereGeometry].forEach(g => g.dispose());
      [coreMaterial, wireframeMaterial, torusMaterial, torus2Material, sphereMaterial].forEach(m => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full min-h-[380px] max-h-[580px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
      aria-hidden="true"
    />
  );
}
