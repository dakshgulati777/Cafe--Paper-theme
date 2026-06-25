import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { sound } from './SoundManager';

export const ThreeDDrink: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drizzleCount, setDrizzleCount] = useState(0);

  // References to animate items inside the Three.js loop
  const requestRef = useRef<number | null>(null);
  const glassGroupRef = useRef<THREE.Group | null>(null);
  const liquidRef = useRef<THREE.Mesh | null>(null);
  const iceCubesRef = useRef<THREE.Mesh[]>([]);

  // Drag interaction states
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const rotationVelocity = useRef({ x: 0.005, y: 0.01 }); // Initial automatic rotation

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.background = null; // transparent background to blend with paper

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 6;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.shadowMap.enabled = true;

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xfff7eb, 1.2);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff1d0, 1.8);
    sunLight.position.set(5, 8, 5);
    sunLight.castShadow = true;
    scene.add(sunLight);

    const pointLight = new THREE.PointLight(0xd4af37, 1.0, 10);
    pointLight.position.set(-2, 1, 2);
    scene.add(pointLight);

    // 5. Create Glass Group
    const glassGroup = new THREE.Group();
    scene.add(glassGroup);
    glassGroupRef.current = glassGroup;

    // Outer Glass Container (MeshPhysicalMaterial for glass refraction)
    const glassGeometry = new THREE.CylinderGeometry(1.2, 0.9, 2.6, 32, 1, true);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.25,
      transmission: 0.9, // high transmission
      roughness: 0.08,
      ior: 1.5, // index of refraction
      thickness: 0.15,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const glassOuter = new THREE.Mesh(glassGeometry, glassMaterial);
    glassGroup.add(glassOuter);

    // Glass Base
    const baseGeometry = new THREE.CylinderGeometry(0.9, 0.88, 0.15, 32);
    const glassBase = new THREE.Mesh(baseGeometry, glassMaterial);
    glassBase.position.y = -1.3;
    glassGroup.add(glassBase);

    // 6. Coffee Liquid (MeshStandardMaterial with rich caramel/espresso color)
    const liquidGeometry = new THREE.CylinderGeometry(1.15, 0.88, 2.1, 32);
    const liquidMaterial = new THREE.MeshStandardMaterial({
      color: 0x4a2e1b, // rich espresso brown
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.92,
    });
    const liquid = new THREE.Mesh(liquidGeometry, liquidMaterial);
    liquid.position.y = -0.15; // fill up to 80%
    glassGroup.add(liquid);
    liquidRef.current = liquid;

    // Whipped Cream Top Layer (wavy cap)
    const creamGeometry = new THREE.CylinderGeometry(1.17, 1.15, 0.3, 32);
    const creamMaterial = new THREE.MeshStandardMaterial({
      color: 0xfaf5ec, // cream white
      roughness: 0.5,
    });
    const cream = new THREE.Mesh(creamGeometry, creamMaterial);
    cream.position.y = 0.95;
    glassGroup.add(cream);

    // 7. Ice Cubes (translucent blue-ish white boxes)
    const iceGeometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const iceMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe0f7fa,
      transparent: true,
      opacity: 0.6,
      roughness: 0.1,
      transmission: 0.7,
      thickness: 0.2,
    });

    const ice1 = new THREE.Mesh(iceGeometry, iceMaterial);
    ice1.position.set(-0.4, 0.4, 0.2);
    ice1.rotation.set(0.2, 0.4, 0.8);
    glassGroup.add(ice1);

    const ice2 = new THREE.Mesh(iceGeometry, iceMaterial);
    ice2.position.set(0.3, 0.1, -0.3);
    ice2.rotation.set(0.8, -0.2, 0.3);
    glassGroup.add(ice2);

    iceCubesRef.current = [ice1, ice2];

    // 8. Condensation Droplets (small half-spheres on the glass outer wall)
    const dropGeometry = new THREE.SphereGeometry(0.04, 8, 8);
    const dropMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.8,
      transmission: 0.9,
      roughness: 0.05,
    });

    const dropsGroup = new THREE.Group();
    glassGroup.add(dropsGroup);

    for (let i = 0; i < 15; i++) {
      const drop = new THREE.Mesh(dropGeometry, dropMaterial);
      const theta = Math.random() * Math.PI * 2;
      const height = Math.random() * 2.0 - 1.0;
      const radius = 1.205; // slightly larger than glass radius
      
      drop.position.set(
        Math.cos(theta) * radius,
        height,
        Math.sin(theta) * radius
      );
      // squash droplet slightly
      drop.scale.set(1, 1.5, 0.5);
      dropsGroup.add(drop);
    }

    // 9. Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Automatic slow rotation if not dragging
      if (!isDragging.current) {
        rotationVelocity.current.y *= 0.95; // decay velocity
        rotationVelocity.current.x *= 0.95;
        
        glassGroup.rotation.y += 0.005 + rotationVelocity.current.y;
        glassGroup.rotation.x += rotationVelocity.current.x;
      } else {
        // Apply smooth decay inside frame
        glassGroup.rotation.y += rotationVelocity.current.y;
        glassGroup.rotation.x += rotationVelocity.current.x;
        rotationVelocity.current.y *= 0.85;
        rotationVelocity.current.x *= 0.85;
      }

      // Keep glass tilt limited for realistic look
      glassGroup.rotation.x = Math.max(-0.4, Math.min(0.4, glassGroup.rotation.x));

      // Bob ice cubes up and down in liquid
      iceCubesRef.current.forEach((ice, i) => {
        ice.position.y += Math.sin(elapsed * 2 + i) * 0.002;
        ice.rotation.x += 0.001;
        ice.rotation.y += 0.002;
      });

      // Liquid Sloshing effect based on rotation speeds
      if (liquidRef.current) {
        // Tilt the liquid mesh slightly in the opposite direction of rotation velocity
        liquidRef.current.rotation.z = -rotationVelocity.current.y * 2.5;
        liquidRef.current.rotation.x = rotationVelocity.current.x * 2.5;
        
        // Add a micro-wobble
        liquidRef.current.scale.y = 1 + Math.sin(elapsed * 4) * 0.01;
      }

      renderer.render(scene, camera);
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    // 10. Mouse interaction handlers
    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      previousMousePosition.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;

      const deltaMove = {
        x: e.clientX - previousMousePosition.current.x,
        y: e.clientY - previousMousePosition.current.y,
      };

      rotationVelocity.current = {
        x: deltaMove.y * 0.005,
        y: deltaMove.x * 0.005,
      };

      previousMousePosition.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    // Resize handler
    const handleResize = () => {
      if (!containerRef.current || !renderer || !camera) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    // Event listeners for dragging directly on container
    const container = containerRef.current;
    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('resize', handleResize);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  const addIceCube = () => {
    if (!glassGroupRef.current) return;
    
    // Play ice clink SFX
    sound.playSFX('cup');

    // Create a new falling 3D ice cube
    const iceGeometry = new THREE.BoxGeometry(0.35, 0.35, 0.35);
    const iceMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.7,
      transmission: 0.8,
    });
    const newIce = new THREE.Mesh(iceGeometry, iceMaterial);
    
    // Spawn high above glass
    newIce.position.set(
      (Math.random() - 0.5) * 0.5,
      2.5,
      (Math.random() - 0.5) * 0.5
    );
    newIce.rotation.set(Math.random() * 5, Math.random() * 5, Math.random() * 5);
    
    glassGroupRef.current.add(newIce);
    iceCubesRef.current.push(newIce);

    // Fall animation down
    let velocity = 0;
    const fallInterval = setInterval(() => {
      velocity += 0.015; // gravity
      newIce.position.y -= velocity;
      
      // Hit liquid level
      if (newIce.position.y <= 0.6) {
        clearInterval(fallInterval);
        newIce.position.y = 0.5; // settle in liquid
        sound.playSFX('pour'); // splash sound
        
        // Liquid splash wobble
        if (liquidRef.current) {
          gsap.to(liquidRef.current.scale, {
            y: 0.85,
            duration: 0.1,
            yoyo: true,
            repeat: 3,
            ease: 'bounce.out',
          });
        }
      }
    }, 20);
  };

  const addDrizzle = () => {
    setDrizzleCount(prev => prev + 1);
    sound.playSFX('pour');

    // Ripple the liquid
    if (liquidRef.current) {
      gsap.to(liquidRef.current.scale, {
        x: 1.08,
        z: 1.08,
        duration: 0.15,
        yoyo: true,
        repeat: 1,
      });
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '400px',
        position: 'relative',
        cursor: 'grab',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
      className="wiggle-hover"
      title="Drag to spin the beverage!"
    >
      <canvas 
        ref={canvasRef} 
        style={{ 
          width: '100%', 
          height: '100%', 
          display: 'block',
          outline: 'none',
        }} 
      />

      {/* 3D Glass control buttons (Notebook Scraps styling) */}
      <div
        style={{
          position: 'absolute',
          bottom: '-20px',
          display: 'flex',
          gap: '15px',
          zIndex: 10,
        }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            addIceCube();
          }}
          className="custom-btn custom-btn-secondary"
          style={{
            padding: '10px 20px',
            fontSize: '0.8rem',
            transform: 'rotate(-2deg)',
          }}
        >
          🧊 Drop Ice
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            addDrizzle();
          }}
          className="custom-btn custom-btn-secondary"
          style={{
            padding: '10px 20px',
            fontSize: '0.8rem',
            transform: 'rotate(2deg)',
          }}
        >
          🍯 Caramel Drizzle {drizzleCount > 0 && `(${drizzleCount})`}
        </button>
      </div>
    </div>
  );
};
