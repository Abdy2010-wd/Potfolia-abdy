import { useEffect, useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { readAndCompressImage } from '../utils/imageUpload';

interface AddProjectModalProps {
  open: boolean;
  onClose: () => void;
  onAddProject: (project: Omit<ProjectItem, 'id' | 'isCustom'>) => void;
}

const CATEGORIES: ProjectCategory[] = ['Web Apps', 'Mobile & UI', 'Tools'];

export function AddProjectModal({
  open,
  onClose,
  onAddProject,
}: AddProjectModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Web Apps');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [role, setRole] = useState('Full-Stack Developer');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [stackInput, setStackInput] = useState('TypeScript, React, Tailwind CSS');
  const [highlightsInput, setHighlightsInput] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCoverUpload = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    try {
      const { dataUrl } = await readAndCompressImage(file, 1400, 0.84);
      setImageUrl(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to upload image.');
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !summary.trim()) {
      setError('Please enter a project title and short summary.');
      return;
    }

    const stack = stackInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const highlights = highlightsInput
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    onAddProject({
      title: title.trim(),
      category,
      year: year.trim() || String(new Date().getFullYear()),
      role: role.trim() || 'Developer',
      summary: summary.trim(),
      description: description.trim() || summary.trim(),
      stack: stack.length > 0 ? stack : ['TypeScript'],
      highlights,
      imageUrl,
      visualVariant: imageUrl ? undefined : 'terminal',
      liveUrl: liveUrl.trim() || undefined,
      repoUrl: repoUrl.trim() || undefined,
    });

    setTitle('');
    setSummary('');
    setDescription('');
    setHighlightsInput('');
    setLiveUrl('');
    setRepoUrl('');
    setImageUrl(undefined);
    setError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add software project"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden shadow-xl my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E4E7]">
          <h2 className="font-display text-lg font-semibold text-[#111113]">
            Add software project
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add project dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#52525B] hover:text-[#111113] hover:bg-[#F4F4F5]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          {error && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="proj-title" className="block text-xs font-medium text-[#111113] mb-1">
                Project title
              </label>
              <input
                id="proj-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Class Schedule Bot"
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="proj-year" className="block text-xs font-medium text-[#111113] mb-1">
                Year
              </label>
              <input
                id="proj-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="proj-cat" className="block text-xs font-medium text-[#111113] mb-1">
                Category
              </label>
              <select
                id="proj-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="proj-role" className="block text-xs font-medium text-[#111113] mb-1">
                Role
              </label>
              <input
                id="proj-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Solo Developer"
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="proj-summary" className="block text-xs font-medium text-[#111113] mb-1">
              Short summary
            </label>
            <input
              id="proj-summary"
              type="text"
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="One-line overview displayed on the project card."
              className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="proj-desc" className="block text-xs font-medium text-[#111113] mb-1">
              Full description (optional)
            </label>
            <textarea
              id="proj-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Problem solved, architecture choices, and outcome."
              className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none resize-y"
            />
          </div>

          <div>
            <label htmlFor="proj-stack" className="block text-xs font-medium text-[#111113] mb-1">
              Tech stack (comma separated)
            </label>
            <input
              id="proj-stack"
              type="text"
              value={stackInput}
              onChange={(e) => setStackInput(e.target.value)}
              placeholder="TypeScript, React, Node.js"
              className="w-full px-3 py-2 text-sm font-mono bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="proj-highlights" className="block text-xs font-medium text-[#111113] mb-1">
              Key highlights (one per line, optional)
            </label>
            <textarea
              id="proj-highlights"
              rows={2}
              value={highlightsInput}
              onChange={(e) => setHighlightsInput(e.target.value)}
              placeholder="Built REST API with rate limiting&#10;Responsive dark & light interface"
              className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none resize-y"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="proj-live" className="block text-xs font-medium text-[#111113] mb-1">
                Live URL (optional)
              </label>
              <input
                id="proj-live"
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="proj-repo" className="block text-xs font-medium text-[#111113] mb-1">
                GitHub URL (optional)
              </label>
              <input
                id="proj-repo"
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[#111113] mb-1">
              Cover screenshot (optional)
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full px-4 py-3 text-xs font-medium text-[#111113] bg-[#F7F7F5] border border-dashed border-[#A1A1AA] hover:border-[#2563EB] rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>{imageUrl ? 'Screenshot selected — click to replace' : 'Upload project screenshot'}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => void handleCoverUpload(e.target.files?.[0])}
              className="sr-only"
            />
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
              className="px-5 py-2 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors min-h-[40px]"
            >
              Save project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
