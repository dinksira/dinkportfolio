'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react';
import {
  BehanceIcon,
  DribbbleIcon,
  GitHubIcon,
  LinkedInIcon,
  TelegramIcon,
  UpworkIcon,
} from '@/components/sections/ToolIcons';
import { identity, socials, whatsappQr } from '@/data/profile';

const SOCIAL_ICONS: Record<string, (p: { className?: string }) => JSX.Element> = {
  Behance: BehanceIcon,
  Dribbble: DribbbleIcon,
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  Upwork: UpworkIcon,
  Telegram: TelegramIcon,
};

const DETAILS = [
  { label: 'Email', value: identity.email, href: `mailto:${identity.email}`, Icon: Mail },
  { label: 'Phone', value: identity.phone, href: identity.phoneHref, Icon: Phone },
  { label: 'Based in', value: identity.location, href: undefined, Icon: MapPin },
];

const WA_HREF = `https://wa.me/${identity.phone.replace(/[^0-9]/g, '')}`;

const empty = { name: '', email: '', subject: '', message: '' };

export default function Expedition() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'opened'>('idle');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const href =
      `mailto:${identity.email}` +
      `?subject=${encodeURIComponent(form.subject)}` +
      `&body=${encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)}`;
    window.location.href = href;
    setForm(empty);
    setStatus('opened');
  };

  return (
    <section id="contact" className="sect scroll-mt-24">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Intro + details */}
        <div className="lg:col-span-5">
          <h2 className="display-md text-ink">
            Start <em>something</em>
          </h2>
          <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-soft sm:text-base">
            Currently {identity.availability.toLowerCase()} in {identity.location}.
            Let&apos;s build something together.
          </p>

          <ul className="mt-8 space-y-4">
            {DETAILS.map(({ label, value, href, Icon }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-tan text-rust">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.625rem] uppercase tracking-[0.18em] text-taupe">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="break-all text-sm text-ink transition-colors hover:text-rust"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm text-ink">{value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <ul className="mt-8 flex flex-wrap gap-2">
            {socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.name];
              return (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-tan text-soft transition-colors hover:border-rust hover:text-rust"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <a
              href={identity.resumeFile}
              download
              className="border-b border-rust/40 pb-0.5 text-rust transition-colors hover:border-rust hover:text-rust-deep"
            >
              Download Résumé
            </a>
            <a
              href={identity.resumeDrive}
              target="_blank"
              rel="noopener noreferrer"
              className="text-taupe transition-colors hover:text-rust"
            >
              View on Google Drive
            </a>
          </div>

          {/* WhatsApp */}
          <div className="mt-8 flex max-w-sm items-center gap-4 rounded-2xl border border-tan/60 bg-card p-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-tan bg-white p-1">
              <Image
                src={whatsappQr}
                alt="WhatsApp QR code"
                fill
                sizes="64px"
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-[0.625rem] uppercase tracking-[0.18em] text-rust">
                Direct WhatsApp
              </p>
              <a
                href={WA_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex items-center gap-1 text-sm text-ink transition-colors hover:text-rust"
              >
                {identity.phone}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="card-soft p-6 sm:p-9 lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">
                Your name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Your name"
                className="field"
              />
            </div>
            <div>
              <label htmlFor="email" className="field-label">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="you@example.com"
                className="field"
              />
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="subject" className="field-label">
              Subject / Project type
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
              placeholder="New Platform, MVP, or Redesign"
              className="field"
            />
          </div>

          <div className="mt-6">
            <label htmlFor="message" className="field-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              placeholder="Tell me about what you are planning to build, timeline, and any technical requirements…"
              className="field field-area resize-none"
            />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button type="submit" className="btn-pill">
              Send message
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-xs text-taupe">Usually replies within 24 hours.</p>
          </div>

          {status === 'opened' && (
            <p className="mt-3 text-xs font-medium text-rust">
              ✓ Mail client opened. Looking forward to connecting!
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
