import { useRef, useState } from 'react';
import { ArrowDownRight, Camera, Pencil } from 'lucide-react';
import type { ProfileInfo } from '../types/portfolio';
import { readAndCompressImage } from '../utils/imageUpload';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  profile: ProfileInfo;
  projectCount: number;
  photoCount: number;
  onUpdatePortrait: (dataUrl: string, caption?: string) => void;
  onOpenEditProfile: () => void;
}

export function HeroSection({
  profile,
  projectCount,
  photoCount,
  onUpdatePortrait,
  onOpenEditProfile,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePortraitChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setIsProcessing(true);
    try {
      const { dataUrl } = await readAndCompressImage(file, 1400, 0.86);
      onUpdatePortrait(dataUrl, `${profile.fullName} · ${profile.location}`);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to upload photo.');
    } finally {
      setIsProcessing(false);
      event.target.value = '';
    }
  };

  return (
    <section id="top" className="pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Split-Screen Hero Grid with matched height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Typographic hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-6">
            <div>
              <p className="text-sm text-[#52525B] flex flex-wrap items-center gap-x-2 gap-y-1 mb-6">
                <span className="font-medium text-[#111113]">{profile.fullName}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.location}</span>
              </p>

              <h1
                className="font-display font-bold tracking-[-0.03em] text-[#111113] leading-[1.05] max-w-2xl"
                style={{
                  fontSize: 'clamp(2.4rem, 4.6vw, 4.1rem)',
                  textWrap: 'balance',
                }}
              >
                {profile.headline}
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-[#52525B] max-w-[58ch]">
                {profile.lead}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Explore projects</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenEditProfile}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#111113] bg-white border border-[#E4E4E7] hover:border-[#111113] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Pencil className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
                  <span>Edit profile</span>
                </button>
              </div>
            </div>

            <div className="mt-12 lg:mt-16 pt-6 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4 text-sm text-[#52525B]">
              <span>
                Currently studying in {profile.grade} at{' '}
                <strong className="font-medium text-[#111113]">{profile.school}</strong>
              </span>
              <a
                href="#photography"
                className="text-[#111113] font-medium hover:text-[#2563EB] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                View photography archive
              </a>
            </div>
          </div>

          {/* Right Column: Full-height Portrait Container */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="group relative overflow-hidden rounded-2xl bg-[#E4E4E7] aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[500px] border border-[#E4E4E7]">
              <ResilientImage
                src={profile.portraitUrl}
                alt={`Portrait of ${profile.fullName}`}
                fallbackTitle={profile.fullName}
                loading="eager"
                className="w-full h-full object-cover object-[50%_42%] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />

              {/* Subtle bottom scrim for caption + quick photo swap */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 flex items-end justify-between gap-3">
                <p className="text-xs text-white/90 leading-snug max-w-[26ch]">
                  {profile.portraitCaption}
                </p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isProcessing}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#111113] bg-white/95 hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
                >
                  <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isProcessing ? 'Saving...' : 'Upload portrait'}</span>
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePortraitChange}
                className="sr-only"
                aria-label="Upload your portrait photo"
              />
            </div>

            {uploadError && (
              <p role="alert" className="mt-2 text-xs text-red-700">
                {uploadError}
              </p>
            )}
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip Below Hero Split */}
        <dl className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E4E4E7] divide-y lg:divide-y-0 lg:divide-x divide-[#E4E4E7]">
          <div className="py-5 pr-4">
            <dt className="text-xs text-[#52525B]">Education</dt>
            <dd className="mt-1 text-base font-semibold text-[#111113] font-display">
              {profile.school}
            </dd>
            <dd className="text-xs text-[#52525B] mt-0.5">{profile.grade}</dd>
          </div>
          <div className="py-5 pl-4 lg:px-6">
            <dt className="text-xs text-[#52525B]">Based in</dt>
            <dd className="mt-1 text-base font-semibold text-[#111113] font-display">
              {profile.location}
            </dd>
            <dd className="text-xs text-[#52525B] mt-0.5">Central Asia · UTC+6</dd>
          </div>
          <div className="py-5 pr-4 lg:px-6">
            <dt className="text-xs text-[#52525B]">Engineering focus</dt>
            <dd className="mt-1 text-base font-semibold text-[#111113] font-display">
              {profile.focus}
            </dd>
            <dd className="text-xs text-[#52525B] mt-0.5 tabular-nums">
              {projectCount} showcased {projectCount === 1 ? 'project' : 'projects'}
            </dd>
          </div>
          <div className="py-5 pl-4 lg:pl-6">
            <dt className="text-xs text-[#52525B]">Photography</dt>
            <dd className="mt-1 text-base font-semibold text-[#111113] font-display">
              35mm &amp; Digital
            </dd>
            <dd className="text-xs text-[#52525B] mt-0.5 tabular-nums">
              {photoCount} archived {photoCount === 1 ? 'frame' : 'frames'}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
