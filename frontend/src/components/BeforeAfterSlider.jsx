import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  afterStyle = {},
  afterContainerClass = '',
  beforeLabel = 'Original',
  afterLabel = 'Processed',
  checkerboard = false,
}) {
  const [position, setPosition] = useState(50);

  return (
    <div
      className={`relative w-full h-[380px] sm:h-[440px] rounded-lg overflow-hidden select-none border border-dark-outline-variant/60 ${
        checkerboard ? 'checkerboard' : 'bg-dark-surface-container-lowest'
      }`}
    >
      {/* After layer (full width background) */}
      <div className={`absolute inset-0 flex items-center justify-center ${afterContainerClass}`}>
        <img
          src={afterSrc || beforeSrc}
          alt={afterLabel}
          className="max-w-full max-h-full object-contain pointer-events-none"
          style={afterStyle}
        />
      </div>

      {/* Before layer (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <div className="w-full h-full flex items-center justify-center bg-dark-surface-container-lowest">
          <img
            src={beforeSrc}
            alt={beforeLabel}
            className="max-w-full max-h-full object-contain pointer-events-none"
          />
        </div>
      </div>

      {/* Badges */}
      <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-dark-surface-container-lowest/85 backdrop-blur text-xs font-semibold text-white border border-dark-outline-variant/50">
        {beforeLabel}
      </span>
      <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-brand-purple/90 backdrop-blur text-xs font-semibold text-white">
        {afterLabel}
      </span>

      {/* Divider Line & Handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-lg pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="w-9 h-9 rounded-full bg-brand-purple text-white border-2 border-white shadow-lg flex items-center justify-center -translate-x-1/2 -translate-y-1/2 absolute top-1/2">
          <MoveHorizontal className="w-4 h-4" />
        </div>
      </div>

      {/* Range control */}
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Compare before and after"
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}
