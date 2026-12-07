import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { ProfileInfo } from '../types/portfolio';

interface EditProfileModalProps {
  open: boolean;
  profile: ProfileInfo;
  onClose: () => void;
  onSave: (next: Partial<ProfileInfo>) => void;
}

export function EditProfileModal({
  open,
  profile,
  onClose,
  onSave,
}: EditProfileModalProps) {
  const [wordmark, setWordmark] = useState(profile.wordmark);
  const [fullName, setFullName] = useState(profile.fullName);
  const [headline, setHeadline] = useState(profile.headline);
  const [lead, setLead] = useState(profile.lead);
  const [school, setSchool] = useState(profile.school);
  const [grade, setGrade] = useState(profile.grade);
  const [location, setLocation] = useState(profile.location);
  const [focus, setFocus] = useState(profile.focus);
  const [aboutText, setAboutText] = useState(profile.aboutParagraphs.join('\n\n'));
  const [email, setEmail] = useState(profile.email);
  const [github, setGithub] = useState(profile.github);
  const [githubUsername, setGithubUsername] = useState(profile.githubUsername);
  const [telegram, setTelegram] = useState(profile.telegram);
  const [instagram, setInstagram] = useState(profile.instagram);

  useEffect(() => {
    if (!open) return;
    setWordmark(profile.wordmark);
    setFullName(profile.fullName);
    setHeadline(profile.headline);
    setLead(profile.lead);
    setSchool(profile.school);
    setGrade(profile.grade);
    setLocation(profile.location);
    setFocus(profile.focus);
    setAboutText(profile.aboutParagraphs.join('\n\n'));
    setEmail(profile.email);
    setGithub(profile.github);
    setGithubUsername(profile.githubUsername);
    setTelegram(profile.telegram);
    setInstagram(profile.instagram);
  }, [open, profile]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const paragraphs = aboutText
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    onSave({
      wordmark: wordmark.trim() || 'Portfolio',
      fullName: fullName.trim() || 'Software Developer & Photographer',
      headline: headline.trim() || profile.headline,
      lead: lead.trim() || profile.lead,
      school: school.trim() || 'Light Academy School',
      grade: grade.trim() || '11th Grade',
      location: location.trim() || 'Kyrgyzstan',
      focus: focus.trim() || 'Full-Stack Web & UI',
      aboutParagraphs: paragraphs.length > 0 ? paragraphs : profile.aboutParagraphs,
      email: email.trim() || profile.email,
      github: github.trim() || profile.github,
      githubUsername: githubUsername.trim().replace(/^@/, ''),
      telegram: telegram.trim() || profile.telegram,
      instagram: instagram.trim() || profile.instagram,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit profile"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden shadow-xl my-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E4E7]">
          <h2 className="font-display text-lg font-semibold text-[#111113]">
            Edit profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile editor"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#52525B] hover:text-[#111113] hover:bg-[#F4F4F5]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-wordmark" className="block text-xs font-medium text-[#111113] mb-1">
                Header name / wordmark
              </label>
              <input
                id="prof-wordmark"
                type="text"
                value={wordmark}
                onChange={(e) => setWordmark(e.target.value)}
                placeholder="Your Name"
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prof-fullname" className="block text-xs font-medium text-[#111113] mb-1">
                Role / Full name label
              </label>
              <input
                id="prof-fullname"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-headline" className="block text-xs font-medium text-[#111113] mb-1">
              Hero headline
            </label>
            <input
              id="prof-headline"
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="prof-lead" className="block text-xs font-medium text-[#111113] mb-1">
              Hero intro paragraph
            </label>
            <textarea
              id="prof-lead"
              rows={2}
              value={lead}
              onChange={(e) => setLead(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none resize-y"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-school" className="block text-xs font-medium text-[#111113] mb-1">
                School
              </label>
              <input
                id="prof-school"
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-grade" className="block text-xs font-medium text-[#111113] mb-1">
                Grade
              </label>
              <input
                id="prof-grade"
                type="text"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-location" className="block text-xs font-medium text-[#111113] mb-1">
                Location
              </label>
              <input
                id="prof-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-focus" className="block text-xs font-medium text-[#111113] mb-1">
                Primary focus
              </label>
              <input
                id="prof-focus"
                type="text"
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-about" className="block text-xs font-medium text-[#111113] mb-1">
              About bio (separate paragraphs with a blank line)
            </label>
            <textarea
              id="prof-about"
              rows={4}
              value={aboutText}
              onChange={(e) => setAboutText(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none resize-y"
            />
          </div>

          <div className="pt-2 border-t border-[#E4E4E7] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-email" className="block text-xs font-medium text-[#111113] mb-1">
                Email
              </label>
              <input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-gh-user" className="block text-xs font-medium text-[#111113] mb-1">
                GitHub username (for heatmap)
              </label>
              <input
                id="prof-gh-user"
                type="text"
                value={githubUsername}
                onChange={(e) => {
                  const val = e.target.value.replace(/^@/, '');
                  setGithubUsername(val);
                  if (val.trim()) {
                    setGithub(`https://github.com/${val.trim()}`);
                  }
                }}
                placeholder="your-handle"
                className="w-full px-3 py-2 text-sm font-mono bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-github" className="block text-xs font-medium text-[#111113] mb-1">
                GitHub URL
              </label>
              <input
                id="prof-github"
                type="url"
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-telegram" className="block text-xs font-medium text-[#111113] mb-1">
                Telegram URL
              </label>
              <input
                id="prof-telegram"
                type="url"
                value={telegram}
                onChange={(e) => setTelegram(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="prof-instagram" className="block text-xs font-medium text-[#111113] mb-1">
                Instagram URL
              </label>
              <input
                id="prof-instagram"
                type="url"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg focus:bg-white focus:border-[#2563EB] focus:outline-none"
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
              className="px-5 py-2 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors min-h-[40px]"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
