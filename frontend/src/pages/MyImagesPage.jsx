import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Search,
  Trash2,
  Download,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Eye,
  CheckSquare,
  Square,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import { Badge, Button, ConfirmDialog, EmptyState, Modal } from '../components/ui';
import { deleteImage, showToast } from '../features/appSlice';
import { downloadDataUrl } from '../utils/format';

const OP_FILTERS = ['all', 'bg-removal', 'resize', 'compress', 'filter', 'convert'];
const FORMAT_FILTERS = ['all', 'PNG', 'JPG', 'WEBP', 'AVIF'];

export default function MyImagesPage() {
  const dispatch = useDispatch();
  const images = useSelector((state) => state.app.images);

  const [query, setQuery] = useState('');
  const [opFilter, setOpFilter] = useState('all');
  const [formatFilter, setFormatFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeImage, setActiveImage] = useState(null);
  const [confirmState, setConfirmState] = useState({ open: false, ids: [], label: '' });

  const filtered = useMemo(() => {
    const list = images.filter((img) => {
      const matchesOp = opFilter === 'all' || img.operation === opFilter;
      const matchesFmt = formatFilter === 'all' || img.format === formatFilter;
      const matchesQuery = img.name.toLowerCase().includes(query.toLowerCase());
      return matchesOp && matchesFmt && matchesQuery;
    });

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'oldest') {
      return [...list].reverse();
    }
    return list;
  }, [images, opFilter, formatFilter, query, sortBy]);

  const allSelected = filtered.length > 0 && filtered.every((img) => selectedIds.includes(img.id));

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((img) => img.id));
    }
  };

  const executeDelete = () => {
    confirmState.ids.forEach((id) => dispatch(deleteImage(id)));
    setSelectedIds((prev) => prev.filter((id) => !confirmState.ids.includes(id)));
    if (activeImage && confirmState.ids.includes(activeImage.id)) {
      setActiveImage(null);
    }
    dispatch(showToast({ type: 'info', message: `Deleted ${confirmState.label}` }));
    setConfirmState({ open: false, ids: [], label: '' });
  };

  return (
    <AppLayout
      title="My Images"
      subtitle="Search, preview, download, and manage your processed cloud history."
    >
      {/* Toolbar */}
      <div className="space-y-4 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-dark-outline absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by filename..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-md bg-dark-surface-container-low border border-dark-outline-variant text-sm text-white focus:outline-none focus:border-brand-purple"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={formatFilter}
              onChange={(e) => setFormatFilter(e.target.value)}
              className="px-3 py-2 rounded-md bg-dark-surface-container-low border border-dark-outline-variant text-xs text-white focus:outline-none focus:border-brand-purple"
              aria-label="Filter by format"
            >
              {FORMAT_FILTERS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {fmt === 'all' ? 'All Formats' : fmt}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-md bg-dark-surface-container-low border border-dark-outline-variant text-xs text-white focus:outline-none focus:border-brand-purple"
              aria-label="Sort images"
            >
              <option value="newest">Sort: Newest</option>
              <option value="oldest">Sort: Oldest</option>
              <option value="name">Sort: Filename</option>
            </select>

            <div className="inline-flex rounded-md border border-dark-outline-variant overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${
                  viewMode === 'grid'
                    ? 'bg-brand-purple text-white'
                    : 'bg-dark-surface-container-low text-dark-on-surface-variant hover:text-white'
                }`}
                aria-label="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${
                  viewMode === 'list'
                    ? 'bg-brand-purple text-white'
                    : 'bg-dark-surface-container-low text-dark-on-surface-variant hover:text-white'
                }`}
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Operation Filters & Bulk Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {OP_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setOpFilter(f)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors ${
                  opFilter === f
                    ? 'bg-brand-purple text-white'
                    : 'bg-dark-surface-container-low text-dark-on-surface-variant border border-dark-outline-variant/40 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleSelectAll}
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-dark-surface-container-low border border-dark-outline-variant/40 text-dark-on-surface-variant hover:text-white disabled:opacity-40"
            >
              {allSelected ? <CheckSquare className="w-3.5 h-3.5 text-dark-secondary" /> : <Square className="w-3.5 h-3.5" />}
              {allSelected ? 'Clear Selection' : 'Select All'}
            </button>

            {selectedIds.length > 0 && (
              <Button
                variant="danger"
                size="sm"
                onClick={() =>
                  setConfirmState({
                    open: true,
                    ids: selectedIds,
                    label: `${selectedIds.length} selected image${selectedIds.length > 1 ? 's' : ''}`,
                  })
                }
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete ({selectedIds.length})
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="No images found"
          description="Try clearing your search query or filters, or process a new image in any editor."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setQuery('');
                setOpFilter('all');
                setFormatFilter('all');
              }}
            >
              Reset Filters
            </Button>
          }
        />
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((img) => {
            const isSelected = selectedIds.includes(img.id);
            return (
              <div
                key={img.id}
                className={`rounded-lg bg-dark-surface-container-low border overflow-hidden flex flex-col transition-all ${
                  isSelected ? 'border-brand-cyan ring-1 ring-brand-cyan/40' : 'border-dark-outline-variant/50'
                }`}
              >
                <div className={`h-36 bg-gradient-to-br ${img.accent} flex items-center justify-center relative overflow-hidden`}>
                  {img.outputUrl || img.imageUrl ? (
                    <img
                      src={img.outputUrl || img.imageUrl}
                      alt={img.name}
                      className="w-full h-full object-contain checkerboard"
                    />
                  ) : (
                    <ImageIcon className="w-10 h-10 text-white/60" />
                  )}
                  <button
                    onClick={() => toggleSelect(img.id)}
                    className="absolute top-2.5 left-2.5 p-1 rounded bg-dark-surface-container-lowest/80 text-white"
                    aria-label={`Select ${img.name}`}
                  >
                    {isSelected ? (
                      <CheckSquare className="w-4 h-4 text-dark-secondary" />
                    ) : (
                      <Square className="w-4 h-4 text-dark-outline" />
                    )}
                  </button>
                  <Badge variant="cyan" className="absolute top-2.5 right-2.5">
                    {img.format}
                  </Badge>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white truncate">{img.name}</p>
                    <p className="text-xs text-dark-outline font-mono tabular-nums mt-1">
                      {img.originalSize} → {img.processedSize} • {img.dimensions}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-dark-outline">
                      <span className="uppercase font-mono text-dark-primary">{img.operation}</span>
                      <span>{img.createdAt}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-dark-outline-variant/40">
                    <button
                      onClick={() => setActiveImage(img)}
                      className="flex-1 py-1.5 rounded bg-dark-surface-container-high hover:bg-brand-purple text-xs font-medium text-white flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" /> Details
                    </button>
                    <button
                      onClick={async () => {
                        const url = img.outputUrl || img.imageUrl;
                        if (!url) {
                          dispatch(showToast({ type: 'error', message: 'Image URL not available.' }));
                          return;
                        }
                        try {
                          const res = await fetch(url);
                          const blob = await res.blob();
                          const blobUrl = URL.createObjectURL(blob);
                          downloadDataUrl(blobUrl, img.name);
                          URL.revokeObjectURL(blobUrl);
                          dispatch(showToast({ type: 'success', message: `Downloaded ${img.name}` }));
                        } catch {
                          window.open(url, '_blank', 'noopener,noreferrer');
                        }
                      }}
                      className="p-1.5 rounded bg-dark-surface-container hover:bg-dark-surface-bright text-dark-on-surface-variant hover:text-white"
                      aria-label={`Download ${img.name}`}
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setConfirmState({ open: true, ids: [img.id], label: img.name })}
                      className="p-1.5 rounded bg-dark-surface-container hover:bg-dark-error-container text-dark-outline hover:text-dark-error"
                      aria-label={`Delete ${img.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-dark-surface-container text-xs text-dark-outline uppercase">
              <tr>
                <th className="px-4 py-3 w-10"></th>
                <th className="px-4 py-3">Filename</th>
                <th className="px-4 py-3">Tool</th>
                <th className="px-4 py-3">Format</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-outline-variant/30">
              {filtered.map((img) => {
                const isSelected = selectedIds.includes(img.id);
                return (
                  <tr key={img.id} className="hover:bg-dark-surface-container/60">
                    <td className="px-4 py-3">
                      <button onClick={() => toggleSelect(img.id)} aria-label={`Select ${img.name}`}>
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-dark-secondary" />
                        ) : (
                          <Square className="w-4 h-4 text-dark-outline" />
                        )}
                      </button>
                    </td>
                    <td className="px-4 py-3 font-medium text-white">{img.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-dark-primary uppercase">{img.operation}</td>
                    <td className="px-4 py-3"><Badge variant="cyan">{img.format}</Badge></td>
                    <td className="px-4 py-3 font-mono text-xs text-dark-on-surface-variant tabular-nums">
                      {img.originalSize} → {img.processedSize}
                    </td>
                    <td className="px-4 py-3 text-xs text-dark-outline">{img.createdAt}</td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button
                        onClick={() => setActiveImage(img)}
                        className="text-dark-on-surface-variant hover:text-white"
                        aria-label="View details"
                      >
                        <Eye className="w-4 h-4 inline" />
                      </button>
                      <button
                        onClick={() => setConfirmState({ open: true, ids: [img.id], label: img.name })}
                        className="text-dark-outline hover:text-dark-error"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4 inline" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Image Details Modal */}
      <Modal
        open={Boolean(activeImage)}
        onClose={() => setActiveImage(null)}
        title={activeImage?.name || 'Image Details'}
        footer={
          activeImage && (
            <>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setConfirmState({ open: true, ids: [activeImage.id], label: activeImage.name })}
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={async () => {
                  const url = activeImage.outputUrl || activeImage.imageUrl;
                  if (!url) {
                    dispatch(showToast({ type: 'error', message: 'Image URL not available.' }));
                    return;
                  }
                  try {
                    const res = await fetch(url);
                    const blob = await res.blob();
                    const blobUrl = URL.createObjectURL(blob);
                    downloadDataUrl(blobUrl, activeImage.name);
                    URL.revokeObjectURL(blobUrl);
                    dispatch(showToast({ type: 'success', message: `Downloaded ${activeImage.name}` }));
                  } catch {
                    window.open(url, '_blank', 'noopener,noreferrer');
                  }
                }}
              >
                <Download className="w-3.5 h-3.5" /> Download
              </Button>
            </>
          )
        }
      >
        {activeImage && (
          <div className="space-y-4">
            <div className={`h-44 rounded-lg bg-gradient-to-br ${activeImage.accent} flex items-center justify-center`}>
              <ImageIcon className="w-12 h-12 text-white/70" />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 rounded bg-dark-surface-container">
                <p className="text-dark-outline">Tool</p>
                <p className="text-white font-mono uppercase mt-0.5">{activeImage.operation}</p>
              </div>
              <div className="p-2.5 rounded bg-dark-surface-container">
                <p className="text-dark-outline">Format</p>
                <p className="text-white font-mono mt-0.5">{activeImage.format}</p>
              </div>
              <div className="p-2.5 rounded bg-dark-surface-container">
                <p className="text-dark-outline">Dimensions</p>
                <p className="text-white font-mono mt-0.5">{activeImage.dimensions}</p>
              </div>
              <div className="p-2.5 rounded bg-dark-surface-container">
                <p className="text-dark-outline">Created</p>
                <p className="text-white mt-0.5">{activeImage.createdAt}</p>
              </div>
            </div>
            <div className="p-3 rounded bg-dark-surface-container text-xs font-mono flex justify-between">
              <span className="text-dark-outline">Size change:</span>
              <span className="text-dark-secondary">{activeImage.originalSize} → {activeImage.processedSize}</span>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={confirmState.open}
        onClose={() => setConfirmState({ open: false, ids: [], label: '' })}
        onConfirm={executeDelete}
        title="Delete Image?"
        message={`Are you sure you want to delete ${confirmState.label}? This action uses mock data and only removes items from your current session.`}
        confirmLabel="Delete"
      />
    </AppLayout>
  );
}
