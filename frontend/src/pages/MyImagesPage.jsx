import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, Trash2, Download, Image as ImageIcon } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { deleteImage, showToast } from '../features/appSlice';

const FILTERS = ['all', 'bg-removal', 'resize', 'compress', 'filter', 'convert'];

export default function MyImagesPage() {
  const dispatch = useDispatch();
  const images = useSelector((state) => state.app.images);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = images.filter((img) => {
    const matchesOp = filter === 'all' || img.operation === filter;
    const matchesQuery = img.name.toLowerCase().includes(query.toLowerCase());
    return matchesOp && matchesQuery;
  });

  const handleDelete = (id, name) => {
    dispatch(deleteImage(id));
    dispatch(showToast({ type: 'info', message: `Deleted ${name}` }));
  };

  return (
    <AppLayout
      title="My Images"
      subtitle="Manage, filter, download, and delete your processed cloud history."
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-dark-outline absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search images..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-md bg-dark-surface-container-low border border-dark-outline-variant text-sm text-white focus:outline-none focus:border-brand-purple"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors ${
                filter === f
                  ? 'bg-brand-purple text-white'
                  : 'bg-dark-surface-container-low text-dark-on-surface-variant border border-dark-outline-variant/40 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center rounded-lg bg-dark-surface-container-low border border-dashed border-dark-outline-variant">
          <ImageIcon className="w-10 h-10 text-dark-outline mx-auto mb-3" />
          <h3 className="text-base font-semibold text-white">No images found</h3>
          <p className="text-sm text-dark-on-surface-variant mt-1">
            Try changing your search filter or edit a new image.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((img) => (
            <div
              key={img.id}
              className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 overflow-hidden flex flex-col"
            >
              <div className={`h-36 bg-gradient-to-br ${img.accent} flex items-center justify-center relative`}>
                <ImageIcon className="w-10 h-10 text-white/60" />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-dark-surface-container-lowest/80 text-[11px] font-mono text-white uppercase">
                  {img.operation}
                </span>
                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-dark-surface-container-lowest/80 text-[11px] font-mono text-dark-secondary">
                  {img.format}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white truncate">{img.name}</p>
                  <p className="text-xs text-dark-outline font-mono tabular-nums mt-1">
                    {img.originalSize} → {img.processedSize} • {img.dimensions}
                  </p>
                  <p className="text-[11px] text-dark-outline mt-1">{img.createdAt}</p>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-dark-outline-variant/40">
                  <button
                    onClick={() => dispatch(showToast({ type: 'success', message: `Downloading ${img.name}` }))}
                    className="flex-1 py-1.5 rounded bg-dark-surface-container-high hover:bg-brand-purple text-xs font-medium text-white flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                  <button
                    onClick={() => handleDelete(img.id, img.name)}
                    className="p-1.5 rounded bg-dark-surface-container hover:bg-dark-error-container text-dark-outline hover:text-dark-error transition-colors"
                    aria-label="Delete image"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
