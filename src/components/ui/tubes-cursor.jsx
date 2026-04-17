import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function TubesCursor({ children }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080810, 0.02);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 40;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const tubesColors = ["#7C3AED", "#8B5CF6", "#6D28D9"].map((c) => new THREE.Color(c));
    const lightsColors = ["#A78BFA", "#8B5CF6", "#C4B5FD", "#4C1D95"].map((c) => new THREE.Color(c));

    // Dynamic glowing tubes approximation with a multi-layered TorusKnot
    const group = new THREE.Group();
    
    tubesColors.forEach((color, i) => {
      const geometry = new THREE.TorusKnotGeometry(12 + i * 2, 0.5 + i * 0.2, 200, 16, 2, 3 + i);
      const material = new THREE.MeshPhongMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.4,
        wireframe: true,
        transparent: true,
        opacity: 0.15 + (i * 0.1),
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.y = i * Math.PI / 4;
      mesh.userData = { speed: 0.003 + (i * 0.002) };
      group.add(mesh);
    });

    scene.add(group);

    const lights = [];
    lightsColors.forEach((color, i) => {
      const light = new THREE.PointLight(color, 200, 120);
      light.position.set(
        Math.random() * 60 - 30,
        Math.random() * 60 - 30,
        Math.random() * 60 - 30
      );
      scene.add(light);
      lights.push({
        obj: light,
        speedX: (Math.random() - 0.5) * 0.05,
        speedY: (Math.random() - 0.5) * 0.05,
      });
    });

    const ambientLight = new THREE.AmbientLight(0x080810, 1);
    scene.add(ambientLight);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseX = (x / width) * 2 - 1;
      mouseY = -(y / height) * 2 + 1;
    };

    container.addEventListener('mousemove', onMouseMove);

    let rafId;
    const animate = () => {
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      group.rotation.y += 0.002;
      group.rotation.x += 0.001;
      
      // Tubes react to cursor
      group.position.x = targetX * 10;
      group.position.y = targetY * 10;
      group.rotation.z = targetX * 0.2;

      lights.forEach((l) => {
        l.obj.position.x += l.speedX;
        l.obj.position.y += l.speedY;
        if (l.obj.position.x > 30 || l.obj.position.x < -30) l.speedX *= -1;
        if (l.obj.position.y > 30 || l.obj.position.y < -30) l.speedY *= -1;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
      scene.clear();
      renderer.dispose();
      group.children.forEach(child => {
        child.geometry.dispose();
        child.material.dispose();
      });
    };
  }, []);

  const handleClick = () => {
    // Generate new colors or change speed on click
  };

  return (
    <div onClick={handleClick} ref={containerRef} className="w-full h-full bg-[#080810] overflow-hidden cursor-pointer relative">
      <canvas ref={canvasRef} className="absolute inset-0 z-0 w-full h-full" />
      <div className="relative h-full flex flex-col items-center justify-center z-10 w-full">
        {children}
      </div>
    </div>
  );
}
