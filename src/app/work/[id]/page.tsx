import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ScrollProvider } from '@/components/kairo/ScrollProvider';
import { identity, projects } from '@/data/profile';
import { projectDetails } from '@/data/projectDetails';

export function generateStaticParams() {
  return projects.map((project) => ({ id: String(project.id) }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const project = projects.find((p) => String(p.id) === params.id);
  if (!project) return { title: 'Project not found' };
  return {
    title: `${project.title} — ${identity.name}`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => String(p.id) === params.id);
  if (!project) notFound();

  const detail = projectDetails[project.id];
  const index = projects.findIndex((p) => p.id === project.id);
  const next = projects[(index + 1) % projects.length];
  const links = [...(project.links ?? []), ...(detail?.extraLinks ?? [])];

  const meta = [
    { label: 'Role', value: project.category },
    ...(detail?.platform ? [{ label: 'Platform', value: detail.platform }] : []),
    ...(detail?.client ? [{ label: 'Client', value: detail.client }] : []),
    ...(detail?.status ? [{ label: 'Status', value: detail.status }] : []),
  ];

  return (
    <ScrollProvider>
      <Header />
      <main>
        <article className="sect pt-10 sm:pt-14">
          <div className="shell">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.18em] text-rust transition-colors hover:text-rust-deep"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to all work
            </Link>

            <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="display-hero text-ink">
                  {project.title}
                  <span className="text-rust">.</span>
                </h1>
                <p className="mt-4 font-display text-xl italic text-rust sm:text-2xl">
                  {project.subtitle}
                </p>
              </div>
              <p className="text-sm text-soft lg:col-span-4 lg:text-right">
                {project.category}
              </p>
            </div>

            <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-soft sm:text-lg">
              {project.description}
            </p>

            {project.image && (
              <div className="mt-10 rounded-[2rem] bg-peach p-3 sm:p-5">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-card">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 1120px, 100vw"
                    className="object-contain"
                  />
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {meta.map((m) => (
                <p
                  key={m.label}
                  className="rounded-full border border-tan/70 bg-card px-4 py-1.5 text-xs"
                >
                  <span className="text-[0.625rem] uppercase tracking-[0.16em] text-taupe">
                    {m.label}
                  </span>
                  <span className="ml-2 text-ink">{m.value}</span>
                </p>
              ))}
            </div>

            <div className="mx-auto mt-16 max-w-[820px]">
              {detail && (
                <>
                  {/* Overview */}
                  <section>
                    <h2 className="display-sm text-ink">
                      The <em>project</em>
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-soft">
                      {detail.overview}
                    </p>
                  </section>

                  {/* Features */}
                  <section className="mt-14">
                    <h2 className="display-sm text-ink">
                      What it <em>does</em>
                    </h2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {detail.featureGroups.map((group) => (
                        <div
                          key={group.title}
                          className="rounded-2xl border border-tan/60 bg-card p-5"
                        >
                          <h3 className="font-display text-lg text-ink">
                            {group.title}
                          </h3>
                          <ul className="mt-3 space-y-2">
                            {group.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-soft"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rust" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Architecture */}
                  <section className="mt-14">
                    <h2 className="display-sm text-ink">
                      Under the <em>hood</em>
                    </h2>
                    <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                      {detail.flow.map((step, i) => (
                        <li key={step.title} className="rounded-2xl bg-peach p-5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-rust/30 bg-cream text-[0.6875rem] font-medium text-rust">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <h3 className="mt-4 font-display text-lg text-ink">
                            {step.title}
                          </h3>
                          <ul className="mt-2 space-y-1.5 text-[0.8125rem] leading-relaxed text-soft">
                            {step.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ol>
                  </section>

                  {/* Stack */}
                  <section className="mt-14">
                    <h2 className="display-sm text-ink">
                      Stack &amp; <em>tools</em>
                    </h2>
                    <dl className="mt-6 divide-y divide-line/70 border-y border-line/70">
                      {detail.stack.map((s) => (
                        <div
                          key={s.layer}
                          className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-6"
                        >
                          <dt className="w-36 shrink-0 text-[0.625rem] uppercase tracking-[0.18em] text-taupe">
                            {s.layer}
                          </dt>
                          <dd className="text-sm text-ink">{s.tech}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>

                  {/* Metrics */}
                  <section className="mt-14">
                    <h2 className="display-sm text-ink">
                      At a <em>glance</em>
                    </h2>
                    <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                      {detail.metrics.map((m) => (
                        <div key={m.label} className="rounded-2xl bg-peach p-5">
                          <dd
                            className={`font-display text-rust ${
                              m.value.length > 8
                                ? 'text-lg sm:text-xl'
                                : 'text-2xl sm:text-3xl'
                            }`}
                          >
                            {m.value}
                          </dd>
                          <dt className="mt-1 text-[0.625rem] uppercase tracking-[0.14em] text-taupe">
                            {m.label}
                          </dt>
                        </div>
                      ))}
                    </dl>
                  </section>

                  {/* Roles */}
                  {detail.roles && (
                    <section className="mt-14">
                      <h2 className="display-sm text-ink">
                        Roles &amp; <em>permissions</em>
                      </h2>
                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {detail.roles.map((role) => (
                          <li
                            key={role.title}
                            className="rounded-2xl border border-tan/60 bg-card p-4"
                          >
                            <p className="font-display text-lg text-ink">{role.title}</p>
                            <p className="mt-1 text-xs leading-relaxed text-soft">
                              {role.note}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {/* Principles */}
                  {detail.principles && (
                    <section className="mt-14">
                      <h2 className="display-sm text-ink">
                        Architecture <em>principles</em>
                      </h2>
                      <ol className="mt-6 space-y-3">
                        {detail.principles.map((principle, i) => (
                          <li
                            key={principle}
                            className="flex gap-4 rounded-2xl border border-tan/60 bg-card p-4"
                          >
                            <span className="font-display text-lg leading-none text-rust">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <p className="text-sm leading-relaxed text-soft">
                              {principle}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}

                  {/* Future */}
                  {detail.future && (
                    <section className="mt-14">
                      <h2 className="display-sm text-ink">
                        Where it could <em>go next</em>
                      </h2>
                      <ul className="mt-6 space-y-2.5">
                        {detail.future.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed text-soft"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rust" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </>
              )}

              {/* Links */}
              {links.length > 0 && (
                <section className="mt-14">
                  <h2 className="display-sm text-ink">
                    See it <em>live</em>
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {links.map((link) => (
                      <a
                        key={`${link.label}-${link.href}`}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-pill"
                      >
                        {link.label}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {/* Next project */}
              <div className="mt-16 flex flex-col justify-between gap-6 rounded-[1.75rem] bg-peach p-7 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[0.625rem] uppercase tracking-[0.2em] text-rust">
                    Next project
                  </p>
                  <p className="mt-2 font-display text-2xl text-ink">{next.title}</p>
                  <p className="mt-1 text-sm text-soft">{next.subtitle}</p>
                </div>
                <Link
                  href={`/work/${next.id}`}
                  aria-label={`View ${next.title}`}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rust text-cream transition-transform hover:scale-105"
                >
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </ScrollProvider>
  );
}
