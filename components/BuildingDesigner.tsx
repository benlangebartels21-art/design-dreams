'use client';

import { useState } from 'react';
import { BuildingDesign } from '@/lib/types';

const DEFAULT_BUILDING: BuildingDesign = {
  width: 10,
  depth: 8,
  height: 15,
  floors: 3,
  roofType: 'flat',
  material: 'brick',
  color: '#d4663e',
};

interface BuildingDesignerProps {
  onBack: () => void;
}

export default function BuildingDesigner({ onBack }: BuildingDesignerProps) {
  const [building, setBuilding] = useState<BuildingDesign>(DEFAULT_BUILDING);

  const updateBuilding = (updates: Partial<BuildingDesign>) => {
    setBuilding((prev) => ({ ...prev, ...updates }));
  };

  return (
    <div className="h-screen w-screen flex bg-slate-900 text-white">
      {/* 3D View */}
      <div className="flex-1 bg-gradient-to-b from-slate-800 to-slate-900 flex items-center justify-center relative">
        {/* Simple building preview */}
        <div className="relative" style={{ perspective: '1000px' }}>
          <div
            className="bg-gradient-to-br transition-all duration-200"
            style={{
              width: `${building.width * 10}px`,
              height: `${building.height * 10}px`,
              backgroundColor: building.color,
              border: '2px solid #888',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              transform: 'rotateX(15deg) rotateZ(25deg)',
            }}
          >
            {/* Windows grid */}
            <div className="p-3 space-y-2">
              {Array(building.floors)
                .fill(0)
                .map((_, floor) => (
                  <div key={floor} className="flex gap-2">
                    {Array(4)
                      .fill(0)
                      .map((_, i) => (
                        <div
                          key={i}
                          className="bg-blue-300 rounded"
                          style={{
                            width: '30px',
                            height: '25px',
                            opacity: 0.8,
                          }}
                        />
                      ))}
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded"
        >
          ← Back
        </button>
      </div>

      {/* Control Panel */}
      <div className="w-80 bg-slate-800 border-l border-slate-700 p-6 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">Building Designer</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm mb-2">Width: {building.width}m</label>
            <input
              type="range"
              min="5"
              max="30"
              value={building.width}
              onChange={(e) => updateBuilding({ width: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Depth: {building.depth}m</label>
            <input
              type="range"
              min="5"
              max="25"
              value={building.depth}
              onChange={(e) => updateBuilding({ depth: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Height: {building.height}m</label>
            <input
              type="range"
              min="5"
              max="50"
              value={building.height}
              onChange={(e) => updateBuilding({ height: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Floors: {building.floors}</label>
            <input
              type="range"
              min="1"
              max="20"
              value={building.floors}
              onChange={(e) => updateBuilding({ floors: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Roof Type</label>
            <select
              value={building.roofType}
              onChange={(e) => updateBuilding({ roofType: e.target.value as any })}
              className="w-full bg-slate-700 rounded px-3 py-2"
            >
              <option value="flat">Flat</option>
              <option value="pitched">Pitched</option>
              <option value="dome">Dome</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-2">Material</label>
            <select
              value={building.material}
              onChange={(e) => updateBuilding({ material: e.target.value as any })}
              className="w-full bg-slate-700 rounded px-3 py-2"
            >
              <option value="brick">Brick</option>
              <option value="glass">Glass</option>
              <option value="metal">Metal</option>
              <option value="wood">Wood</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-2">Color</label>
            <input
              type="color"
              value={building.color}
              onChange={(e) => updateBuilding({ color: e.target.value })}
              className="w-full h-10 cursor-pointer"
            />
          </div>

          <button className="w-full bg-green-600 hover:bg-green-700 py-3 rounded font-bold mt-8">
            Save Design
          </button>
        </div>
      </div>
    </div>
  );
}
