'use client';

import { DesignType } from '@/lib/types';

interface DesignTypeSelectorProps {
  onSelect: (type: DesignType) => void;
  selectedType?: DesignType;
}

const DESIGN_TYPES: { type: DesignType; name: string; emoji: string; description: string }[] = [
  {
    type: 'car',
    name: 'Car',
    emoji: '🚗',
    description: 'Design and test vehicles with physics simulation',
  },
  {
    type: 'building',
    name: 'Building',
    emoji: '🏢',
    description: 'Create dream structures and architecture',
  },
  {
    type: 'furniture',
    name: 'Furniture',
    emoji: '🛋️',
    description: 'Design custom chairs, tables, and more',
  },
  {
    type: 'product',
    name: 'Product',
    emoji: '📱',
    description: 'Prototype consumer products and gadgets',
  },
  {
    type: 'structure',
    name: 'Structure',
    emoji: '🏗️',
    description: 'Build bridges, towers, and engineering projects',
  },
];

export default function DesignTypeSelector({ onSelect, selectedType }: DesignTypeSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Design Dreams
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Bring your imagination to life. Design anything you can imagine, visualize it in 3D, and test it in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESIGN_TYPES.map((item) => (
            <button
              key={item.type}
              onClick={() => onSelect(item.type)}
              className={`p-8 rounded-lg transition-all transform hover:scale-105 ${
                selectedType === item.type
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600 scale-105 shadow-2xl'
                  : 'bg-slate-800 hover:bg-slate-700 shadow-lg border border-slate-700'
              }`}
            >
              <div className="text-5xl mb-4">{item.emoji}</div>
              <h2 className="text-2xl font-bold mb-2">{item.name}</h2>
              <p className="text-slate-300">{item.description}</p>
            </button>
          ))}
        </div>

        {selectedType && (
          <div className="mt-12 text-center">
            <button
              onClick={() => {
                /* navigation will happen in parent */
              }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-4 rounded-lg font-bold text-lg transition"
            >
              Start Designing →
            </button>
          </div>
        )}

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl mb-2">🎨</div>
            <h3 className="font-bold mb-2">Design in 3D</h3>
            <p className="text-slate-400">Create and visualize your designs in beautiful 3D</p>
          </div>
          <div>
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-bold mb-2">Test in Real-Time</h3>
            <p className="text-slate-400">Simulate physics and see how your design behaves</p>
          </div>
          <div>
            <div className="text-3xl mb-2">🌍</div>
            <h3 className="font-bold mb-2">Share with World</h3>
            <p className="text-slate-400">Publish designs and get feedback from community</p>
          </div>
        </div>
      </div>
    </div>
  );
}
