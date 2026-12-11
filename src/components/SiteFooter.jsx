import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import { BrandMark } from './Navbar';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Skills', to: '/skills' },
  { label: 'Contact & Resume', to: '/contact' },
];

const FEATURED_LINKS = [
  { label: 'Mipro ERP Platform', to: '/projects/mipro-erp' },
  { label: 'Real-Time NIDS', to: '/projects/nids' },
  { label: 'Service for Humanity', to: '/projects/service-for-humanity' },
  { label: 'Gemini Tool Agents', to: '/projects/ai-agents' },
];

export default function SiteFooter() {
  return (
    <footer
      className="relative z-10 border-t pt-16 pb-10"
      style={{
        borderColor: 'var(--line)',
        background: 'linear-gradient(180deg, transparent 0%, rgba(20, 38, 83, 0.58) 100%)',
      }}
    >
      <div className="site-container">
        <div className="grid gap-10 pb-12 lg:grid-cols-[1.8fr_1fr_1.1fr_1.3fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <BrandMark />
              <span className="font-display text-base font-bold tracking-[0.04em] text-[#f0f7ff]">
                MD. NURUL ALAM
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
              Junior System Support Engineer at Data Edge Limited — deploying and supporting HPE Enterprise systems for corporate and banking data centers, while building network defense tools and full-stack web software.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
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

          <div>
            <div
              className="font-display mb-4 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--cyan)' }}
            >
              Navigation
            </div>
            <ul className="space-y-2.5 text-sm" style={{ color: 'var(--text-2)' }}>
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-[#f0f7ff]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div
              className="font-display mb-4 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--cyan)' }}
            >
              Featured Work
            </div>
            <ul className="space-y-2.5 text-sm" style={{ color: 'var(--text-2)' }}>
              {FEATURED_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-[#f0f7ff]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div
              className="font-display mb-4 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: 'var(--cyan)' }}
            >
              Direct Contact
            </div>
            <ul className="space-y-2.5 text-sm" style={{ color: 'var(--text-2)' }}>
              <li>
                <a href={`mailto:${PROFILE.corporateEmail}`} className="transition-colors hover:text-[#00c6ff]">
                  {PROFILE.corporateEmail}
                </a>
              </li>
              <li>
                <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-[#00c6ff]">
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a href={`tel:${PROFILE.phone}`} className="transition-colors hover:text-[#f0f7ff]">
                  {PROFILE.phone}
                </a>
              </li>
              <li style={{ color: 'var(--text-3)' }}>Baridhara &amp; Motijheel, Dhaka</li>
              <li className="pt-1">
                <a
                  href={PROFILE.cvUrl}
                  download="Md_Nurul_Alam_CV.pdf"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors hover:underline"
                  style={{ color: 'var(--cyan)', fontFamily: 'var(--font-display)' }}
                >
                  <Download size={13} /> Download CV (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="flex flex-col justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--line)', color: 'var(--text-3)' }}
        >
          <span>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
          <span>Data Edge Limited · Dhaka, Bangladesh · Tip: Press Ctrl + K for quick search</span>
        </div>
      </div>
    </footer>
  );
}
