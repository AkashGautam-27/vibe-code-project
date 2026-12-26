import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Eraser, Download, Loader2, RotateCcw } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import UploadDropzone from '../components/UploadDropzone';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { addProcessedImage, showToast } from '../features/appSlice';
import { downloadDataUrl, formatBytes } from '../utils/format';

const BG_PRESETS = [
  { label: 'Transparent', value: 'transparent' },
  { label: 'White', value: '#FFFFFF' },
  { label: 'Slate Dark', value: '#171B2A' },
  { label: 'Electric Indigo', value: '#5B4BFF' },
  { label: 'Cyan Glow', value: '#06B6D4' },
  { label: 'Emerald', value: '#10B981' },
];

export default function BgRemoverPage() {
  const dispatch = useDispatch();
  const [image, setImage] = useState(null);
  const [bgColor, setBgColor] = useState('transparent');
  const [processing, setProcessing] = useState(false);
  const [processed, setProcessed] = useState(false);

  const handleProcess = () => {
    if (!image) return;
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setProcessed(true);
      dispatch(
        addProcessedImage({
          id: `img_${Date.now()}`,
          name: image.file.name,
          operation: 'bg-removal',
          originalSize: formatBytes(image.file.size),
          processedSize: formatBytes(Math.max(40000, image.file.size * 0.62)),
          dimensions: 'Auto PNG',
          format: 'PNG',
          createdAt: 'Just now',
          accent: 'from-brand-purple/40 to-brand-cyan/30',
        })
      );
      dispatch(showToast({ type: 'success', message: 'Background removed (Demo preview).' }));
    }, 900);
  };

  return (
    <AppLayout
      title="AI Background Remover"
      subtitle="Powered by Remove.bg API — transparent PNG or custom solid backgrounds."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4">
          {!image ? (
            <UploadDropzone
              onFileSelect={(payload) => {
                setImage(payload);
                setProcessed(false);
              }}
              title="Upload an image to remove its background"
            />
          ) : (
            <div className="space-y-4">
              <BeforeAfterSlider
                beforeSrc={image.dataUrl}
                afterSrc={image.dataUrl}
                checkerboard={bgColor === 'transparent'}
                afterStyle={{
                  backgroundColor: bgColor === 'transparent' ? 'transparent' : bgColor,
                  filter: processed ? 'drop-shadow(0 12px 24px rgba(0,0,0,0.4))' : 'none',
                }}
                afterLabel={bgColor === 'transparent' ? 'Transparent PNG' : 'New Background'}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-dark-on-surface-variant">
                  {image.file.name} • {formatBytes(image.file.size)}
                </span>
                <button
                  onClick={() => {
                    setImage(null);
                    setProcessed(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-dark-on-surface-variant hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Change image
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Inspector Panel */}
        <aside className="p-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 space-y-6 h-fit">
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Background Color</h3>
            <div className="grid grid-cols-3 gap-2">
              {BG_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  onClick={() => setBgColor(preset.value)}
                  className={`p-2 rounded-md border text-[11px] font-medium flex flex-col items-center gap-1.5 transition-all ${
                    bgColor === preset.value
                      ? 'border-brand-purple bg-brand-purple/15 text-white'
                      : 'border-dark-outline-variant/50 text-dark-on-surface-variant hover:border-dark-outline'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full border border-white/20 ${
                      preset.value === 'transparent' ? 'checkerboard' : ''
                    }`}
                    style={preset.value !== 'transparent' ? { backgroundColor: preset.value } : undefined}
                  />
                  <span className="truncate w-full text-center">{preset.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-4">
              <label className="block text-xs text-dark-on-surface-variant mb-1.5">
                Custom HEX Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bgColor === 'transparent' ? '#5B4BFF' : bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-10 h-9 rounded border border-dark-outline-variant bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-md bg-dark-surface-container border border-dark-outline-variant text-xs font-mono text-white"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-dark-outline-variant/40">
            <button
              onClick={handleProcess}
              disabled={!image || processing}
              className="w-full py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              {processing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Processing…
                </>
              ) : (
                <>
                  <Eraser className="w-4 h-4" /> Remove Background
                </>
              )}
            </button>
            <button
              onClick={() => image && downloadDataUrl(image.dataUrl, `nobg-${image.file.name}`)}
              disabled={!image}
              className="w-full py-2.5 rounded-md bg-dark-surface-container-high hover:bg-dark-surface-bright disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" /> Download PNG
            </button>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}
