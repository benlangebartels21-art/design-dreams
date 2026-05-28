'use client';

import { DesignType } from '@/lib/types';

interface ToolbarProps {
  designType: DesignType;
  onToggleAI: () => void;
  showAI: boolean;
}

export default function Toolbar({ designType, onToggleAI, showAI }: ToolbarProps) {
  return (
    <div className="h-16 bg-white border-b border-tan-200 flex items-center justify-between px-6 shadow-sm">
      {/* LEFT: Design Type Label */}
      <div className="flex items-center gap-3">
        <span className="text-2xl">
          {designType === 'car' && '🚗'}
          {designType === 'building' && '🏢'}
          {designType === 'furniture' && '🛋️'}
          {designType === 'product' && '📱'}
          {designType === 'structure' && '🏗️'}
        </span>
        <h2 className="text-lg font-bold text-tan-900 capitalize">{designType} Designer</h2>
      </div>

      {/* CENTER: Common Tools */}
      <div className="flex items-center gap-2">
        <button className="px-4 py-2 rounded-lg bg-tan-100 text-tan-800 hover:bg-tan-200 text-sm font-medium transition-colors">
          💾 Save
        </button>
        <button className="px-4 py-2 rounded-lg bg-tan-100 text-tan-800 hover:bg-tan-200 text-sm font-medium transition-colors">
          ↺ Reset
        </button>
        <button className="px-4 py-2 rounded-lg bg-tan-100 text-tan-800 hover:bg-tan-200 text-sm font-medium transition-colors">
          👁️ View
        </button>
      </div>

      {/* RIGHT: AI Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleAI}
          className={`px-6 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
            showAI
              ? 'bg-gradient-to-r from-gold to-gold-light text-tan-900 shadow-md'
              : 'bg-tan-100 text-tan-800 hover:bg-tan-200'
          }`}
        >
          ✨ AI Assistant
          {showAI && <span className="text-lg">▼</span>}
        </button>
      </div>
    </div>
  );
}
