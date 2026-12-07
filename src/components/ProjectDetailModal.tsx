import { useEffect } from 'react';
import { ArrowUpRight, Trash2, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDeleteProject: (id: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onDeleteProject,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden shadow-xl my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E4E7]">
          <p className="text-xs text-[#52525B]">
            {project.category} · {project.role} ·{' '}
            <span className="font-mono tabular-nums">{project.year}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#52525B] hover:text-[#111113] hover:bg-[#F4F4F5] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[80vh] overflow-y-auto">
          {project.imageUrl && (
            <div className="aspect-[16/9] w-full bg-[#ECECE8] border-b border-[#E4E4E7]">
              <ResilientImage
                src={project.imageUrl}
                alt={project.title}
                fallbackTitle={project.title}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111113]">
                {project.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52525B]">
                {project.description}
              </p>
            </div>

            {project.highlights.length > 0 && (
              <div className="pt-5 border-t border-[#E4E4E7]">
                <h3 className="text-xs font-semibold text-[#111113] mb-3">
                  Key Highlights
                </h3>
                <ul className="space-y-2 text-sm text-[#52525B] list-disc pl-5">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-5 border-t border-[#E4E4E7]">
              <h3 className="text-xs font-semibold text-[#111113] mb-1.5">
                Technologies
              </h3>
              <p className="font-mono text-xs text-[#52525B] leading-relaxed">
                {project.stack.join(' · ')}
              </p>
            </div>

            <div className="pt-5 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Live preview</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#111113] border border-[#E4E4E7] hover:border-[#111113] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Source code</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>

              {project.isCustom && (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteProject(project.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Delete project</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
