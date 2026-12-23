import Image from "next/image";
import { FiArrowDown, FiMapPin } from "react-icons/fi";
import { profile } from "../data";

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-page items-center gap-10 px-5 pb-16 pt-12 sm:px-8 md:grid-cols-[1.4fr_1fr] md:pb-24 md:pt-20">
      <div>
        <p className="inline-flex items-center gap-2 rounded-sm border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink-muted">
          <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
          Available for new projects
        </p>
        <h1 className="mt-5">
          <span className="block font-mono text-sm font-medium uppercase tracking-[0.14em] text-brand">
            Neil Gualiza · Full-stack and SEO developer
          </span>
          <span className="mt-3 block font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            I build web apps that <span className="marked">people actually use</span>.
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
          I&apos;m Neil, a full-stack and SEO developer from Cebu. I make mobile-first web apps, admin dashboards and AI
          receptionists for small businesses and schools, from the first sketch to a live link.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 font-semibold text-surface transition-colors hover:bg-brand-hover">
            See my work <FiArrowDown aria-hidden="true" />
          </a>
          <a href="#contact" className="rounded-md border border-ink/80 px-5 py-3 font-semibold transition-colors hover:bg-ink hover:text-paper">
            Hire me
          </a>
        </div>
        <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-ink-muted">
          <FiMapPin aria-hidden="true" /> {profile.location} · works remotely
        </p>
      </div>

      <figure className="relative mx-auto w-56 sm:w-72 md:w-full md:max-w-sm">
        <div className="overflow-hidden rounded-lg border border-line bg-surface p-2 shadow-overlay">
          <Image src="/neil-gualiza.jpg" alt="Neil Gualiza, full-stack and SEO developer from Cebu" width={900} height={900} priority className="aspect-square w-full rounded-md object-cover" />
        </div>
        <figcaption className="absolute -bottom-4 left-4 rounded-md border border-line bg-surface px-3 py-2 text-sm shadow-overlay">
          <span className="block font-semibold">3 live apps</span>
          <span className="text-ink-muted">shipped in 2026</span>
        </figcaption>
      </figure>
    </section>
  );
}
