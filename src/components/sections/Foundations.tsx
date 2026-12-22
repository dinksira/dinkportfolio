import { Award, GraduationCap } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { education } from '@/data/profile';

export default function Foundations() {
  return (
    <section id="foundations" className="band sect scroll-mt-24">
      <div className="shell">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="display-md text-ink">
            <em>Foundations</em>
          </h2>
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <span className="text-[0.6875rem] uppercase tracking-[0.18em] text-taupe">
              {education.period}
            </span>
            <span className="chip">{education.grade}</span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {/* Education */}
          <Reveal>
            <article className="card-soft flex h-full flex-col p-7 sm:p-9">
              <GraduationCap className="h-6 w-6 text-rust" aria-hidden="true" />
              <h3 className="mt-5 font-display text-2xl leading-snug text-ink">
                {education.degree}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-rust">{education.school}</p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-taupe">
                {education.period}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-soft">
                {education.finalProjects}
              </p>
            </article>
          </Reveal>

          {/* Credentials */}
          <Reveal delay={0.05}>
            <article className="card-soft flex h-full flex-col p-7 sm:p-9">
              <Award className="h-6 w-6 text-rust" aria-hidden="true" />
              <h3 className="mt-5 font-display text-2xl leading-snug text-ink">
                Certifications
              </h3>
              <ul className="mt-5 space-y-4">
                {education.credentials.map((credential) => (
                  <li
                    key={credential}
                    className="flex items-start gap-3 text-sm leading-relaxed text-soft"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rust" />
                    <span>{credential}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
