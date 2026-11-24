import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * ThreeVisual: Interactive 3D Developer Polyhedron & Orbiting Nodes
 * Built with Three.js for 60fps performance and responsive canvas scaling.
 */
export default function ThreeVisual() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 6.5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group to hold all 3D objects
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Outer Wireframe Icosahedron (Geometric Tech Core)
    const outerGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
      roughness: 0.2,
      metalness: 0.8
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    mainGroup.add(outerMesh);

    // 2. Inner Glowing Core
    const innerGeo = new THREE.IcosahedronGeometry(1.2, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: 0xb45309,
      emissiveIntensity: 0.5,
      roughness: 0.4,
      metalness: 0.9,
      wireframe: false
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    mainGroup.add(innerMesh);

    // 3. Orbiting Gold Particle Constellation
    const particleCount = 220;
    const particlePositions = new Float32Array(particleCount * 3);
    const radiusRange = 3.6;

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 2.4 + Math.random() * (radiusRange - 2.4);

      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    mainGroup.add(particles);

    // 4. Orbiting Geometric Satellite Nodes (representing code modules)
    const nodeCount = 5;
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      const nodeGeo = new THREE.OctahedronGeometry(0.18, 0);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0xfcd34d,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.6,
        wireframe: true
      });
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.userData = {
        angle: (i / nodeCount) * Math.PI * 2,
        speed: 0.008 + i * 0.003,
        distance: 2.8 + (i % 2) * 0.4,
        yOffset: (Math.random() - 0.5) * 1.2
      };
      mainGroup.add(node);
      nodes.push(node);
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xf59e0b, 3, 20);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const goldRimLight = new THREE.PointLight(0xfcd34d, 2.5, 20);
    goldRimLight.position.set(-5, -4, 2);
    scene.add(goldRimLight);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      targetX = (x / rect.width) * 1.5;
      targetY = (y / rect.height) * 1.5;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Handle Window Resize
    const onResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', onResize);

    // Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse damping
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      // Rotate Outer & Inner shapes
      outerMesh.rotation.x = elapsedTime * 0.18 + mouseY * 0.4;
      outerMesh.rotation.y = elapsedTime * 0.25 + mouseX * 0.4;

      innerMesh.rotation.x = -elapsedTime * 0.3;
      innerMesh.rotation.y = -elapsedTime * 0.35;

      // Slowly swirl particle cloud
      particles.rotation.y = elapsedTime * 0.08;
      particles.rotation.x = elapsedTime * 0.05;

      // Orbit satellite nodes
      nodes.forEach((node) => {
        node.userData.angle += node.userData.speed;
        const angle = node.userData.angle;
        const dist = node.userData.distance;
        node.position.x = Math.cos(angle) * dist;
        node.position.z = Math.sin(angle) * dist;
        node.position.y = Math.sin(elapsedTime * 2 + angle) * 0.5 + node.userData.yOffset;
        node.rotation.x += 0.02;
        node.rotation.y += 0.03;
      });

      // Subtle group tilt with mouse
      mainGroup.rotation.y = mouseX * 0.6;
      mainGroup.rotation.x = -mouseY * 0.6;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[540px] flex items-center justify-center">
      {/* Three.js Canvas Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        title="Interactive 3D Geometric Space - Move your mouse to explore"
      />

      {/* Decorative Gold Rings & Glowing Backlight */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-amber-500/15 animate-pulse" />
        <div className="w-80 h-80 sm:w-96 sm:h-96 rounded-full border border-dashed border-amber-500/10" />
      </div>

      {/* Floating Interactive Badge */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-neutral-900/80 border border-amber-500/20 backdrop-blur-md text-[11px] font-mono text-amber-300/80 pointer-events-none flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
        Three.js Interactive 3D Node Mesh
      </div>
    </div>
  );
}
