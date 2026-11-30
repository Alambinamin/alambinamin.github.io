import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileText, Send } from 'lucide-react';
import Reveal from '../components/Reveal';
import { EDUCATION, EXPERIENCE, LEADERSHIP_AND_CERTS, PROFILE, PROJECTS } from '../data/portfolio';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState(null);
  const [feedback, setFeedback] = useState('');

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setFeedback(`Value: ${value}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subj = encodeURIComponent(subject.trim() || `Portfolio inquiry from ${name.trim() || 'visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subj}&body=${body}`;
    setFeedback('Opening your email client with your message pre-filled.');
  };

  return (
    <div className="mx-auto max-w-[1140px] px-6 pt-12 pb-20">
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono-ui text-xs uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
              04 · Contact &amp; Resume
            </span>
            <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
              Connect or Review Resume
            </h1>
            <p className="mt-2 max-w-2xl text-base" style={{ color: 'var(--ink-secondary)' }}>
              Reach out for enterprise systems engineering, network defense, or full-stack software collaboration.
            </p>
          </div>

          <a
            href={PROFILE.cvUrl}
            download="Md_Nurul_Alam_CV.pdf"
            className="font-mono-ui inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-medium"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            <Download size={15} /> Download Updated CV (PDF)
          </a>
        </div>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="space-y-6">
          <Reveal delay={60}>
            <div className="surface-card rounded-2xl p-6">
              <div className="font-display text-lg font-semibold">Direct Channels</div>
              <div className="font-mono-ui mt-4 space-y-3 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                <div>
                  <div className="mb-1 text-[10px] uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
                    Corporate · Data Edge Limited
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a href={`mailto:${PROFILE.corporateEmail}`} className="hover:underline" style={{ color: 'var(--accent)' }}>
                      {PROFILE.corporateEmail}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('corp', PROFILE.corporateEmail)}
                      aria-label="Copy corporate email address"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-0.5 text-[11px]"
                      style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface-inset)' }}
                    >
                      {copiedKey === 'corp' ? <Check size={12} style={{ color: 'var(--accent)' }} /> : <Copy size={12} />}
                      {copiedKey === 'corp' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="mt-1">
                    <a href={`tel:${PROFILE.phone}`} className="hover:underline">
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="mb-1 text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                    Personal Email
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a href={`mailto:${PROFILE.email}`} className="hover:underline" style={{ color: 'var(--accent)' }}>
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('personal', PROFILE.email)}
                      aria-label="Copy personal email address"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-0.5 text-[11px]"
                      style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--surface-inset)' }}
                    >
                      {copiedKey === 'personal' ? <Check size={12} style={{ color: 'var(--accent)' }} /> : <Copy size={12} />}
                      {copiedKey === 'personal' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div style={{ color: 'var(--ink-muted)' }}>{PROFILE.location}</div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {PROFILE.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-ui inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--surface-inset)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {soc.label} <ExternalLink size={11} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <form onSubmit={handleSubmit} className="surface-card grid gap-4 rounded-2xl p-6">
              <div className="font-display text-lg font-semibold">Compose Message</div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-ui text-xs" style={{ color: 'var(--ink-muted)' }}>
                    NAME
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="rounded-lg border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--surface-inset)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink)',
                    }}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-mono-ui text-xs" style={{ color: 'var(--ink-muted)' }}>
                    EMAIL
                  </span>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-lg border px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--surface-inset)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink)',
                    }}
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono-ui text-xs" style={{ color: 'var(--ink-muted)' }}>
                  SUBJECT
                </span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enterprise systems, security, or dev inquiry"
                  className="rounded-lg border px-3.5 py-2.5 text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--surface-inset)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink)',
                  }}
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-mono-ui text-xs" style={{ color: 'var(--ink-muted)' }}>
                  MESSAGE
                </span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your message..."
                  className="resize-y rounded-lg border px-3.5 py-2.5 text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--surface-inset)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink)',
                  }}
                />
              </label>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="font-mono-ui inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-medium"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  <Send size={13} /> Compose email
                </button>
                {feedback && (
                  <span className="font-mono-ui text-xs" style={{ color: 'var(--accent)' }}>
                    {feedback}
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </div>

        <Reveal delay={90}>
          <section className="surface-card rounded-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex items-center gap-2">
                <FileText size={18} style={{ color: 'var(--amber)' }} />
                <h2 className="font-display text-lg font-semibold">Interactive Resume Sheet</h2>
              </div>
              <span className="font-mono-ui text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                Updated Nov 2026
              </span>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div>
                <div className="font-mono-ui mb-2 text-[11px] uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
                  Experience
                </div>
                <div className="space-y-3">
                  {EXPERIENCE.map((job) => (
                    <div key={job.company} className="surface-inset rounded-xl p-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-semibold" style={{ color: 'var(--ink)' }}>
                          {job.role} — {job.company}
                        </span>
                        <span className="font-mono-ui text-xs" style={{ color: 'var(--accent)' }}>
                          {job.period}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {job.location}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {job.pillars[0].detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-ui mb-2 text-[11px] uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
                  Education
                </div>
                <div className="surface-inset flex flex-wrap items-baseline justify-between gap-2 rounded-xl p-3.5">
                  <div>
                    <div className="font-semibold" style={{ color: 'var(--ink)' }}>{EDUCATION.degree}</div>
                    <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>{EDUCATION.institution}</div>
                  </div>
                  <span className="font-mono-ui text-xs" style={{ color: 'var(--accent)' }}>{EDUCATION.period}</span>
                </div>
              </div>

              <div>
                <div className="font-mono-ui mb-2 text-[11px] uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
                  Selected Engineering Projects ({PROJECTS.length})
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {PROJECTS.slice(0, 6).map((p) => (
                    <div key={p.slug} className="surface-inset rounded-lg px-3 py-2">
                      <div className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>{p.shortTitle}</div>
                      <div className="font-mono-ui text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                        {p.tags.slice(0, 3).join(' · ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-ui mb-2 text-[11px] uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
                  Certifications &amp; Leadership
                </div>
                <ul className="space-y-1.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
                  {LEADERSHIP_AND_CERTS.map((c) => (
                    <li key={c.org}>
                      <span className="font-medium" style={{ color: 'var(--ink)' }}>{c.org}</span> — {c.role} ({c.period})
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
