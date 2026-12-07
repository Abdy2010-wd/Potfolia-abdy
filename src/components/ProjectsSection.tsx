import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { GitHubActivityCard } from './GitHubActivityCard';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  githubUsername: string;
  onChangeGithubUsername: (nextUsername: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenAddProject: () => void;
}

const FILTERS: Array<'All' | ProjectCategory> = ['All', 'Web Apps', 'Mobile & UI', 'Tools'];

function ProjectCustomVisual({
  variant,
}: {
  variant: 'terminal' | 'design-system' | 'recycling';
}) {
  if (variant === 'recycling') {
    return (
      <div className="w-full h-full bg-[#111113] text-white p-6 sm:p-8 flex flex-col justify-between select-none relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#DC2626]/20 blur-2xl"
        />
        <div className="relative flex items-center justify-between text-xs text-white/70 border-b border-white/10 pb-3">
          <span className="font-medium text-white">Environmental Initiative</span>
          <span className="font-mono tabular-nums">Kyrgyzstan</span>
        </div>
        <div className="relative my-5 space-y-2">
          <p className="text-xs font-mono text-[#FCA5A5]">
            Collect · Sort · Recycle
          </p>
          <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight max-w-[18ch]">
            Coca-Cola Recycling Project
          </p>
        </div>
        <div className="relative flex items-center justify-between text-[11px] font-mono text-white/65 pt-3 border-t border-white/10">
          <span>Community Sustainability</span>
          <span>PET Bottle Recovery</span>
        </div>
      </div>
    );
  }

  if (variant === 'terminal') {
    return (
      <div className="w-full h-full bg-[#111113] text-[#F4F4F5] p-6 sm:p-8 flex flex-col justify-between font-mono text-xs select-none">
        <div className="flex items-center justify-between text-[#A1A1AA] border-b border-white/10 pb-3">
          <span>framemeta — batch inspect</span>
          <span className="tabular-nums">4 files</span>
        </div>
        <div className="space-y-2.5 my-4 leading-relaxed">
          <p className="text-[#93C5FD]">$ framemeta scan ./issyk-kul-exports --format json</p>
          <p className="text-[#D4D4D8]">IMG_4021.jpg · 35mm · f/5.6 · 1/640s · ISO 100</p>
          <p className="text-[#D4D4D8]">IMG_4028.jpg · 35mm · f/4.0 · 1/1000s · ISO 200</p>
          <p className="text-[#D4D4D8]">IMG_4039.jpg · 50mm · f/2.8 · 1/15s · ISO 400</p>
          <p className="text-[#A1A1AA]">Wrote captions.json (3.4 KB) in 42ms</p>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#71717A] pt-3 border-t border-white/10">
          <span>Client-side EXIF parser</span>
          <span>Zero uploads</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between border-b border-[#E4E4E7] select-none">
      <div className="flex items-center justify-between text-xs text-[#52525B]">
        <span className="font-medium text-[#111113]">Monograph Grid System</span>
        <span className="font-mono tabular-nums">12 col · 8px base</span>
      </div>
      <div className="my-5 space-y-4">
        <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113] leading-none">
          Aa Bb Cc 0123
        </div>
        <div className="grid grid-cols-6 gap-2 h-14">
          <div className="col-span-2 rounded-md bg-[#111113]" />
          <div className="col-span-2 rounded-md bg-[#2563EB]" />
          <div className="col-span-1 rounded-md bg-[#E4E4E7]" />
          <div className="col-span-1 rounded-md bg-[#F4F4F5] border border-[#E4E4E7]" />
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-[#52525B] pt-3 border-t border-[#E4E4E7]">
        <span>WCAG AA verified contrast</span>
        <span className="font-mono tabular-nums">4.5 : 1+</span>
      </div>
    </div>
  );
}

export function ProjectsSection({
  projects,
  githubUsername,
  onChangeGithubUsername,
  onSelectProject,
  onOpenAddProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-16 sm:py-24 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm text-[#52525B] mb-2">01. Selected Work</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]"
              style={{ textWrap: 'balance' }}
            >
              Software Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Functional interactive filter control */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 p-1 bg-[#ECECE8] rounded-lg"
            >
              {FILTERS.map((filter) => {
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
              onClick={onOpenAddProject}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111113] bg-white border border-[#E4E4E7] hover:border-[#111113] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add project</span>
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center border border-[#E4E4E7] rounded-2xl bg-white">
            <p className="text-sm text-[#52525B]">
              No projects in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="mt-3 text-sm font-medium text-[#2563EB] hover:underline"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((project, index) => {
              const spanFull = filtered.length % 2 === 1 && index === 0;
              return (
                <article
                  key={project.id}
                  className={`group bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden flex flex-col transition-colors duration-200 hover:border-[#A1A1AA] ${
                    spanFull ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className={`text-left flex flex-col h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-inset ${
                      spanFull ? 'md:flex-row' : ''
                    }`}
                  >
                    <div
                      className={`overflow-hidden bg-[#ECECE8] ${
                        spanFull
                          ? 'aspect-[16/10] md:aspect-auto md:w-1/2 md:min-h-[300px] shrink-0'
                          : 'aspect-[16/10] w-full'
                      }`}
                    >
                      {project.imageUrl ? (
                        <ResilientImage
                          src={project.imageUrl}
                          alt={project.title}
                          fallbackTitle={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <ProjectCustomVisual
                          variant={project.visualVariant || 'design-system'}
                        />
                      )}
                    </div>

                    <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 text-xs text-[#52525B] mb-2.5">
                        <span className="truncate">
                          {project.category} · {project.role}
                        </span>
                        <span className="font-mono tabular-nums shrink-0">
                          {project.year}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-[#111113] group-hover:text-[#2563EB] transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="w-5 h-5 text-[#52525B] group-hover:text-[#2563EB] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                        {project.summary}
                      </p>
                    </div>

                    {/* Clean unboxed metadata list with typographic separators */}
                    <p className="mt-6 pt-4 border-t border-[#E4E4E7] text-xs font-mono text-[#52525B] truncate">
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                </button>
              </article>
              );
            })}
          </div>
        )}

        <GitHubActivityCard
          username={githubUsername}
          onChangeUsername={onChangeGithubUsername}
        />
      </div>
    </section>
  );
}
