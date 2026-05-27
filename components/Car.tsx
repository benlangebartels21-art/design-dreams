'use client';

import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useCarStore } from '@/lib/store';

export default function Car() {
  const carRef = useRef<THREE.Group>(null);
  const car = useCarStore((state) => state.car);
  const isSimulating = useCarStore((state) => state.isSimulating);
  const velocityRef = useRef({ x: 0, y: 0, z: 0 });
  const rotationVelRef = useRef({ x: 0, y: 0, z: 0 });

  // Simple physics simulation
  useFrame(() => {
    if (!carRef.current) return;

    if (isSimulating) {
      // Apply gravity
      velocityRef.current.y -= 0.1;

      // Apply velocity
      carRef.current.position.x += velocityRef.current.x;
      carRef.current.position.y += velocityRef.current.y;
      carRef.current.position.z += velocityRef.current.z;

      // Apply rotation velocity
      carRef.current.rotation.x += rotationVelRef.current.x;
      carRef.current.rotation.z += rotationVelRef.current.z;

      // Ground collision
      if (carRef.current.position.y < car.wheelRadius) {
        carRef.current.position.y = car.wheelRadius;
        velocityRef.current.y *= -0.6; // Bounce
      }

      // Friction and drag
      velocityRef.current.x *= 0.98;
      velocityRef.current.z *= 0.98;
      rotationVelRef.current.x *= 0.95;
      rotationVelRef.current.z *= 0.95;
    }
  });

  const applyForce = (direction: 'forward' | 'backward' | 'left' | 'right') => {
    const acceleration = car.enginePower / car.mass * 0.01;

    switch (direction) {
      case 'forward':
        velocityRef.current.z -= acceleration;
        break;
      case 'backward':
        velocityRef.current.z += acceleration;
        break;
      case 'left':
        velocityRef.current.x -= acceleration;
        rotationVelRef.current.z += 0.02;
        break;
      case 'right':
        velocityRef.current.x += acceleration;
        rotationVelRef.current.z -= 0.02;
        break;
    }
  };

  // Keyboard controls
  useEffect(() => {
    const keys: Record<string, boolean> = {};

    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = true;

      if (isSimulating) {
        if (e.key === 'ArrowUp' || e.key === 'w') applyForce('forward');
        if (e.key === 'ArrowDown' || e.key === 's') applyForce('backward');
        if (e.key === 'ArrowLeft' || e.key === 'a') applyForce('left');
        if (e.key === 'ArrowRight' || e.key === 'd') applyForce('right');
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isSimulating]);

  return (
    <group ref={carRef} position={[0, car.wheelRadius + 1, 0]}>
      {/* Car Body */}
      <mesh position={[0, car.bodyHeight / 2 + car.wheelRadius, 0]}>
        <boxGeometry
          args={[car.bodyWidth, car.bodyHeight, car.bodyLength]}
        />
        <meshStandardMaterial color={car.color} metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Cab/Windshield */}
      <mesh
        position={[0, car.bodyHeight + car.wheelRadius - 0.2, -car.bodyLength / 4]}
      >
        <boxGeometry args={[car.bodyWidth * 0.8, car.bodyHeight * 0.4, 1]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Front Left Wheel */}
      <Wheel
        position={[
          -car.bodyWidth / 2 - 0.1,
          car.wheelRadius,
          -car.bodyLength / 3,
        ]}
        radius={car.wheelRadius}
        width={car.wheelWidth}
      />

      {/* Front Right Wheel */}
      <Wheel
        position={[
          car.bodyWidth / 2 + 0.1,
          car.wheelRadius,
          -car.bodyLength / 3,
        ]}
        radius={car.wheelRadius}
        width={car.wheelWidth}
      />

      {/* Rear Left Wheel */}
      <Wheel
        position={[
          -car.bodyWidth / 2 - 0.1,
          car.wheelRadius,
          car.bodyLength / 3,
        ]}
        radius={car.wheelRadius}
        width={car.wheelWidth}
      />

      {/* Rear Right Wheel */}
      <Wheel
        position={[
          car.bodyWidth / 2 + 0.1,
          car.wheelRadius,
          car.bodyLength / 3,
        ]}
        radius={car.wheelRadius}
        width={car.wheelWidth}
      />
    </group>
  );
}

function Wheel({
  position,
  radius,
  width,
}: {
  position: [number, number, number];
  radius: number;
  width: number;
}) {
  return (
    <mesh position={position} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[radius, radius, width, 16]} />
      <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.3} />
      {/* Rim */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[radius * 0.6, radius * 0.6, width * 0.3, 8]} />
        <meshStandardMaterial color="#silver" metalness={0.9} roughness={0.2} />
      </mesh>
    </mesh>
  );
}
