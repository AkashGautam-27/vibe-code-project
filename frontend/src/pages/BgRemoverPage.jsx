import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Eraser, Download, Loader2, RotateCcw } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import UploadDropzone from '../components/UploadDropzone';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { imageAPI } from '../services/api';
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
  const [outputUrl, setOutputUrl] = useState(null);

  const handleProcess = async () => {
    if (!image) return;
    setProcessing(true);
    try {
      const formData = new FormData();
      formData.append('image', image.file);
      if (bgColor !== 'transparent') formData.append('bgColor', bgColor);

      const res = await imageAPI.removeBackground(formData);
      const saved = res.data?.image;
      if (saved) {
        setOutputUrl(saved.outputUrl);
        dispatch(
          addProcessedImage({
            id: saved._id,
            name: saved.originalName,
            operation: 'bg-removal',
            originalSize: formatBytes(saved.originalSize),
            processedSize: formatBytes(saved.outputSize),
            dimensions: `${saved.width} × ${saved.height}`,
            format: (saved.outputFormat || 'PNG').toUpperCase(),
            createdAt: 'Just now',
            accent: 'from-brand-purple/40 to-brand-cyan/30',
          })
        );
      }
      dispatch(showToast({ type: 'success', message: 'Background removed successfully.' }));
    } catch (err) {
      dispatch(showToast({ type: 'error', message: err.message || 'Background removal failed.' }));
    } finally {
      setProcessing(false);
    }
  };

  return (
    <AppLayout
      title="AI Background Remover"
      subtitle="Powered by ClearBackdrop API — transparent PNG or custom solid backgrounds."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4">
          {!image ? (
            <UploadDropzone
              onFileSelect={(payload) => {
                setImage(payload);
                setOutputUrl(null);
              }}
              title="Upload an image to remove its background"
            />
          ) : (
            <div className="space-y-4">
              <BeforeAfterSlider
                beforeSrc={image.dataUrl}
                afterSrc={outputUrl || image.dataUrl}
                checkerboard={bgColor === 'transparent'}
                afterStyle={{
                  backgroundColor: bgColor === 'transparent' ? 'transparent' : bgColor,
                }}
                afterLabel={outputUrl ? 'Processed PNG' : 'Preview'}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-dark-on-surface-variant">
                  {image.file.name} • {formatBytes(image.file.size)}
                </span>
                <button
                  onClick={() => {
                    setImage(null);
                    setOutputUrl(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-dark-on-surface-variant hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Change image
                </button>
              </div>
            </div>
          )}
        </div>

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
          </div>

          <div className="space-y-2.5 pt-2 border-t border-dark-outline-variant/40">
            <button
              onClick={handleProcess}
              disabled={!image || processing}
              className="w-full py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Eraser className="w-4 h-4" />}
              {processing ? 'Processing…' : 'Remove Background'}
            </button>
            <button
              onClick={() => (outputUrl || image) && downloadDataUrl(outputUrl || image.dataUrl, `nobg-${image.file.name}`)}
              disabled={!image}
              className="w-full py-2.5 rounded-md bg-dark-surface-container-high hover:bg-dark-surface-bright disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" /> Download PNG
            </button>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}
