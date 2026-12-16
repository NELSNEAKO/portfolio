"use client";

import { useEffect, useState } from "react";
import { FiAlertTriangle, FiCheckCircle, FiSend } from "react-icons/fi";
import { profile, services } from "../data";
import { PREFILL_EVENT } from "./AskAboutButton";

type FormData = { name: string; email: string; need: string; message: string };
const empty: FormData = { name: "", email: "", need: "", message: "" };

const OTHER = "Something else";

const inputClass =
  "w-full rounded-md border border-line bg-surface px-3 py-2.5 text-ink placeholder:text-ink-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25";
const labelClass = "mb-1.5 block text-sm font-medium text-ink";

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  // "Ask about this" on a service picks it here.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const service = services.find((s) => s.id === (e as CustomEvent<string>).detail);
      if (service) {
        setForm((f) => ({ ...f, need: service.title }));
        setStatus("idle");
      }
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (status === "error") setStatus("idle");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("error");
      setError(`The form isn't connected yet. Please email me at ${profile.email}.`);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: `Portfolio: ${form.need || "New message"}`,
          message: form.message.trim(),
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setStatus("sent");
      setForm(empty);
    } catch {
      setStatus("error");
      setError(`Your message didn't send. Check your connection and try again, or email me at ${profile.email}.`);
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start justify-center rounded-lg bg-surface p-8 text-ink">
        <FiCheckCircle className="text-success" size={32} aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl font-bold">Message sent</h3>
        <p className="mt-2 text-ink-soft">Thanks! I&apos;ll reply to your email within a day.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-semibold text-brand hover:text-brand-hover">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5 rounded-lg bg-surface p-6 text-ink sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Your name</label>
          <input id="name" name="name" autoComplete="name" required value={form.name} onChange={update} className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update} className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="need" className={labelClass}>What do you need?</label>
        <select id="need" name="need" required value={form.need} onChange={update} className={inputClass}>
          <option value="" disabled>Pick one</option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>{s.title}</option>
          ))}
          <option value={OTHER}>{OTHER}</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Tell me about it</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={update}
          placeholder="What should it do, who will use it, and when do you need it?"
          className={`${inputClass} resize-y`}
        />
      </div>

      <div aria-live="polite">
        {status === "error" && (
          <p className="flex gap-2 rounded-md bg-danger/10 p-3 text-sm text-danger">
            <FiAlertTriangle className="mt-0.5 shrink-0" aria-hidden="true" /> {error}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand px-5 py-3 font-semibold text-surface transition-colors hover:bg-brand-hover disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-surface/40 border-t-surface" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <FiSend aria-hidden="true" /> Send message
          </>
        )}
      </button>
    </form>
  );
}
