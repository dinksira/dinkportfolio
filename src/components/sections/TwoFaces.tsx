import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';

interface Discipline {
  id: 'design' | 'code';
  number: string;
  tab: string;
  tagline: string;
  title: string;
  description: string;
  skills: string[];
  metrics: { label: string; value: string }[];
}

const DISCIPLINES: Discipline[] = [
  {
    id: 'design',
    number: '01',
    tab: 'Design',
    tagline: 'Where vision becomes form',
    title: 'Designed with Precision & Intent',
    description:
      'Thoughtful visual systems, harmonious hierarchy, and fluid interaction patterns crafted to be intuitive, accessible, and beautiful on every screen.',
    skills: [
      'UI/UX Architecture',
      'Interactive Prototyping',
      'Design Systems',
      'Wireframing & User Journeys',
      'Visual Accessibility',
      'Multi-Device Layouts',
    ],
    metrics: [
      { label: 'Prototypes', value: '30+' },
      { label: 'Platforms', value: '3' },
      { label: 'Precision', value: '100%' },
    ],
  },
  {
    id: 'code',
    number: '02',
    tab: 'Engineering',
    tagline: 'Where form becomes function',
    title: 'Engineered with Care & Craft',
    description:
      'Robust, responsive, and maintainable systems — React and Next.js for the web, Flutter and React Native for mobile, FastAPI and Node.js for the backend.',
    skills: [
      'React & Next.js',
      'TypeScript & JavaScript',
      'Flutter & React Native',
      'Node.js & FastAPI',
      'PostgreSQL & Cloud DBs',
      'RESTful APIs & Auth',
    ],
    metrics: [
      { label: 'Live Apps', value: '10+' },
      { label: 'Reliability', value: '99.9%' },
      { label: 'Clients Served', value: '3+' },
    ],
  },
];

export default function TwoFaces() {
  return (
    <section id="about" className="sect scroll-mt-24">
      <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Portrait */}
        <Reveal className="lg:col-span-5">
          <div className="rounded-[2rem] bg-peach p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-tan/30">
              <Image
                src="/profile1.png"
                alt="Dinksira Elsa at work"
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </Reveal>

        {/* Story */}
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="display-md text-ink">
              A little <em>about</em> me
            </h2>
          </Reveal>

          {DISCIPLINES.map((d, i) => (
            <Reveal key={d.id} delay={0.05 + i * 0.05}>
              <div className={i === 0 ? 'mt-8' : 'mt-10 border-t border-line pt-10'}>
                <p className="eyebrow text-rust">
                  {d.number} — {d.tab}
                </p>
                <h3 className="mt-3 font-display text-2xl text-ink">{d.title}</h3>
                <p className="mt-1 font-display text-lg italic text-rust">
                  {d.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-soft sm:text-base">
                  {d.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {d.skills.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>

                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                  {d.metrics.map((m) => (
                    <div key={m.label}>
                      <dd className="font-display text-2xl text-ink">{m.value}</dd>
                      <dt className="text-[0.625rem] uppercase tracking-[0.16em] text-taupe">
                        {m.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
