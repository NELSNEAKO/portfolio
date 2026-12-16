import { FiCheck } from "react-icons/fi";
import { services } from "../data";
import SectionLabel from "./SectionLabel";
import AskAboutButton from "./AskAboutButton";

export default function Services() {
  return (
    <section id="services" className="border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <SectionLabel index="01">Services</SectionLabel>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-tight">
          What I can <span className="marked">build for you</span>
        </h2>
        <p className="mt-4 max-w-2xl text-ink-soft">
          Every project ends with a live link you can open on your phone, and the code is yours.
        </p>

        <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.id} className="flex flex-col border-t border-line py-8">
              <span className="font-mono text-sm text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-ink-soft">{s.summary}</p>
              <ul className="mt-5 space-y-2">
                {s.youGet.map((g) => (
                  <li key={g} className="flex gap-2.5 text-[15px]">
                    <FiCheck className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                    {g}
                  </li>
                ))}
              </ul>
              <AskAboutButton serviceId={s.id} label={s.title} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
