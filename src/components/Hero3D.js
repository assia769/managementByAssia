import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text3D, Center, Stars } from '@react-three/drei';
import * as THREE from 'three';

function GraduationCap() {
  const capRef = useRef();
  
  useFrame((state) => {
    if (capRef.current) {
      capRef.current.rotation.y += 0.005;
      capRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={capRef}>
        {/* Base carrée du chapeau */}
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[3, 0.15, 3]} />
          <meshStandardMaterial 
            color="#1e3a8a" 
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        
        {/* Partie cylindrique */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[1.2, 1.2, 0.6, 32]} />
          <meshStandardMaterial 
            color="#1e3a8a"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        
        {/* Pompon doré */}
        <mesh position={[1.2, 0.3, 0]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial 
            color="#ffd700"
            metalness={1}
            roughness={0.1}
            emissive="#ffd700"
            emissiveIntensity={0.5}
          />
        </mesh>
        
        {/* Fil du pompon */}
        <mesh position={[1.2, 0.45, 0]} rotation={[0, 0, Math.PI / 6]}>
          <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
          <meshStandardMaterial 
            color="#ffd700"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        {/* Diplôme roulé à côté */}
        <group position={[-2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <mesh>
            <cylinderGeometry args={[0.15, 0.15, 1.5, 32]} />
            <meshStandardMaterial 
              color="#f5f5dc"
              metalness={0.3}
              roughness={0.7}
            />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <torusGeometry args={[0.18, 0.05, 16, 32]} />
            <meshStandardMaterial 
              color="#ff0000"
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

function Particles() {
  const count = 100;
  const positions = new Float32Array(count * 3);
  
  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20;
  }

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#ffd700"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

export default function Hero3D() {
  return (
    <div style={{ width: '100%', height: '60vh' }}>
      <Canvas camera={{ position: [0, 2, 8], fov: 50 }}>
        <color attach="background" args={['#0a0a0a']} />
        
        {/* Lumières */}
        <ambientLight intensity={0.5} />
        <spotLight 
          position={[10, 10, 10]} 
          angle={0.3} 
          penumbra={1} 
          intensity={2}
          castShadow
          color="#ffd700"
        />
        <spotLight 
          position={[-10, 10, -10]} 
          angle={0.3} 
          penumbra={1} 
          intensity={1}
          color="#4169e1"
        />
        <pointLight position={[0, 5, 0]} intensity={1} color="#ffd700" />
        
        {/* Étoiles en arrière-plan */}
        <Stars radius={100} depth={50} count={5000} factor={4} fade speed={1} />
        
        {/* Particules */}
        <Particles />
        
        {/* Chapeau de graduation */}
        <GraduationCap />
        
        {/* Contrôles */}
        <OrbitControls 
          enableZoom={false} 
          autoRotate 
          autoRotateSpeed={0.5}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.8}
        />
      </Canvas>
    </div>
  );
}