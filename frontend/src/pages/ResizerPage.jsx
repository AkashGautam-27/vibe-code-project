import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Lock, Unlock, Download, Maximize2, RotateCcw } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import UploadDropzone from '../components/UploadDropzone';
import { SOCIAL_PRESETS } from '../utils/mockData';
import { addProcessedImage, showToast } from '../features/appSlice';
import { downloadDataUrl, formatBytes } from '../utils/format';

export default function ResizerPage() {
  const dispatch = useDispatch();
  const [image, setImage] = useState(null);
  const [width, setWidth] = useState(1080);
  const [height, setHeight] = useState(1080);
  const [locked, setLocked] = useState(true);
  const [cropMode, setCropMode] = useState('fill');

  const applyPreset = (preset) => {
    setWidth(preset.width);
    setHeight(preset.height);
  };

  const handleResize = () => {
    if (!image) return;
    dispatch(
      addProcessedImage({
        id: `img_${Date.now()}`,
        name: image.file.name,
        operation: 'resize',
        originalSize: formatBytes(image.file.size),
        processedSize: formatBytes(Math.max(30000, image.file.size * 0.7)),
        dimensions: `${width} × ${height}`,
        format: 'JPG',
        createdAt: 'Just now',
        accent: 'from-brand-blue/40 to-brand-cyan/30',
      })
    );
    dispatch(showToast({ type: 'success', message: `Image resized to ${width} × ${height} px.` }));
  };

  return (
    <AppLayout
      title="Image Resizer"
      subtitle="Resize with aspect-ratio lock and social media presets via Cloudinary."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div>
          {!image ? (
            <UploadDropzone onFileSelect={setImage} title="Upload an image to resize" />
          ) : (
            <div className="space-y-4">
              <div className="h-[420px] rounded-lg bg-dark-surface-container-lowest border border-dark-outline-variant/60 flex items-center justify-center p-4 overflow-hidden">
                <img
                  src={image.dataUrl}
                  alt="Preview"
                  className="max-h-full max-w-full object-contain rounded"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-dark-on-surface-variant font-mono">
                <span>Target: {width} × {height} px ({cropMode})</span>
                <button
                  onClick={() => setImage(null)}
                  className="inline-flex items-center gap-1 hover:text-white font-sans"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Change image
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="p-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 space-y-5 h-fit">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-white">Dimensions (px)</h3>
              <button
                onClick={() => setLocked(!locked)}
                className="text-xs flex items-center gap-1 text-dark-secondary hover:text-white"
              >
                {locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                {locked ? 'Locked' : 'Free'}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-dark-outline mb-1">Width</label>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm font-mono text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] text-dark-outline mb-1">Height</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm font-mono text-white"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-2">Crop Mode</h3>
            <select
              value={cropMode}
              onChange={(e) => setCropMode(e.target.value)}
              className="w-full px-3 py-2 rounded-md bg-dark-surface-container border border-dark-outline-variant text-sm text-white"
            >
              <option value="fill">Fill (Smart crop)</option>
              <option value="fit">Fit (Keep inside box)</option>
              <option value="scale">Scale</option>
              <option value="crop">Crop</option>
              <option value="thumb">Thumbnail</option>
            </select>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-2">Social Media Presets</h3>
            <div className="grid grid-cols-2 gap-2">
              {SOCIAL_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => applyPreset(preset)}
                  className="text-left p-2 rounded-md bg-dark-surface-container hover:bg-dark-surface-container-high border border-dark-outline-variant/40 transition-colors"
                >
                  <p className="text-xs font-medium text-white truncate">{preset.label}</p>
                  <p className="text-[11px] font-mono text-dark-outline">
                    {preset.width}×{preset.height}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-dark-outline-variant/40">
            <button
              onClick={handleResize}
              disabled={!image}
              className="w-full py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Maximize2 className="w-4 h-4" /> Apply Resize
            </button>
            <button
              onClick={() => image && downloadDataUrl(image.dataUrl, `resized-${image.file.name}`)}
              disabled={!image}
              className="w-full py-2.5 rounded-md bg-dark-surface-container-high hover:bg-dark-surface-bright disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" /> Download
            </button>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}
