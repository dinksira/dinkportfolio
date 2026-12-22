'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  BehanceIcon,
  DribbbleIcon,
  GitHubIcon,
  LinkedInIcon,
  TelegramIcon,
} from '@/components/sections/ToolIcons';
import { useScrollApi } from '@/components/kairo/ScrollProvider';
import { identity, footerSocials, stats } from '@/data/profile';

const ICONS: Record<string, (p: { className?: string }) => JSX.Element> = {
  Behance: BehanceIcon,
  Dribbble: DribbbleIcon,
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  Telegram: TelegramIcon,
};

const INDEX = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'capabilities', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const TZ = 'Africa/Addis_Ababa';

function addisAbabaTime(d: Date) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: TZ,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(d);
  } catch {
    const p = (n: number) => String(n).padStart(2, '0');
    const t = new Date(d.getTime() + 3 * 60 * 60 * 1000);
    return `${p(t.getUTCHours())}:${p(t.getUTCMinutes())}:${p(t.getUTCSeconds())}`;
  }
}

export default function Footer() {
  const { scrollTo } = useScrollApi();
  const pathname = usePathname();
  const [clock, setClock] = useState('--:--:--');

  useEffect(() => {
    const tick = () => setClock(addisAbabaTime(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (pathname === '/') {
      e.preventDefault();
      scrollTo(`#${id}`, -84);
    }
  };

  return (
    <footer className="bg-cocoa text-cream">
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Identity + stats */}
          <div className="lg:col-span-5">
            <p className="script text-4xl leading-none text-cream">
              {identity.name}
              <span className="text-rust-soft">.</span>
            </p>
            <p className="mt-2 text-sm text-cream/70">{identity.role}</p>
            <p className="mt-1 text-sm text-cream/50">{identity.location}</p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {stats.map((s) => (
                <li
                  key={s.label}
                  className="flex items-baseline gap-1.5 text-xs text-cream/55"
                >
                  <span className="font-display text-base text-cream">{s.value}</span>
                  {s.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Index */}
          <nav className="lg:col-span-3" aria-label="Footer">
            <p className="text-[0.625rem] uppercase tracking-[0.22em] text-cream/40">
              Index
            </p>
            <ul className="mt-4 space-y-2">
              {INDEX.map((n) => (
                <li key={n.id}>
                  <a
                    href={`/#${n.id}`}
                    onClick={(e) => go(e, n.id)}
                    className="text-sm text-cream/70 transition-colors hover:text-cream"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Elsewhere */}
          <div className="lg:col-span-2">
            <p className="text-[0.625rem] uppercase tracking-[0.22em] text-cream/40">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2">
              {footerSocials.map((s) => {
                const Icon = ICONS[s.name];
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-cream/70 transition-colors hover:text-cream"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {s.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Clock */}
          <div className="lg:col-span-2 lg:text-right">
            <p className="text-[0.625rem] uppercase tracking-[0.22em] text-cream/40">
              Addis Ababa Time
            </p>
            <p className="mt-3 font-display text-2xl tabular-nums text-cream">{clock}</p>
            <p className="text-[0.625rem] uppercase tracking-[0.18em] text-cream/40">
              UTC+3
            </p>
            <a
              href={identity.resumeFile}
              download
              className="mt-4 inline-block text-xs text-cream/60 underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              Download Résumé
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-cream/45">
            © {new Date().getFullYear()} {identity.name}. Built with Next.js, TypeScript
            &amp; Tailwind CSS.
          </p>
          <p className="script text-lg text-cream/60">
            Designed with warm coffee in Addis Ababa
          </p>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="rounded-full border border-cream/25 px-4 py-2 text-xs text-cream/80 transition-colors hover:border-cream/60 hover:text-cream"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
