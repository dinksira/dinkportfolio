import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { projects } from '@/data/profile';

export default function Stay() {
  return (
    <section id="work" className="band sect scroll-mt-24">
      <div className="shell">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="display-md text-ink">
            Selected <em>work</em>
          </h2>
          <p className="max-w-[42ch] text-sm leading-relaxed text-soft md:text-right md:text-base">
            Real products, real users, real institutions — designed and built end to end.
          </p>
        </Reveal>

        <div className="mt-12 space-y-7">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.05}>
              <article className="card-soft p-4 transition-transform duration-500 ease-kairo hover:-translate-y-1 sm:p-6 lg:p-8">
                <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
                  {/* Visual */}
                  <div
                    className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-card">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(min-width: 1024px) 640px, 100vw"
                          className="object-contain p-2 transition-transform duration-700 ease-out hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center font-display text-4xl text-tan">
                          {project.title}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Copy */}
                  <div
                    className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}
                  >
                    <p className="eyebrow text-rust">{project.category}</p>
                    <h3 className="mt-3 font-display text-3xl text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-display text-lg italic text-taupe">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-soft">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-x-2 gap-y-1 text-xs text-taupe">
                      {project.tags.map((tag) => (
                        <span key={tag}>[{tag}]</span>
                      ))}
                    </div>
                    <Link href={`/work/${project.id}`} className="btn-pill mt-6">
                      Read case study
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
