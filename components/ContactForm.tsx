"use client";

import { useState, type FormEvent } from "react";
import { submitContact, type ContactFormData } from "@/lib/contact";

type State = "idle" | "loading" | "success" | "error";

const PROJECT_TYPES = ["nature", "street", "sports", "other"] as const;

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setMessage(null);

    const form = e.currentTarget;
    const fd = new FormData(form);
    const data: ContactFormData = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      message: String(fd.get("message") || ""),
      projectType: String(fd.get("projectType") || "") || undefined,
      company: String(fd.get("company") || "") || undefined,
    };

    const result = await submitContact(data);
    if (result.ok) {
      setState("success");
      setMessage(result.message ?? null);
      form.reset();
    } else {
      setState("error");
      setMessage(result.message ?? "Something went wrong.");
    }
  }

  if (state === "success") {
    return (
      <p
        role="status"
        className="font-serif text-2xl text-charcoal py-12 text-center reveal-on-scroll"
      >
        {message ?? "Thanks — I'll reply within 48 hours."}
      </p>
    );
  }

  const disabled = state === "loading";

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">
      {/* Honeypot — visually hidden, must stay empty. */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="company">Leave this blank</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="name" className="block text-sm text-charcoal mb-1">
          Name <span className="text-accent">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          disabled={disabled}
          className="w-full px-3 py-2 bg-bone border border-charcoal/15 rounded-sm focus:outline-none focus:border-charcoal transition-colors duration-[var(--dur-base)] ease-[var(--ease-out-soft)]"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm text-charcoal mb-1">
          Email <span className="text-accent">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          disabled={disabled}
          className="w-full px-3 py-2 bg-bone border border-charcoal/15 rounded-sm focus:outline-none focus:border-charcoal transition-colors duration-[var(--dur-base)] ease-[var(--ease-out-soft)]"
        />
      </div>

      <div>
        <label
          htmlFor="projectType"
          className="block text-sm text-charcoal mb-1"
        >
          Project type
        </label>
        <select
          id="projectType"
          name="projectType"
          disabled={disabled}
          defaultValue=""
          className="w-full px-3 py-2 bg-bone border border-charcoal/15 rounded-sm focus:outline-none focus:border-charcoal transition-colors duration-[var(--dur-base)] ease-[var(--ease-out-soft)]"
        >
          <option value="">Pick one if relevant</option>
          {PROJECT_TYPES.map((p) => (
            <option key={p} value={p}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm text-charcoal mb-1">
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={6}
          disabled={disabled}
          className="w-full px-3 py-2 bg-bone border border-charcoal/15 rounded-sm focus:outline-none focus:border-charcoal transition-colors duration-[var(--dur-base)] ease-[var(--ease-out-soft)] resize-y"
        />
      </div>

      {state === "error" && message && (
        <p role="alert" className="text-sm text-accent">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={disabled}
        className="px-6 py-3 bg-charcoal text-bone text-sm uppercase tracking-wider rounded-sm transition-transform duration-[var(--dur-base)] ease-[var(--ease-out-soft)] hover:scale-[1.01] disabled:opacity-60"
      >
        {disabled ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
