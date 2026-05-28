'use client';

import { useState } from 'react';
import { DesignType } from '@/lib/types';
import Sidebar from './studio/Sidebar';
import Toolbar from './studio/Toolbar';
import Canvas from './studio/Canvas';
import AIAssistant from './studio/AIAssistant';

interface StudioProps {
  designType: DesignType;
  onChangeType: (type: DesignType) => void;
}

export default function Studio({ designType, onChangeType }: StudioProps) {
  const [showAI, setShowAI] = useState(true);
  const [aiPrompt, setAiPrompt] = useState('');

  return (
    <div className="flex h-screen w-screen bg-tan-50" style={{ '--tan-50': '#faf8f3' } as any}>
      {/* LEFT SIDEBAR */}
      <Sidebar designType={designType} onChangeType={onChangeType} />

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* TOP TOOLBAR */}
        <Toolbar designType={designType} onToggleAI={() => setShowAI(!showAI)} showAI={showAI} />

        {/* CENTER CANVAS + AI PANEL */}
        <div className="flex-1 flex gap-4 p-4 overflow-hidden">
          {/* 3D CANVAS - MAIN FOCUS */}
          <div className="flex-1 flex flex-col">
            <Canvas designType={designType} />
          </div>

          {/* AI ASSISTANT PANEL */}
          {showAI && <AIAssistant designType={designType} onPrompt={setAiPrompt} />}
        </div>
      </div>
    </div>
  );
}
