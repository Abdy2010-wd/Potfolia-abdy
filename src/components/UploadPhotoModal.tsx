import { useEffect, useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import type { PhotoCategory, PhotoItem } from '../types/portfolio';
import { readAndCompressImage } from '../utils/imageUpload';

interface UploadPhotoModalProps {
  open: boolean;
  onClose: () => void;
  onAddPhoto: (photo: Omit<PhotoItem, 'id' | 'isCustom'>) => void;
}

const CATEGORIES: PhotoCategory[] = ['Portraits', 'Community', 'Landscapes', 'Street'];

export function UploadPhotoModal({
  open,
  onClose,
  onAddPhoto,
}: UploadPhotoModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [orientation, setOrientation] = useState<'landscape' | 'portrait' | 'wide'>('landscape');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PhotoCategory>('Landscapes');
  const [location, setLocation] = useState('Kyrgyzstan');
  const [date, setDate] = useState(() =>
    new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  );
  const [caption, setCaption] = useState('');
  const [camera, setCamera] = useState('35mm Digital');
  const [lens, setLens] = useState('35mm');
  const [aperture, setAperture] = useState('f/2.8');
  const [shutter, setShutter] = useState('1/500s');
  const [iso, setIso] = useState('100');
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setIsProcessing(true);
    try {
      const result = await readAndCompressImage(file, 1600, 0.84);
      setPreviewUrl(result.dataUrl);
      setOrientation(result.orientation);
      if (!title.trim()) {
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
        setTitle(cleanName.charAt(0).toUpperCase() + cleanName.slice(1));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process image.');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetForm = () => {
    setPreviewUrl('');
    setTitle('');
    setCaption('');
    setError(null);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!previewUrl) {
      setError('Please select a photograph to upload.');
      return;
    }
    if (!title.trim()) {
      setError('Please enter a title for your photograph.');
      return;
    }

    onAddPhoto({
      title: title.trim(),
      category,
      location: location.trim() || 'Kyrgyzstan',
      date: date.trim() || '2026',
      caption: caption.trim(),
      imageUrl: previewUrl,
      orientation,
      exif: {
        camera: camera.trim() || 'Camera',
        lens: lens.trim() || '35mm',
        aperture: aperture.trim() || 'f/2.8',
        shutter: shutter.trim() || '1/250s',
        iso: iso.trim() || '100',
      },
    });
    resetForm();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Upload photograph"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden shadow-xl my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E4E7]">
          <h2 className="font-display text-lg font-semibold text-[#111113]">
            Upload photograph
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close upload dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#52525B] hover:text-[#111113] hover:bg-[#F4F4F5]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
          {/* File Drop Area */}
          <div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                void handleFile(e.dataTransfer.files?.[0]);
              }}
              className="w-full rounded-xl border border-dashed border-[#A1A1AA] hover:border-[#2563EB] bg-[#F7F7F5] transition-colors overflow-hidden text-center"
            >
              {previewUrl ? (
                <div className="relative aspect-[16/10] w-full bg-[#111113]">
                  <img
                    src={previewUrl}
                    alt="Upload preview"
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-medium bg-white/95 text-[#111113] rounded-md">
                    Change image
                  </span>
                </div>
              ) : (
                <div className="py-10 px-4 flex flex-col items-center gap-2 text-[#52525B]">
                  <Upload className="w-6 h-6 text-[#111113]" strokeWidth={1.5} />
                  <span className="text-sm font-medium text-[#111113]">
                    {isProcessing ? 'Processing image...' : 'Choose a photo or drag it here'}
                  </span>
                  <span className="text-xs">
                    JPEG, PNG, or WebP · Saved locally in your browser
                  </span>
                </div>
              )}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => void handleFile(e.target.files?.[0])}
              className="sr-only"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="photo-title" className="block text-xs font-medium text-[#111113] mb-1">
                Title
              </label>
              <input
                id="photo-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ala-Archa Morning"
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="photo-category" className="block text-xs font-medium text-[#111113] mb-1">
                Category
              </label>
              <select
                id="photo-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as PhotoCategory)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="photo-location" className="block text-xs font-medium text-[#111113] mb-1">
                Location
              </label>
              <input
                id="photo-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Bishkek, Kyrgyzstan"
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="photo-date" className="block text-xs font-medium text-[#111113] mb-1">
                Date
              </label>
              <input
                id="photo-date"
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="December 2026"
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="photo-caption" className="block text-xs font-medium text-[#111113] mb-1">
              Caption (optional)
            </label>
            <textarea
              id="photo-caption"
              rows={2}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Short note about the light, location, or story behind the frame."
              className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none resize-none"
            />
          </div>

          <div className="pt-2 border-t border-[#E4E4E7]">
            <p className="text-xs font-medium text-[#52525B] mb-2.5">
              Camera metadata (optional)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <input
                type="text"
                value={camera}
                onChange={(e) => setCamera(e.target.value)}
                aria-label="Camera"
                placeholder="Camera"
                className="col-span-2 sm:col-span-1 px-2.5 py-1.5 text-xs font-mono bg-[#F7F7F5] border border-[#E4E4E7] rounded-md"
              />
              <input
                type="text"
                value={lens}
                onChange={(e) => setLens(e.target.value)}
                aria-label="Focal length"
                placeholder="35mm"
                className="px-2.5 py-1.5 text-xs font-mono bg-[#F7F7F5] border border-[#E4E4E7] rounded-md"
              />
              <input
                type="text"
                value={aperture}
                onChange={(e) => setAperture(e.target.value)}
                aria-label="Aperture"
                placeholder="f/2.8"
                className="px-2.5 py-1.5 text-xs font-mono bg-[#F7F7F5] border border-[#E4E4E7] rounded-md"
              />
              <input
                type="text"
                value={shutter}
                onChange={(e) => setShutter(e.target.value)}
                aria-label="Shutter speed"
                placeholder="1/500s"
                className="px-2.5 py-1.5 text-xs font-mono bg-[#F7F7F5] border border-[#E4E4E7] rounded-md"
              />
              <input
                type="text"
                value={iso}
                onChange={(e) => setIso(e.target.value)}
                aria-label="ISO"
                placeholder="100"
                className="px-2.5 py-1.5 text-xs font-mono bg-[#F7F7F5] border border-[#E4E4E7] rounded-md"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#52525B] hover:text-[#111113] rounded-lg min-h-[40px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isProcessing}
              className="px-5 py-2 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 rounded-lg transition-colors min-h-[40px]"
            >
              Add to gallery
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
