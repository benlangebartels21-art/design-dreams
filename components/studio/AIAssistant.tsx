'use client';

import { DesignType } from '@/lib/types';
import { useState } from 'react';

interface AIAssistantProps {
  designType: DesignType;
  onPrompt: (prompt: string) => void;
}

export default function AIAssistant({ designType, onPrompt }: AIAssistantProps) {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([
    {
      role: 'ai',
      content: `Hi! I'm your AI design assistant. Tell me what kind of ${designType} you'd like to create, and I'll help you build it!`,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendPrompt = async () => {
    if (!prompt.trim()) return;

    setMessages([...messages, { role: 'user', content: prompt }]);
    setIsLoading(true);
    onPrompt(prompt);

    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          content: `Great idea! I'm analyzing your ${designType} design. You can adjust the parameters in the toolbar and watch the 3D model update in real-time.`,
        },
      ]);
      setIsLoading(false);
    }, 1000);

    setPrompt('');
  };

  return (
    <div className="w-80 bg-white border-l border-tan-200 flex flex-col shadow-lg">
      {/* Header */}
      <div className="p-4 border-b border-tan-200">
        <h3 className="font-bold text-tan-900 text-lg flex items-center gap-2">
          <span>✨</span> AI Assistant
        </h3>
        <p className="text-xs text-tan-600 mt-1">Describe your vision</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-gold to-gold-light text-tan-900'
                  : 'bg-tan-100 text-tan-800'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-tan-100 text-tan-800 px-3 py-2 rounded-lg text-sm">
              <span className="animate-pulse">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-tan-200 p-4 space-y-2">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendPrompt();
            }
          }}
          placeholder={`Describe your ${designType}...`}
          className="w-full p-2 border border-tan-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gold resize-none"
          rows={3}
        />
        <button
          onClick={handleSendPrompt}
          disabled={isLoading || !prompt.trim()}
          className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-gold to-gold-light text-tan-900 font-medium hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Send ✨
        </button>
      </div>
    </div>
  );
}
