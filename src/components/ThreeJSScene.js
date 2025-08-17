import React, { useEffect } from 'react';
import * as THREE from 'three';

function ThreeJSScene({ containerId }) {
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00ff88, 1, 100);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x0066ff, 0.5, 100);
    pointLight2.position.set(-10, -10, -10);
    scene.add(pointLight2);

    // Create particle system
    const particleCount = 2000;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

      colors[i * 3] = 0;
      colors[i * 3 + 1] = 1;
      colors[i * 3 + 2] = 0.5 + Math.random() * 0.5;
    }

    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });

    const particleSystem = new THREE.Points(particles, particleMaterial);
    scene.add(particleSystem);

    // Create floating orbs for skills
    const orbGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const orbs = [];
    const orbData = [
      { position: [-6, 3, -3], color: 0x61dafb },
      { position: [6, 4, -2], color: 0x68217a },
      { position: [-4, -2, -4], color: 0xf7df1e },
      { position: [5, -3, -3], color: 0x336791 },
      { position: [0, 6, -5], color: 0xff6b35 },
      { position: [-7, 0, -2], color: 0x0db7ed },
      { position: [3, 1, -6], color: 0x326ce5 },
      { position: [-2, -4, -2], color: 0x3776ab }
    ];

    orbData.forEach(data => {
      const material = new THREE.MeshStandardMaterial({
        color: data.color,
        metalness: 0.8,
        roughness: 0.2,
        emissive: data.color,
        emissiveIntensity: 0.1
      });
      const orb = new THREE.Mesh(orbGeometry, material);
      orb.position.set(...data.position);
      orb.userData = { originalY: data.position[1], time: Math.random() * Math.PI * 2 };
      scene.add(orb);
      orbs.push(orb);
    });

    // Create grid
    const gridSize = 100;
    const gridDivisions = 50;
    const gridHelper = new THREE.GridHelper(gridSize, gridDivisions, 0x00ff88, 0x00ff88);
    gridHelper.material.opacity = 0.1;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Create stars
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 5000;
    const starPositions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 200;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 200;
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.5 });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // Camera position
    camera.position.z = 8;

    // Animation variables
    let time = 0;
    const clock = new THREE.Clock();

    // Animation loop
    function animate() {
      requestAnimationFrame(animate);
      time = clock.getElapsedTime();

      // Animate particles
      const positions = particleSystem.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += Math.sin(time + i * 0.01) * 0.001;
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;
      particleSystem.rotation.y += 0.002;

      // Animate orbs
      orbs.forEach((orb, index) => {
        orb.rotation.x = Math.sin(time * 0.5) * 0.2;
        orb.rotation.y += 0.01;
        orb.position.y = orb.userData.originalY + Math.sin(time * 2 + orb.userData.time) * 0.3;
      });

      // Animate stars
      stars.rotation.x += 0.0001;
      stars.rotation.y += 0.0002;

      // Auto-rotate camera
      camera.position.x = Math.cos(time * 0.1) * 8;
      camera.position.z = Math.sin(time * 0.1) * 8;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    }

    animate();

    // Handle resize
    function handleResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (container && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [containerId]);

  return <div id={containerId} className="absolute inset-0" />;
}

export default ThreeJSScene;
