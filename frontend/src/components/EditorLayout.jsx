import React from 'react';
import AppLayout from './AppLayout';

export default function EditorLayout({ title, subtitle, canvas, controls }) {
  return (
    <AppLayout title={title} subtitle={subtitle}>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4 min-w-0">{canvas}</div>
        <aside className="p-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/50 space-y-5 h-fit">
          {controls}
        </aside>
      </div>
    </AppLayout>
  );
}
