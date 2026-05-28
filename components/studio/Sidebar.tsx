'use client';

import { DesignType } from '@/lib/types';

interface SidebarProps {
  designType: DesignType;
  onChangeType: (type: DesignType) => void;
}

const DESIGN_TYPES = [
  { type: 'car' as DesignType, label: 'Car', icon: '🚗' },
  { type: 'building' as DesignType, label: 'Building', icon: '🏢' },
  { type: 'furniture' as DesignType, label: 'Furniture', icon: '🛋️' },
  { type: 'product' as DesignType, label: 'Product', icon: '📱' },
  { type: 'structure' as DesignType, label: 'Structure', icon: '🏗️' },
];

export default function Sidebar({ designType, onChangeType }: SidebarProps) {
  return (
    <div className="w-64 bg-white border-r-2 border-tan-200 flex flex-col shadow-lg">
      {/* LOGO */}
      <div className="p-6 border-b border-tan-200">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-tan-700 to-gold bg-clip-text text-transparent">
          Design Dreams
        </h1>
        <p className="text-xs text-tan-600 mt-1">AI-Powered 3D Studio</p>
      </div>

      {/* DESIGN TYPES */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <p className="text-xs font-semibold text-tan-700 uppercase tracking-wider px-2 mb-4">
          Design Types
        </p>
        {DESIGN_TYPES.map((item) => (
          <button
            key={item.type}
            onClick={() => onChangeType(item.type)}
            className={`w-full px-4 py-3 rounded-lg transition-all text-left font-medium flex items-center gap-3 ${
              designType === item.type
                ? 'bg-gradient-to-r from-gold to-gold-light text-tan-900 shadow-md'
                : 'bg-tan-50 text-tan-700 hover:bg-tan-100'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* BOTTOM MENU */}
      <div className="border-t border-tan-200 p-4 space-y-2">
        <button className="w-full px-4 py-2 rounded-lg bg-tan-100 text-tan-800 hover:bg-tan-200 text-sm font-medium">
          📁 My Designs
        </button>
        <button className="w-full px-4 py-2 rounded-lg bg-tan-100 text-tan-800 hover:bg-tan-200 text-sm font-medium">
          ⭐ Gallery
        </button>
        <button className="w-full px-4 py-2 rounded-lg bg-tan-100 text-tan-800 hover:bg-tan-200 text-sm font-medium">
          ⚙️ Settings
        </button>
      </div>
    </div>
  );
}
