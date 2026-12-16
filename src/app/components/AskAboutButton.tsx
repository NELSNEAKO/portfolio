"use client";

import { FiArrowRight } from "react-icons/fi";

export const PREFILL_EVENT = "contact:prefill";

// Jumps to the contact form with this service already picked.
export default function AskAboutButton({ serviceId, label }: { serviceId: string; label: string }) {
  return (
    <a
      href="#contact"
      onClick={() => window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: serviceId }))}
      className="group mt-6 inline-flex items-center gap-1.5 self-start py-1 text-sm font-semibold text-brand hover:text-brand-hover"
      aria-label={`Ask about ${label}`}
    >
      Ask about this
      <FiArrowRight className="transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  );
}
