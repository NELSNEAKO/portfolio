import { education, experience, skills } from "../data";
import SectionLabel from "./SectionLabel";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionLabel index="03">Experience</SectionLabel>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-tight">
          Where I&apos;ve <span className="marked">worked and learned</span>
        </h2>

        <div className="mt-12 grid gap-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <ol className="space-y-10">
              {experience.map((job) => (
                <li key={job.company}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-2xl font-bold">{job.role}</h3>
                    <p className="font-mono text-sm text-ink-muted">{job.period}</p>
                  </div>
                  <p className="mt-1">
                    <span className="font-semibold text-brand">{job.company}</span>
                    {job.companyNote && <span className="text-ink-muted"> · {job.companyNote}</span>}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-ink-soft">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <h3 className="mt-12 font-display text-xl font-bold">Education</h3>
            <ul className="mt-4 space-y-5">
              {education.map((e) => (
                <li key={e.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="font-semibold">{e.title}</p>
                    <p className="font-mono text-sm text-ink-muted">{e.period}</p>
                  </div>
                  <p className="text-ink-soft">{e.place}</p>
                  <p className="mt-1 text-sm text-ink-muted">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold">Tools I use</h3>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr]">
                  <dt className="font-mono text-xs uppercase tracking-wide text-ink-muted sm:pt-0.5">{s.group}</dt>
                  <dd className="text-[15px]">{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
