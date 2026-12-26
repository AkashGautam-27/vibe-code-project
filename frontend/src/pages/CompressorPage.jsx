import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Minimize2, Download, RotateCcw } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import UploadDropzone from '../components/UploadDropzone';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { addProcessedImage, showToast } from '../features/appSlice';
import { downloadDataUrl, formatBytes } from '../utils/format';

export default function CompressorPage() {
  const dispatch = useDispatch();
  const [image, setImage] = useState(null);
  const [quality, setQuality] = useState(75);
  const [autoMode, setAutoMode] = useState(true);

  const estimatedRatio = autoMode ? 0.28 : Math.max(0.15, quality / 120);
  const estimatedSize = image ? Math.round(image.file.size * estimatedRatio) : 0;
  const savedPercent = image ? Math.round((1 - estimatedRatio) * 100) : 0;

  const handleCompress = () => {
    if (!image) return;
    dispatch(
      addProcessedImage({
        id: `img_${Date.now()}`,
        name: image.file.name,
        operation: 'compress',
        originalSize: formatBytes(image.file.size),
        processedSize: formatBytes(estimatedSize),
        dimensions: 'Original',
        format: 'WEBP',
        createdAt: 'Just now',
        accent: 'from-success/30 to-brand-cyan/30',
      })
    );
    dispatch(showToast({ type: 'success', message: `Compressed successfully (~${savedPercent}% smaller).` }));
  };

  return (
    <AppLayout
      title="Image Compressor"
      subtitle="Automatic Cloudinary optimization with live file size comparison."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div>
          {!image ? (
            <UploadDropzone onFileSelect={setImage} title="Upload an image to compress" />
          ) : (
            <div className="space-y-4">
              <BeforeAfterSlider
                beforeSrc={image.dataUrl}
                afterSrc={image.dataUrl}
                beforeLabel={`Original (${formatBytes(image.file.size)})`}
                afterLabel={`Compressed (${formatBytes(estimatedSize)})`}
              />
              <div className="flex items-center justify-between text-xs text-dark-on-surface-variant">
                <span className="font-mono text-success font-semibold">
                  Estimated savings: -{savedPercent}%
                </span>
                <button
                  onClick={() => setImage(null)}
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Change image
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="p-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 space-y-5 h-fit">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Auto Optimize</span>
            <button
              onClick={() => setAutoMode(!autoMode)}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                autoMode ? 'bg-brand-purple' : 'bg-dark-surface-container-highest'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  autoMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className={autoMode ? 'opacity-50 pointer-events-none' : ''}>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-dark-on-surface-variant">Quality</span>
              <span className="font-mono text-white tabular-nums">{quality}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full accent-brand-purple"
            />
          </div>

          {image && (
            <div className="p-3.5 rounded-md bg-dark-surface-container border border-dark-outline-variant/40 space-y-1.5 text-xs font-mono tabular-nums">
              <div className="flex justify-between">
                <span className="text-dark-outline">Original:</span>
                <span className="text-white">{formatBytes(image.file.size)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-outline">Compressed:</span>
                <span className="text-dark-secondary">{formatBytes(estimatedSize)}</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-dark-outline-variant/40">
                <span className="text-dark-outline">Saved:</span>
                <span className="text-success font-semibold">-{savedPercent}%</span>
              </div>
            </div>
          )}

          <div className="space-y-2.5 pt-2 border-t border-dark-outline-variant/40">
            <button
              onClick={handleCompress}
              disabled={!image}
              className="w-full py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Minimize2 className="w-4 h-4" /> Compress Image
            </button>
            <button
              onClick={() => image && downloadDataUrl(image.dataUrl, `compressed-${image.file.name}`)}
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
