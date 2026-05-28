'use client';

import { DesignType } from '@/lib/types';
import dynamic from 'next/dynamic';

interface CanvasProps {
  designType: DesignType;
}

const CarViewer = dynamic(() => import('@/components/CarViewer'), {
  ssr: false,
  loading: () => <CanvasPlaceholder />,
});

function CanvasPlaceholder() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-tan-50 to-tan-100 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">📦</div>
        <p className="text-tan-600">Loading 3D viewer...</p>
      </div>
    </div>
  );
}

export default function Canvas({ designType }: CanvasProps) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-tan-50 to-tan-100 rounded-lg overflow-hidden shadow-lg">
      {designType === 'car' && <CarViewer />}
      {designType === 'building' && (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🏢</div>
            <p className="text-tan-700 font-medium">Building visualizer coming soon</p>
          </div>
        </div>
      )}
      {designType === 'furniture' && (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🛋️</div>
            <p className="text-tan-700 font-medium">Furniture visualizer coming soon</p>
          </div>
        </div>
      )}
      {designType === 'product' && (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">📱</div>
            <p className="text-tan-700 font-medium">Product visualizer coming soon</p>
          </div>
        </div>
      )}
      {designType === 'structure' && (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🏗️</div>
            <p className="text-tan-700 font-medium">Structure visualizer coming soon</p>
          </div>
        </div>
      )}
    </div>
  );
}
