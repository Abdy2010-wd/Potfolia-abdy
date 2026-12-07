import { useState } from 'react';
import { ArrowUp, ArrowUpRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { EDUCATION_TIMELINE, SKILL_GROUPS } from '../data/defaultPortfolio';
import type { ProfileInfo } from '../types/portfolio';

interface AboutContactSectionProps {
  profile: ProfileInfo;
  onOpenEditProfile: () => void;
  onResetAll: () => void;
}

export function AboutContactSection({
  profile,
  onOpenEditProfile,
  onResetAll,
}: AboutContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* About & Education Section */}
      <section
        id="about"
        className="py-16 sm:py-24 border-t border-[#E4E4E7] bg-white scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left column: About story & technical stack */}
            <div className="lg:col-span-6">
              <p className="text-sm text-[#52525B] mb-2">03. About Me</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]"
                style={{ textWrap: 'balance' }}
              >
                Code meets composition.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-[1.7] text-[#52525B] max-w-[60ch]">
                {profile.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-[#E4E4E7]">
                <h3 className="font-display text-lg font-semibold text-[#111113] mb-4">
                  Technical Stack &amp; Craft
                </h3>
                <dl className="divide-y divide-[#E4E4E7]">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.label}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                    >
                      <dt className="sm:col-span-4 text-sm font-medium text-[#111113]">
                        {group.label}
                      </dt>
                      <dd className="sm:col-span-8 text-sm text-[#52525B] leading-relaxed">
                        {group.items}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right column: Education & Journey */}
            <div id="education" className="lg:col-span-6 scroll-mt-24">
              <p className="text-sm text-[#52525B] mb-2">04. Education &amp; Focus</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]">
                {profile.school}
              </h2>

              <ol className="mt-8 divide-y divide-[#E4E4E7] border-t border-[#E4E4E7]">
                {EDUCATION_TIMELINE.map((entry, idx) => (
                  <li key={entry.title} className="py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#111113]">
                        {idx === 0 ? profile.school : entry.title}
                      </h3>
                      <span className="font-mono text-xs text-[#52525B] tabular-nums">
                        {entry.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#2563EB]">
                      {idx === 0
                        ? `${profile.grade} · ${profile.location}`
                        : entry.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                      {entry.details}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-4 pt-6 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#52525B]">
                  Want to update your name, bio, or links?
                </p>
                <button
                  type="button"
                  onClick={onOpenEditProfile}
                  className="text-sm font-medium text-[#111113] hover:text-[#2563EB] underline underline-offset-4 transition-colors"
                >
                  Open profile editor
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-16 sm:py-24 border-t border-[#E4E4E7] bg-[#F7F7F5] scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm text-[#52525B] mb-2">05. Contact</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s build something together.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#52525B]">
                Available for freelance web projects, student collaborations, internships, and photography inquiries across {profile.location} or remotely.
              </p>

              <ul className="mt-8 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7] text-sm">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="py-3.5 flex items-center justify-between text-[#111113] hover:text-[#2563EB] transition-colors"
                  >
                    <span>Email</span>
                    <span className="inline-flex items-center gap-1 text-[#52525B]">
                      {profile.email}
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3.5 flex items-center justify-between text-[#111113] hover:text-[#2563EB] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.telegram}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3.5 flex items-center justify-between text-[#111113] hover:text-[#2563EB] transition-colors"
                  >
                    <span>Telegram</span>
                    <ArrowUpRight className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3.5 flex items-center justify-between text-[#111113] hover:text-[#2563EB] transition-colors"
                  >
                    <span>Instagram</span>
                    <span className="inline-flex items-center gap-1 text-[#52525B]">
                      {profile.instagram.includes('instagram.com/') &&
                      profile.instagram.split('instagram.com/')[1]?.replace(/\/$/, '')
                        ? `@${profile.instagram.split('instagram.com/')[1].replace(/\/$/, '')}`
                        : null}
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 space-y-5"
              >
                {submitted ? (
                  <div className="py-8 text-center space-y-3">
                    <CheckCircle2
                      className="w-8 h-8 text-[#2563EB] mx-auto"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl font-semibold text-[#111113]">
                      Message ready
                    </h3>
                    <p className="text-sm text-[#52525B] max-w-md mx-auto">
                      Thanks for reaching out. Since this portfolio runs locally in your browser, you can also email directly at{' '}
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-[#111113] font-medium underline underline-offset-2"
                      >
                        {profile.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-2 inline-flex items-center px-4 py-2 text-xs font-medium text-[#111113] border border-[#E4E4E7] rounded-lg hover:border-[#111113] transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#111113] mb-1.5"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg text-[#111113] placeholder:text-[#71717A] focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#111113] mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg text-[#111113] placeholder:text-[#71717A] focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#111113] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your project, idea, or collaboration..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg text-[#111113] placeholder:text-[#71717A] focus:bg-white focus:border-[#2563EB] focus:outline-none transition-colors resize-y"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-[#52525B]">
                        Or write directly to {profile.email}
                      </p>
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                      >
                        Send message
                      </button>
                    </div>
                  </>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E4E4E7] bg-[#F7F7F5] py-8">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#52525B]">
          <p>
            © {new Date().getFullYear()} {profile.wordmark} · {profile.school},{' '}
            {profile.location}
          </p>

          <div className="flex items-center gap-6">
            {confirmReset ? (
              <span className="inline-flex items-center gap-2">
                <span className="text-[#111113]">Reset demo content?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmReset(false);
                  }}
                  className="font-medium text-red-700 hover:underline"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="hover:text-[#111113]"
                >
                  Cancel
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 hover:text-[#111113] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset defaults</span>
              </button>
            )}

            <a
              href="#top"
              className="inline-flex items-center gap-1 text-[#111113] font-medium hover:text-[#2563EB] transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
