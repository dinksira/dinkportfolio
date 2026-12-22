'use client';

import Image from 'next/image';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useScrollApi } from '@/components/kairo/ScrollProvider';
import { identity } from '@/data/profile';

export default function Hero() {
  const { scrollTo } = useScrollApi();

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="shell grid items-center gap-14 pb-20 pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-20">
        {/* Intro */}
        <div className="lg:col-span-7">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.6875rem] uppercase tracking-[0.22em] text-taupe">
            <span className="font-amharic text-sm normal-case tracking-normal text-rust">
              {identity.greetingAmharic}
            </span>
            <span className="h-1 w-1 rounded-full bg-tan" aria-hidden="true" />
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {identity.location}
            </span>
          </p>

          <h1 className="display-hero mt-6 text-ink">
            {identity.name}
            <span className="text-rust">.</span>
          </h1>

          <p className="mt-4 font-display text-2xl italic text-rust sm:text-3xl">
            {identity.role}
          </p>

          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-soft sm:text-lg">
            {identity.bio}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('#work', -80)}
              className="btn-pill"
            >
              See my work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#contact', -80)}
              className="btn-pill btn-pill--ghost"
            >
              Say hello
            </button>
          </div>
        </div>

        {/* Portrait */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[350px]">
            <div className="rounded-[2rem] bg-peach p-4 pb-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-b-[1.5rem] rounded-t-[12rem] bg-tan/30">
                <Image
                  src={identity.portrait}
                  alt={identity.portraitAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 30vw, 350px"
                  className="object-contain object-bottom"
                />
              </div>
            </div>

            <div className="absolute -bottom-2 right-0 flex flex-col items-end">
              <span className="script -rotate-3 text-2xl text-rust">
                {identity.availability}
              </span>
              <svg
                width="54"
                height="34"
                viewBox="0 0 54 34"
                fill="none"
                className="-mr-4 -mt-1 text-rust"
                aria-hidden="true"
              >
                <path
                  d="M50 30C40 28 22 24 10 8"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  d="M8 8L9.5 16.5M8 8L17 10.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
