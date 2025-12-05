import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';

// Globe component with rotation
function Globe() {
  const globeRef = useRef();
  
  // Auto-rotate the globe
  useFrame(() => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Main Globe Sphere */}
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial
          color="#1e3a8a"
          metalness={0.3}
          roughness={0.7}
          transparent
          opacity={0.9}
        />
      </Sphere>
      
      {/* Wireframe overlay for latitude/longitude lines */}
      <Sphere args={[2.01, 32, 32]}>
        <meshBasicMaterial
          color="#60a5fa"
          wireframe
          transparent
          opacity={0.3}
        />
      </Sphere>
    </group>
  );
}

// Connection lines between points on globe
function ConnectionLines() {
  const linesRef = useRef();
  
  // Create arcs connecting different points on the globe
  const arcs = useMemo(() => {
    const connections = [
      // Major cities coordinates (converted to 3D)
      { from: [0, 0.8, 1.8], to: [1.5, 0.5, 1.2] }, // UAE to India
      { from: [0, 0.8, 1.8], to: [-1.2, 1.0, 1.4] }, // UAE to USA
      { from: [0, 0.8, 1.8], to: [-0.5, -1.3, 1.5] }, // UAE to Australia
      { from: [0, 0.8, 1.8], to: [-1.0, 1.5, 0.8] }, // UAE to Canada
      { from: [1.5, 0.5, 1.2], to: [-1.2, 1.0, 1.4] }, // India to USA
      { from: [-1.2, 1.0, 1.4], to: [-1.0, 1.5, 0.8] }, // USA to Canada
    ];
    
    return connections.map((conn, i) => {
      // Create curved line between two points
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...conn.from),
        new THREE.Vector3(
          (conn.from[0] + conn.to[0]) / 2,
          (conn.from[1] + conn.to[1]) / 2 + 1,
          (conn.from[2] + conn.to[2]) / 2
        ),
        new THREE.Vector3(...conn.to)
      );
      
      const points = curve.getPoints(50);
      return { points, key: i };
    });
  }, []);

  // Animate lines
  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={linesRef}>
      {arcs.map((arc) => (
        <Line
          key={arc.key}
          points={arc.points}
          color="#3b82f6"
          lineWidth={2}
          transparent
          opacity={0.6}
        />
      ))}
    </group>
  );
}

// Floating particles/dots on globe
function Particles() {
  const particlesRef = useRef();
  
  const particles = useMemo(() => {
    const points = [];
    for (let i = 0; i < 100; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const x = 2.05 * Math.sin(phi) * Math.cos(theta);
      const y = 2.05 * Math.sin(phi) * Math.sin(theta);
      const z = 2.05 * Math.cos(phi);
      points.push(new THREE.Vector3(x, y, z));
    }
    return points;
  }, []);

  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={particlesRef}>
      {particles.map((point, i) => (
        <mesh key={i} position={point}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#60a5fa" />
        </mesh>
      ))}
    </group>
  );
}

// Main AnimatedGlobe component
export default function AnimatedGlobe() {
  return (
    <div className="w-full h-full" data-testid="animated-globe">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Globe />
        <ConnectionLines />
        <Particles />
      </Canvas>
    </div>
  );
}
