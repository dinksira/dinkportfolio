'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useScrollApi } from '@/components/kairo/ScrollProvider';
import { identity } from '@/data/profile';

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export default function Header() {
  const { scrollTo } = useScrollApi();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (pathname === '/') {
      e.preventDefault();
      setOpen(false);
      // Wait for the mobile drawer's height transition before measuring the
      // target, otherwise the section moves up mid-scroll and we overshoot.
      if (open) {
        window.setTimeout(() => scrollTo(`#${id}`, -84), 320);
      } else {
        scrollTo(`#${id}`, -84);
      }
    } else {
      setOpen(false);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-line bg-cream/90 backdrop-blur-md'
          : 'border-b border-transparent bg-cream/60 backdrop-blur-sm'
      }`}
    >
      <div className="shell flex h-20 items-center justify-between gap-6">
        <a
          href="/"
          className="script shrink-0 text-[1.9rem] leading-none text-cocoa transition-colors hover:text-rust"
          aria-label={`${identity.name} — home`}
        >
          {identity.name}
          <span className="rust-dot text-rust">.</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => onClick(e, item.id)}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={identity.resumeFile}
            download
            className="btn-pill btn-pill--soft hidden !px-5 !py-2.5 sm:inline-flex"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-rust hover:text-rust md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-line transition-[max-height,opacity] duration-300 ease-kairo md:hidden ${
          open ? 'max-h-96 border-t bg-cream opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="shell flex flex-col gap-1 py-4" aria-label="Mobile">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => onClick(e, item.id)}
              className="py-2 font-display text-xl text-ink transition-colors hover:text-rust"
            >
              {item.label}
            </a>
          ))}
          <a
            href={identity.resumeFile}
            download
            className="btn-pill btn-pill--soft mt-3 self-start"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
