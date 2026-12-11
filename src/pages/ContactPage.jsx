import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail, MapPin, Phone, Send } from 'lucide-react';
import Eyebrow from '../components/Eyebrow';
import IsoScene from '../components/IsoScene';
import Reveal from '../components/Reveal';
import { EDUCATION, EXPERIENCE, LEADERSHIP_AND_CERTS, PROFILE, PROJECTS, SKILL_DOMAINS } from '../data/portfolio';

export default function ContactPage() {
  const [recipientType, setRecipientType] = useState('corporate');
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState(null);
  const [feedback, setFeedback] = useState('');

  const targetEmail = recipientType === 'corporate' ? PROFILE.corporateEmail : PROFILE.email;

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setFeedback(`Address: ${value}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subj = encodeURIComponent(subject.trim() || `Portfolio inquiry from ${name.trim() || 'visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${targetEmail}?subject=${subj}&body=${body}`;
    setFeedback(`Opening your email app addressed to ${targetEmail}.`);
  };

  return (
    <div>
      <section className="frame-grid relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="site-container">
          <div className="grid items-center gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:gap-14">
            <Reveal>
              <Eyebrow>Contact &amp; Resume</Eyebrow>
              <h1
                className="font-display mt-4 font-semibold tracking-[-0.04em] text-[#f0f7ff]"
                style={{ fontSize: 'clamp(36px, 5.2vw, 68px)', lineHeight: 1.02 }}
              >
                Let&rsquo;s <span className="grad-text-frame">connect</span>.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed" style={{ color: 'var(--text-2)' }}>
                Reach out directly for enterprise systems support, network security engineering, or full-stack software collaboration.
              </p>
              <div className="mt-7">
                <a
                  href={PROFILE.cvUrl}
                  download="Md_Nurul_Alam_CV.pdf"
                  className="btn-primary"
                >
                  <Download size={16} /> Download CV (PDF)
                </a>
              </div>
            </Reveal>

            <IsoScene variant="message" />
          </div>
        </div>
      </section>

      <section className="section-line py-14 pb-24 lg:py-20">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="space-y-6">
              {/* Direct Contact Channels */}
              <Reveal>
                <div className="glass p-6 sm:p-7">
                  <h2 className="font-display text-lg font-semibold text-[#f0f7ff]">
                    Direct Contact Channels
                  </h2>

                  <div className="mt-5 space-y-4 text-sm">
                    <div className="chip-card p-4">
                      <div className="font-display text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--cyan)' }}>
                        Corporate · Data Edge Limited
                      </div>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={`mailto:${PROFILE.corporateEmail}`}
                          className="inline-flex items-center gap-2 font-medium text-[#f0f7ff] hover:text-[#00c6ff]"
                        >
                          <Mail size={14} style={{ color: 'var(--cyan)' }} />
                          {PROFILE.corporateEmail}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy('corp', PROFILE.corporateEmail)}
                          aria-label="Copy corporate email address"
                          className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-xs transition-colors hover:border-[#00c6ff]"
                          style={{ borderColor: 'var(--line-2)', color: 'var(--text-2)' }}
                        >
                          {copiedKey === 'corp' ? <Check size={12} style={{ color: 'var(--live)' }} /> : <Copy size={12} />}
                          {copiedKey === 'corp' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <div className="mt-2.5">
                        <a
                          href={`tel:${PROFILE.phone}`}
                          className="inline-flex items-center gap-2 text-sm hover:text-[#f0f7ff]"
                          style={{ color: 'var(--text-2)' }}
                        >
                          <Phone size={14} style={{ color: 'var(--cyan)' }} />
                          {PROFILE.phone}
                        </a>
                      </div>
                    </div>

                    <div className="chip-card p-4">
                      <div className="font-display text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--text-3)' }}>
                        Personal Email
                      </div>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="inline-flex items-center gap-2 font-medium text-[#f0f7ff] hover:text-[#00c6ff]"
                        >
                          <Mail size={14} style={{ color: 'var(--cyan)' }} />
                          {PROFILE.email}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy('personal', PROFILE.email)}
                          aria-label="Copy personal email address"
                          className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-xs transition-colors hover:border-[#00c6ff]"
                          style={{ borderColor: 'var(--line-2)', color: 'var(--text-2)' }}
                        >
                          {copiedKey === 'personal' ? <Check size={12} style={{ color: 'var(--live)' }} /> : <Copy size={12} />}
                          {copiedKey === 'personal' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1 text-xs" style={{ color: 'var(--text-2)' }}>
                      <MapPin size={14} style={{ color: 'var(--cyan)' }} />
                      <span>Baridhara Corporate Office &amp; Motijheel Workstation — Dhaka, Bangladesh</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t pt-5" style={{ borderColor: 'var(--line)' }}>
                    {PROFILE.socials.map((soc) => (
                      <a
                        key={soc.label}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#00c6ff] hover:text-[#f0f7ff]"
                        style={{
                          borderColor: 'var(--line-2)',
                          backgroundColor: 'var(--surface)',
                          color: 'var(--text-2)',
                        }}
                      >
                        {soc.label} <ArrowUpRight size={12} />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Message Composer */}
              <Reveal delay={80}>
                <form onSubmit={handleSubmit} className="glass grid gap-4 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-lg font-semibold text-[#f0f7ff]">
                      Send a Message
                    </h2>
                    <div className="segmented-bar" role="group" aria-label="Select recipient inbox">
                      {[
                        { id: 'corporate', label: 'Corporate' },
                        { id: 'personal', label: 'Personal' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          data-active={recipientType === opt.id}
                          aria-pressed={recipientType === opt.id}
                          onClick={() => setRecipientType(opt.id)}
                          className="segmented-btn py-1 px-3 text-xs"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="text-xs" style={{ color: 'var(--text-3)' }}>
                    Sending to: <span className="font-medium text-[#00c6ff]">{targetEmail}</span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-medium" style={{ color: 'var(--text-2)' }}>
                        Your name
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="field-input px-3.5 py-2.5 text-sm"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-medium" style={{ color: 'var(--text-2)' }}>
                        Your email
                      </span>
                      <input
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="field-input px-3.5 py-2.5 text-sm"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium" style={{ color: 'var(--text-2)' }}>
                      Subject
                    </span>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Systems support, security, or software inquiry"
                      className="field-input px-3.5 py-2.5 text-sm"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-medium" style={{ color: 'var(--text-2)' }}>
                      Message
                    </span>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message..."
                      className="field-input resize-y px-3.5 py-2.5 text-sm"
                    />
                  </label>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button type="submit" className="btn-primary btn-sm">
                      <Send size={14} /> Open in email app
                    </button>
                    {feedback && (
                      <span className="text-xs" style={{ color: 'var(--cyan)' }}>
                        {feedback}
                      </span>
                    )}
                  </div>
                </form>
              </Reveal>
            </div>

            {/* Readable Resume Overview */}
            <section className="glass p-6 sm:p-8">
              <Reveal>
                <div
                  className="flex items-center justify-between gap-2 border-b pb-4"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div className="flex items-center gap-2.5">
                    <FileText size={18} style={{ color: 'var(--cyan)' }} />
                    <h2 className="font-display text-lg font-semibold text-[#f0f7ff]">
                      Resume Overview
                    </h2>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--text-3)' }}>
                    Updated Dec 2026
                  </span>
                </div>
              </Reveal>

              <div className="mt-6 space-y-6 text-sm">
                <Reveal delay={50}>
                  <div>
                    <div
                      className="font-display mb-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
                      style={{ color: 'var(--cyan)' }}
                    >
                      Experience
                    </div>
                    <div className="space-y-3">
                      {EXPERIENCE.map((job) => (
                        <div key={job.company} className="chip-card p-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-display font-semibold text-[#f0f7ff]">
                              {job.role} — {job.company}
                            </span>
                            <span className="text-xs font-medium" style={{ color: 'var(--cyan)' }}>
                              {job.period}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs" style={{ color: 'var(--text-3)' }}>
                            {job.location}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>
                            {job.pillars[0].detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={70}>
                  <div>
                    <div
                      className="font-display mb-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
                      style={{ color: 'var(--cyan)' }}
                    >
                      Education
                    </div>
                    <div className="chip-card flex flex-wrap items-baseline justify-between gap-2 p-4">
                      <div>
                        <div className="font-display font-semibold text-[#f0f7ff]">{EDUCATION.degree}</div>
                        <div className="mt-0.5 text-xs" style={{ color: 'var(--text-2)' }}>
                          {EDUCATION.institution}
                        </div>
                      </div>
                      <span className="text-xs font-medium" style={{ color: 'var(--cyan)' }}>
                        {EDUCATION.period}
                      </span>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={90}>
                  <div>
                    <div
                      className="font-display mb-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
                      style={{ color: 'var(--cyan)' }}
                    >
                      Core Technical Stack
                    </div>
                    <div className="chip-card space-y-2.5 p-4 text-xs">
                      {SKILL_DOMAINS.map((dom) => (
                        <div key={dom.id}>
                          <span className="font-semibold text-[#f0f7ff]">{dom.name}: </span>
                          <span style={{ color: 'var(--text-2)' }}>
                            {dom.items.map((i) => i.name).join(' · ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={110}>
                  <div>
                    <div
                      className="font-display mb-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
                      style={{ color: 'var(--cyan)' }}
                    >
                      Projects ({PROJECTS.length})
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {PROJECTS.map((p) => (
                        <Link
                          key={p.slug}
                          to={`/projects/${p.slug}`}
                          className="chip-card block px-3.5 py-2.5"
                        >
                          <div className="font-display text-xs font-semibold text-[#f0f7ff]">
                            {p.shortTitle}
                          </div>
                          <div className="mt-0.5 text-[11px]" style={{ color: 'var(--text-3)' }}>
                            {p.tags.slice(0, 3).join(' · ')}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={130}>
                  <div>
                    <div
                      className="font-display mb-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
                      style={{ color: 'var(--cyan)' }}
                    >
                      Certifications &amp; Leadership
                    </div>
                    <ul className="space-y-1.5 text-xs" style={{ color: 'var(--text-2)' }}>
                      {LEADERSHIP_AND_CERTS.map((c) => (
                        <li key={c.org}>
                          <span className="font-medium text-[#f0f7ff]">{c.org}</span> — {c.role} ({c.period})
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
