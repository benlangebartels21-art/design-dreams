'use client';

import { useState } from 'react';
import { DesignType } from '@/lib/types';
import DesignTypeSelector from '@/components/DesignTypeSelector';
import dynamic from 'next/dynamic';
import CarDesigner from '@/components/CarDesigner';
import BuildingDesigner from '@/components/BuildingDesigner';

const CarViewer = dynamic(() => import('@/components/CarViewer'), {
  ssr: false,
});

export default function Home() {
  const [designType, setDesignType] = useState<DesignType | null>(null);

  if (!designType) {
    return <DesignTypeSelector onSelect={setDesignType} />;
  }

  if (designType === 'car') {
    return (
      <div className="h-screen w-screen flex bg-slate-900">
        <div className="flex-1">
          <CarViewer />
        </div>
        <div className="w-80 border-l border-slate-700 overflow-hidden">
          <button
            onClick={() => setDesignType(null)}
            className="absolute top-4 left-4 z-10 bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded text-white"
          >
            ← Change Type
          </button>
          <CarDesigner />
        </div>
      </div>
    );
  }

  if (designType === 'building') {
    return <BuildingDesigner onBack={() => setDesignType(null)} />;
  }

  // Coming soon for other types
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Coming Soon!</h1>
        <p className="text-xl text-slate-400 mb-8">
          {designType.charAt(0).toUpperCase() + designType.slice(1)} designer is under construction
        </p>
        <button
          onClick={() => setDesignType(null)}
          className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded font-bold"
        >
          ← Back to Design Selection
        </button>
      </div>
    </div>
  );
}
