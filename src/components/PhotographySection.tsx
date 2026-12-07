import { useState } from 'react';
import { Expand, Upload } from 'lucide-react';
import type { PhotoCategory, PhotoItem } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface PhotographySectionProps {
  photos: PhotoItem[];
  onSelectPhoto: (index: number, visibleList: PhotoItem[]) => void;
  onOpenUploadPhoto: () => void;
}

const PHOTO_FILTERS: Array<'All' | PhotoCategory> = [
  'All',
  'Portraits',
  'Landscapes',
  'Community',
];

export function PhotographySection({
  photos,
  onSelectPhoto,
  onOpenUploadPhoto,
}: PhotographySectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | PhotoCategory>('All');

  const filtered =
    activeFilter === 'All'
      ? photos
      : photos.filter((photo) => photo.category === activeFilter);

  const ribbonText =
    'Selected photographs · Kyrgyzstan · Tian Shan · Issyk-Kul · 35mm documentary · ';

  return (
    <section id="photography" className="scroll-mt-16">
      {/* Subtle editorial marquee section divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#E4E4E7] bg-white py-3.5 select-none"
      >
        <div className="flex w-max animate-marquee text-xs font-medium tracking-wide text-[#52525B]">
          <span className="pr-2">{ribbonText.repeat(4)}</span>
          <span className="pr-2">{ribbonText.repeat(4)}</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm text-[#52525B] mb-2">02. Visual Archive</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]"
              style={{ textWrap: 'balance' }}
            >
              Photography
            </h2>
            <p className="mt-2 text-sm text-[#52525B] max-w-[52ch]">
              Click any frame to open the fullscreen viewer with camera metadata, or upload your own photographs directly from your device.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter photographs by category"
              className="inline-flex items-center gap-1 p-1 bg-[#ECECE8] rounded-lg"
            >
              {PHOTO_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[32px] ${
                      isActive
                        ? 'bg-white text-[#111113] shadow-xs'
                        : 'text-[#52525B] hover:text-[#111113]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenUploadPhoto}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#111113] hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Upload photo</span>
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center border border-[#E4E4E7] rounded-2xl bg-white">
            <p className="text-sm text-[#52525B]">
              No photographs in this category yet.
            </p>
            <button
              type="button"
              onClick={onOpenUploadPhoto}
              className="mt-3 text-sm font-medium text-[#2563EB] hover:underline"
            >
              Upload your first photo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            {filtered.map((photo, index) => {
              const prev = filtered[index - 1];
              const next = filtered[index + 1];
              const isWide = photo.orientation === 'wide';
              const isPortrait = photo.orientation === 'portrait';
              const pairedWithLandscape =
                isPortrait &&
                ((prev && prev.orientation === 'landscape') ||
                  (next && next.orientation === 'landscape'));

              const spanClass = isWide
                ? 'md:col-span-12 aspect-[16/9]'
                : isPortrait
                ? pairedWithLandscape
                  ? 'md:col-span-5 aspect-[4/5]'
                  : filtered.length === 2
                  ? 'md:col-span-6 aspect-[4/5]'
                  : 'md:col-span-4 aspect-[3/4]'
                : 'md:col-span-7 aspect-[4/3] md:aspect-auto md:min-h-[420px]';

              return (
                <figure
                  key={photo.id}
                  className={`group relative overflow-hidden rounded-2xl bg-[#111113] border border-[#E4E4E7] ${spanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectPhoto(index, filtered)}
                    className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    aria-label={`Open ${photo.title} in fullscreen viewer`}
                  >
                    <ResilientImage
                      src={photo.imageUrl}
                      alt={`${photo.title} — ${photo.location}`}
                      fallbackTitle={photo.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />

                    {/* Measured contrast scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-5 sm:p-6">
                      <div className="flex justify-end">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black/55 text-white backdrop-blur-xs">
                          <Expand className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>

                      <figcaption className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                        <div>
                          <p className="font-display text-lg font-semibold text-white leading-tight">
                            {photo.title}
                          </p>
                          <p className="text-xs text-white/80 mt-1">
                            {photo.location} · {photo.date}
                          </p>
                        </div>
                        <p className="font-mono text-[11px] text-white/80 tabular-nums shrink-0">
                          {photo.exif.lens} · {photo.exif.aperture} · {photo.exif.shutter} · ISO {photo.exif.iso}
                        </p>
                      </figcaption>
                    </div>
                  </button>
                </figure>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
