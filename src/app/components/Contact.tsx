import { FiDownload, FiMail, FiPhone } from "react-icons/fi";
import { SiFacebook, SiGithub } from "react-icons/si";
import { profile } from "../data";
import ContactForm from "./ContactForm";

const rowClass = "flex items-center gap-3 py-3 text-paper/90 hover:text-paper";

export default function Contact() {
  return (
    <section id="contact" className="bg-night py-16 text-paper md:py-24">
      <div className="mx-auto grid max-w-page gap-12 px-5 sm:px-8 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper/60">
            <span className="text-mark">04</span> / Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-tight">
            Have a project in mind?
          </h2>
          <p className="mt-4 max-w-md text-paper/75">
            Tell me what you need and when you need it. I reply within a day with questions or a simple plan and price.
          </p>

          <ul className="mt-8 divide-y divide-night-soft border-y border-night-soft">
            <li>
              <a href={`mailto:${profile.email}`} className={rowClass}>
                <FiMail aria-hidden="true" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className={rowClass}>
                <FiPhone aria-hidden="true" /> {profile.phone}
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={rowClass}>
                <SiGithub aria-hidden="true" /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className={rowClass}>
                <SiFacebook aria-hidden="true" /> Facebook
              </a>
            </li>
          </ul>

          <a
            href={profile.resume}
            download="Neil Gualiza - Resume.docx"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-paper/40 px-5 py-3 font-semibold hover:bg-paper hover:text-night"
          >
            <FiDownload aria-hidden="true" /> Download my resume
          </a>
        </div>

        <ContactForm />
      </div>

      <footer className="mx-auto mt-16 max-w-page border-t border-night-soft px-5 pt-6 text-sm text-paper/55 sm:px-8">
        © {new Date().getFullYear()} {profile.name} · Built with Next.js and Tailwind CSS
      </footer>
    </section>
  );
}
