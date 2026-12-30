import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ theme, item, items, onClose, onSelect }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (items && items.length > 1) {
        const idx = items.findIndex((s) => s.src === item.src);
        if (idx === -1) return;
        if (e.key === 'ArrowRight') {
          onSelect(items[(idx + 1) % items.length]);
        } else if (e.key === 'ArrowLeft') {
          onSelect(items[(idx - 1 + items.length) % items.length]);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, items, onClose, onSelect]);

  if (!item) return null;

  const currentIdx = items ? items.findIndex((s) => s.src === item.src) : -1;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl rounded-3xl overflow-hidden"
        style={{ backgroundColor: theme.surface }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold truncate" style={{ color: theme.text }}>
              {item.title}
            </h3>
            {item.subtitle && (
              <p className="text-xs sm:text-sm truncate mt-0.5" style={{ color: theme.muted }}>
                {item.subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer shrink-0"
            style={{ backgroundColor: theme.card, color: theme.text }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          className="relative flex items-center justify-center max-h-[75vh] min-h-[280px] p-4 sm:p-6"
          style={{ backgroundColor: theme.bg }}
        >
          {items && items.length > 1 && currentIdx !== -1 && (
            <button
              type="button"
              onClick={() => onSelect(items[(currentIdx - 1 + items.length) % items.length])}
              aria-label="Previous"
              className="absolute left-4 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
              style={{ backgroundColor: theme.card, color: theme.text }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <img
            src={item.src}
            alt={item.title}
            className="max-h-[66vh] max-w-full w-auto h-auto rounded-2xl object-contain"
          />

          {items && items.length > 1 && currentIdx !== -1 && (
            <button
              type="button"
              onClick={() => onSelect(items[(currentIdx + 1) % items.length])}
              aria-label="Next"
              className="absolute right-4 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
              style={{ backgroundColor: theme.card, color: theme.text }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
