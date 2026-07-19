import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about a shoot, a print enquiry, or just to say hello.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-16">
      <h1 className="font-serif text-4xl sm:text-5xl mb-4 reveal-on-scroll">
        Get in touch
      </h1>
      <p className="text-muted mb-10 reveal-on-scroll">
        For commissions, the occasional match, or just to say hello. I reply
        within 48 hours.
      </p>
      <ContactForm />
    </div>
  );
}
