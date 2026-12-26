import React, { useRef, useState } from 'react';
import { UploadCloud, AlertCircle } from 'lucide-react';
import { validateImageFile } from '../utils/format';

export default function UploadDropzone({
  onFileSelect,
  maxMB = 15,
  title = 'Drop your image here',
  subtitle = 'or click to browse from your device',
  accept = 'image/jpeg,image/png,image/webp,image/avif',
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);

  const handleFile = (file) => {
    const validationError = validateImageFile(file, maxMB);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      onFileSelect({ file, dataUrl: reader.result });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const dropped = e.dataTransfer.files?.[0];
          if (dropped) handleFile(dropped);
        }}
        className={`cursor-pointer border-2 border-dashed rounded-lg p-10 flex flex-col items-center justify-center text-center transition-all duration-150 ${
          isDragging
            ? 'border-brand-cyan bg-brand-cyan/10 scale-[1.01]'
            : 'border-dark-outline-variant bg-dark-surface-container-low hover:border-brand-purple hover:bg-dark-surface-container'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        <div className="w-14 h-14 rounded-lg bg-brand-purple/15 text-dark-primary flex items-center justify-center mb-4">
          <UploadCloud className="w-7 h-7" />
        </div>
        <h3 className="text-base font-semibold text-white mb-1">{title}</h3>
        <p className="text-sm text-dark-on-surface-variant mb-4">{subtitle}</p>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-dark-outline font-mono">
          <span className="px-2 py-0.5 rounded bg-dark-surface-container-high">JPG</span>
          <span className="px-2 py-0.5 rounded bg-dark-surface-container-high">PNG</span>
          <span className="px-2 py-0.5 rounded bg-dark-surface-container-high">WEBP</span>
          <span className="px-2 py-0.5 rounded bg-dark-surface-container-high">AVIF</span>
          <span>• Max {maxMB} MB</span>
        </div>
      </div>

      {error && (
        <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-md bg-dark-error-container/80 text-dark-on-error-container text-xs font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
