import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { SlidersHorizontal, Download, RotateCcw } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import UploadDropzone from '../components/UploadDropzone';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { addProcessedImage, showToast } from '../features/appSlice';
import { downloadDataUrl, formatBytes } from '../utils/format';

const PRESETS = [
  { id: 'none', label: 'Normal' },
  { id: 'grayscale', label: 'Grayscale' },
  { id: 'sepia', label: 'Sepia' },
  { id: 'vintage', label: 'Vintage' },
];

export default function FiltersPage() {
  const dispatch = useDispatch();
  const [image, setImage] = useState(null);
  const [preset, setPreset] = useState('none');
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [blur, setBlur] = useState(0);

  const presetCss =
    preset === 'grayscale'
      ? 'grayscale(100%)'
      : preset === 'sepia'
      ? 'sepia(90%)'
      : preset === 'vintage'
      ? 'sepia(45%) contrast(115%) saturate(85%)'
      : '';

  const filterCss = `${presetCss} brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) blur(${blur}px)`.trim();

  const resetAll = () => {
    setPreset('none');
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setBlur(0);
  };

  const handleSave = () => {
    if (!image) return;
    dispatch(
      addProcessedImage({
        id: `img_${Date.now()}`,
        name: image.file.name,
        operation: 'filter',
        originalSize: formatBytes(image.file.size),
        processedSize: formatBytes(image.file.size * 0.9),
        dimensions: 'Original',
        format: 'JPG',
        createdAt: 'Just now',
        accent: 'from-warning/30 to-brand-purple/30',
      })
    );
    dispatch(showToast({ type: 'success', message: 'Filter applied and saved to My Images.' }));
  };

  return (
    <AppLayout
      title="Image Filters"
      subtitle="Apply studio presets and fine-tune brightness, contrast, saturation, and blur."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div>
          {!image ? (
            <UploadDropzone onFileSelect={setImage} title="Upload an image to apply filters" />
          ) : (
            <div className="space-y-4">
              <BeforeAfterSlider
                beforeSrc={image.dataUrl}
                afterSrc={image.dataUrl}
                afterStyle={{ filter: filterCss }}
                afterLabel="Filtered"
              />
              <div className="flex justify-end">
                <button
                  onClick={() => setImage(null)}
                  className="text-xs inline-flex items-center gap-1 text-dark-on-surface-variant hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Change image
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="p-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 space-y-5 h-fit">
          <div>
            <h3 className="text-sm font-semibold text-white mb-2.5">Presets</h3>
            <div className="grid grid-cols-2 gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPreset(p.id)}
                  className={`py-2 px-3 rounded-md text-xs font-medium border transition-colors ${
                    preset === p.id
                      ? 'bg-brand-purple border-brand-purple text-white'
                      : 'bg-dark-surface-container border-dark-outline-variant/40 text-dark-on-surface-variant hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3.5">
            {[
              { label: 'Brightness', value: brightness, set: setBrightness, min: 40, max: 180, unit: '%' },
              { label: 'Contrast', value: contrast, set: setContrast, min: 40, max: 180, unit: '%' },
              { label: 'Saturation', value: saturation, set: setSaturation, min: 0, max: 200, unit: '%' },
              { label: 'Blur', value: blur, set: setBlur, min: 0, max: 10, unit: 'px' },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-dark-on-surface-variant">{s.label}</span>
                  <span className="font-mono text-white tabular-nums">{s.value}{s.unit}</span>
                </div>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  value={s.value}
                  onChange={(e) => s.set(Number(e.target.value))}
                  className="w-full accent-brand-purple"
                />
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-2 border-t border-dark-outline-variant/40">
            <button
              onClick={handleSave}
              disabled={!image}
              className="w-full py-2.5 rounded-md bg-brand-purple hover:bg-brand-violet disabled:opacity-50 text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" /> Save Filtered Image
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={resetAll}
                className="py-2 rounded-md bg-dark-surface-container border border-dark-outline-variant/50 text-xs font-medium text-white hover:bg-dark-surface-container-high"
              >
                Reset
              </button>
              <button
                onClick={() => image && downloadDataUrl(image.dataUrl, `filtered-${image.file.name}`)}
                disabled={!image}
                className="py-2 rounded-md bg-dark-surface-container-high hover:bg-dark-surface-bright disabled:opacity-50 text-xs font-medium text-white flex items-center justify-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> Export
              </button>
            </div>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}
