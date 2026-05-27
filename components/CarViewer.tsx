'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Grid } from '@react-three/drei';
import { useCarStore } from '@/lib/store';
import Car from './Car';

export default function CarViewer() {
  return (
    <div className="w-full h-full bg-gradient-to-b from-slate-900 to-slate-800">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 3, 8]} />
        <OrbitControls
          autoRotate
          autoRotateSpeed={2}
          minDistance={5}
          maxDistance={20}
        />

        {/* Lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />
        <pointLight position={[-10, 10, -10]} intensity={0.4} />

        {/* Environment */}
        <Grid args={[50, 50]} cellSize={1} cellColor="#444" sectionSize={10} />

        {/* Car */}
        <Car />
      </Canvas>
    </div>
  );
}
