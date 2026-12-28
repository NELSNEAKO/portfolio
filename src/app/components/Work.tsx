import Image from "next/image";
import { FiArrowUpRight, FiInfo } from "react-icons/fi";
import { caseStudies, internshipWork, schoolProjects, type CaseStudy, type Project } from "../data";
import SectionLabel from "./SectionLabel";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Built with">
      {items.map((t) => (
        <li key={t} className="rounded-sm bg-brand-soft px-2 py-0.5 font-mono text-xs text-brand-hover">
          {t}
        </li>
      ))}
    </ul>
  );
}

function CaseStudyBlock({ study, index, flip }: { study: CaseStudy; index: number; flip: boolean }) {
  return (
    <article id={study.id} className={`grid items-center gap-10 border-t border-line py-12 md:gap-16 md:py-16 ${study.image ? "md:grid-cols-[1.25fr_1fr]" : ""}`}>
      <div className={`${flip && study.image ? "md:order-2" : ""} ${study.image ? "" : "max-w-3xl"}`}>
        <p className="font-mono text-sm text-ink-muted">Case study {String(index + 1).padStart(2, "0")}</p>
        <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">{study.name}</h3>
        <p className="mt-2 text-lg text-ink-soft">{study.tagline}</p>

        <h4 className="mt-8 text-sm font-semibold uppercase tracking-wide text-ink-muted">The problem</h4>
        <p className="mt-2 text-ink-soft">{study.problem}</p>

        <h4 className="mt-6 text-sm font-semibold uppercase tracking-wide text-ink-muted">What I built</h4>
        <ul className="mt-2 space-y-2">
          {study.built.map((b) => (
            <li key={b} className="flex gap-3 text-ink-soft">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <Tags items={study.stack} />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {study.live && (
            <a
              href={study.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-brand px-5 py-3 font-semibold text-surface transition-colors hover:bg-brand-hover"
            >
              Open the live app <FiArrowUpRight aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {study.code && (
            <a href={study.code} target="_blank" rel="noopener noreferrer" className="rounded-md border border-line px-5 py-3 font-semibold hover:border-ink">
              View the code
            </a>
          )}
        </div>
        {study.note && (
          <p className="mt-3 flex gap-2 text-sm text-ink-muted">
            <FiInfo className="mt-0.5 shrink-0" aria-hidden="true" /> {study.note}
          </p>
        )}
      </div>

      {study.image && (
        <div className={`flex justify-center ${flip ? "md:order-1" : ""}`}>
          <div className="w-60 rounded-[2rem] border border-line bg-ink p-2 shadow-overlay sm:w-64">
            <Image
              src={study.image.src}
              alt={study.image.alt}
              width={study.image.width}
              height={study.image.height}
              className="h-auto w-full rounded-[1.5rem]"
              sizes="256px"
            />
          </div>
        </div>
      )}

      {study.video && (
        <div className="min-w-0 md:order-3 md:col-span-full">
          <h4 className="font-display text-xl font-bold tracking-tight">
            {study.video.title} <span className="font-sans text-sm font-normal tracking-normal text-ink-muted">({study.video.length})</span>
          </h4>
          {/* preload="none": the video only downloads when someone presses play */}
          <video
            controls
            playsInline
            preload="none"
            poster={study.video.poster}
            aria-label={study.video.title}
            className="mt-4 aspect-video w-full rounded-[14px] border border-line bg-ink shadow-overlay"
          >
            <source src={study.video.src} type="video/mp4" />
            <track kind="captions" src={study.video.captions} srcLang="en" label="English" />
          </video>
        </div>
      )}
    </article>
  );
}

function ProjectList({ title, intro, projects }: { title: string; intro: string; projects: Project[] }) {
  return (
    <div>
      <h3 className="font-display text-xl font-bold tracking-tight">{title}</h3>
      <p className="mt-1 text-sm text-ink-muted">{intro}</p>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {projects.map((p) => (
          <li key={p.name} className="py-5">
            <p className="font-semibold">{p.name}</p>
            <p className="mt-1 text-[15px] text-ink-soft">{p.summary}</p>
            <p className="mt-2 font-mono text-xs text-ink-muted">{p.stack.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="border-t border-line bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionLabel index="02">Work</SectionLabel>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-tight">
          Recent projects you can <span className="marked">try right now</span>
        </h2>
        <p className="mt-4 max-w-2xl text-ink-soft">All three are live. Open them on your phone.</p>

        <div className="mt-10">
          {caseStudies.map((s, i) => (
            <CaseStudyBlock key={s.id} study={s} index={i} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-4 grid gap-12 border-t border-line pt-12 md:grid-cols-2">
          <ProjectList
            title="Internship work"
            intro="Client systems at zaneCoder. Private, so no public links."
            projects={internshipWork}
          />
          <ProjectList title="Earlier school projects" intro="Built in college. No longer online." projects={schoolProjects} />
        </div>
      </div>
    </section>
  );
}
