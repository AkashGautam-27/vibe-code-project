import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 rounded-md bg-gradient-to-br from-brand-purple via-brand-violet to-brand-cyan flex items-center justify-center shadow-lg shadow-brand-purple/25">
        <Sparkles className="w-5 h-5 text-white" />
      </div>
      {!compact && (
        <span className="text-lg font-bold tracking-tight text-white">
          PixelCraft <span className="text-dark-secondary">AI</span>
        </span>
      )}
    </div>
  );
}
