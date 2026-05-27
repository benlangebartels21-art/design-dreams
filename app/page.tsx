'use client';

import dynamic from 'next/dynamic';
import CarDesigner from '@/components/CarDesigner';

const CarViewer = dynamic(() => import('@/components/CarViewer'), {
  ssr: false,
});

export default function Home() {
  return (
    <div className="h-screen w-screen flex bg-slate-900">
      {/* 3D Viewer - Left side */}
      <div className="flex-1">
        <CarViewer />
      </div>

      {/* Designer Panel - Right side */}
      <div className="w-80 border-l border-slate-700 overflow-hidden">
        <CarDesigner />
      </div>
    </div>
  );
}
