import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { RefreshCw, Download, RotateCcw } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import UploadDropzone from '../components/UploadDropzone';
import { addProcessedImage, showToast } from '../features/appSlice';
import { downloadDataUrl, formatBytes } from '../utils/format';

const FORMATS = [
  { id: 'webp', label: 'WEBP', note: 'Best for web performance' },
  { id: 'avif', label: 'AVIF', note: 'Next-gen smallest file size' },
  { id: 'png', label: 'PNG', note: 'Lossless with transparency' },
  { id: 'jpg', label: 'JPG', note: 'Universal photo format' },
  { id: 'jpeg', label: 'JPEG', note: 'Standard compressed photo' },
];

export default function ConverterPage() {
  const dispatch = useDispatch();
  const [image, setImage] = useState(null);
  const [targetFormat, setTargetFormat] = useState('webp');

  const handleConvert = () => {
    if (!image) return;
    const baseName = image.file.name.replace(/\.[^.]+$/, '');
    dispatch(
      addProcessedImage({
        id: `img_${Date.now()}`,
        name: `${baseName}.${targetFormat}`,
        operation: 'convert',
        originalSize: formatBytes(image.file.size),
        processedSize: formatBytes(Math.max(25000, image.file.size * 0.52)),
        dimensions: 'Original',
        format: targetFormat.toUpperCase(),
        createdAt: 'Just now',
        accent: 'from-brand-cyan/40 to-brand-blue/30',
      })
    );
    dispatch(showToast({ type: 'success', message: `Converted to ${targetFormat.toUpperCase()}!` }));
  };

  return (
    <AppLayout
      title="Format Converter"
      subtitle="Convert images to JPG, JPEG, PNG, WEBP, or AVIF via Cloudinary."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div>
          {!image ? (
            <UploadDropzone onFileSelect={setImage} title="Upload an image to convert format" />
          ) : (
            <div className="space-y-4">
              <div className="h-[420px] rounded-lg bg-dark-surface-container-lowest border border-dark-outline-variant/60 flex items-center justify-center p-4">
                <img
                  src={image.dataUrl}
                  alt="Preview"
                  className="max-h-full max-w-full object-contain rounded"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-dark-on-surface-variant font-mono">
                <span>{image.file.name} → .{targetFormat}</span>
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
            <h3 className="text-sm font-semibold text-white mb-3">Output Format</h3>
            <div className="space-y-2">
              {FORMATS.map((fmt) => (
                <button
                  key={fmt.id}
                  onClick={() => setTargetFormat(fmt.id)}
                  className={`w-full text-left p-3 rounded-md border flex items-center justify-between transition-all ${
                    targetFormat === fmt.id
                      ? 'border-brand-purple bg-brand-purple/15'
                      : 'border-dark-outline-variant/40 bg-dark-surface-container hover:border-dark-outline'
                  }`}
                >
                  <div>
                    <p className="text-sm font-mono font-semibold text-white">{fmt.label}</p>
                    <p className="text-[11px] text-dark-outline">{fmt.note}</p>
                  </div>
                  <span
                    className={`w-4 h-4 rounded-full border-2 ${
                      targetFormat === fmt.id
                        ? 'border-brand-purple bg-brand-purple'
                        : 'border-dark-outline'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-dark-outline-variant/40">
            <button
              onClick={handleConvert}
              disabled={!image}
              className="w-full py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Convert to {targetFormat.toUpperCase()}
            </button>
            <button
              onClick={() => {
                if (!image) return;
                const baseName = image.file.name.replace(/\.[^.]+$/, '');
                downloadDataUrl(image.dataUrl, `${baseName}.${targetFormat}`);
              }}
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
