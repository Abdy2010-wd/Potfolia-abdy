import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Trash2, X } from 'lucide-react';
import type { PhotoItem } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface PhotoLightboxProps {
  photos: PhotoItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onDeletePhoto: (id: string) => void;
}

export function PhotoLightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
  onDeletePhoto,
}: PhotoLightboxProps) {
  const photo = photos[currentIndex];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight' && photos.length > 1) {
        onNavigate((currentIndex + 1) % photos.length);
      }
      if (event.key === 'ArrowLeft' && photos.length > 1) {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, onClose, onNavigate, photos.length]);

  if (!photo) return null;

  const handleDelete = () => {
    onDeletePhoto(photo.id);
    if (photos.length <= 1) {
      onClose();
    } else {
      onNavigate(Math.min(currentIndex, photos.length - 2));
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-50 bg-[#050505]/96 backdrop-blur-sm text-white flex flex-col"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-5 sm:px-8 h-16 border-b border-white/10 shrink-0">
        <div className="text-xs font-mono text-white/70 tabular-nums">
          {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          <span className="mx-2 text-white/30">·</span>
          <span className="font-sans text-white/90">{photo.category}</span>
        </div>

        <div className="flex items-center gap-2">
          {photo.isCustom && (
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-300 hover:text-white hover:bg-red-600/30 rounded-lg transition-colors min-h-[36px]"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Remove</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen viewer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Media Frame */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center px-4 sm:px-16 py-6">
        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
            aria-label="Previous photograph"
            className="hidden sm:inline-flex absolute left-4 items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <ResilientImage
          src={photo.imageUrl}
          alt={photo.title}
          fallbackTitle={photo.title}
          loading="eager"
          className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
        />

        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % photos.length)}
            aria-label="Next photograph"
            className="hidden sm:inline-flex absolute right-4 items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Bottom Metadata & EXIF Bar */}
      <div className="border-t border-white/10 px-5 sm:px-8 py-5 shrink-0 bg-[#050505]">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
              {photo.title}
            </h3>
            <p className="text-xs text-white/65 mt-0.5">
              {photo.location} · {photo.date}
            </p>
            {photo.caption && (
              <p className="text-sm text-white/80 mt-2 leading-relaxed">
                {photo.caption}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-white/75 tabular-nums shrink-0">
            <span>{photo.exif.camera}</span>
            <span className="text-white/30">·</span>
            <span>{photo.exif.lens}</span>
            <span className="text-white/30">·</span>
            <span>{photo.exif.aperture}</span>
            <span className="text-white/30">·</span>
            <span>{photo.exif.shutter}</span>
            <span className="text-white/30">·</span>
            <span>ISO {photo.exif.iso}</span>
          </div>
        </div>

        {/* Mobile Prev/Next */}
        {photos.length > 1 && (
          <div className="flex sm:hidden items-center justify-between mt-4 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white/90 bg-white/10 rounded-lg min-h-[40px]"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate((currentIndex + 1) % photos.length)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white/90 bg-white/10 rounded-lg min-h-[40px]"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
