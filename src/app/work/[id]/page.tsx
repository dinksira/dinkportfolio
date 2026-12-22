import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { ScrollProvider } from '@/components/kairo/ScrollProvider';
import { identity, projects } from '@/data/profile';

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

  const index = projects.findIndex((p) => p.id === project.id);
  const next = projects[(index + 1) % projects.length];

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

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-tan/60 bg-card px-5 py-4 text-sm">
              <p>
                <span className="text-[0.625rem] uppercase tracking-[0.18em] text-taupe">
                  Role
                </span>
                <span className="ml-2 text-ink">{project.category}</span>
              </p>
              <p>
                <span className="text-[0.625rem] uppercase tracking-[0.18em] text-taupe">
                  Stack
                </span>
                <span className="ml-2 text-ink">{project.tags.join(' · ')}</span>
              </p>
            </div>

            <div className="mx-auto mt-16 max-w-[760px]">
              <h2 className="display-sm text-ink">
                The <em>project</em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-soft">
                {project.description}
              </p>

              <h2 className="display-sm mt-12 text-ink">
                Stack &amp; <em>tools</em>
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>

              {project.links && project.links.length > 0 && (
                <>
                  <h2 className="display-sm mt-12 text-ink">
                    See it <em>live</em>
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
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
                </>
              )}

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
