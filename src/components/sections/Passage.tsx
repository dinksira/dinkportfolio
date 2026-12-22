import Reveal from '@/components/ui/Reveal';
import { timeline } from '@/data/profile';

export default function Passage() {
  return (
    <section id="process" className="band sect scroll-mt-24">
      <div className="shell">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="display-md text-ink">
            The route <em>so far</em>
          </h2>
          <p className="max-w-[46ch] text-sm leading-relaxed text-soft md:text-right md:text-base">
            From computer science foundations to shipping auction platforms, AI tools,
            and cross-platform education systems.
          </p>
        </Reveal>

        <div className="relative mt-14">
          {/* Dashed connector */}
          <div
            className="absolute left-5 right-5 top-5 hidden border-t border-dashed border-tan lg:block"
            aria-hidden="true"
          />

          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {timeline.map((role, i) => (
              <li key={role.id} className="relative flex flex-col">
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rust/40 bg-cream text-xs font-medium text-rust">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <Reveal delay={i * 0.05} className="mt-6 flex-1">
                  <article className="card-soft flex h-full flex-col p-5 sm:p-6">
                    <p className="text-[0.625rem] uppercase tracking-[0.16em] text-rust">
                      {role.period}
                    </p>
                    <h3 className="mt-3 font-display text-lg leading-snug text-ink">
                      {role.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-rust">{role.company}</p>
                    <p className="mt-0.5 text-xs text-taupe">{role.location}</p>

                    <ul className="mt-4 space-y-2.5">
                      {role.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-soft"
                        >
                          <span className="mt-2 h-px w-3 shrink-0 bg-rust/50" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
