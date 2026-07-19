export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  projectType?: string;
  /** Honeypot — must stay empty. Bots fill it; humans never see it. */
  company?: string;
}

export interface ContactResult {
  ok: boolean;
  message?: string;
}

const FORMSPREE_ENDPOINT = () => {
  const id = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  if (!id) return null;
  return `https://formspree.io/f/${id}`;
};

/**
 * Posts the contact form to Formspree. No server component in the app,
 * so Vercel serves 0 serverless invocations per submit.
 *
 * Swapping later to a Vercel `POST /api/contact` route using Resend is a
 * one-file change: replace the fetch URL below, keep the signature.
 */
export async function submitContact(
  data: ContactFormData
): Promise<ContactResult> {
  // Honeypot: silently succeed without sending, same UX as a real submit
  // (bots deserve a fake success).
  if (data.company) {
    return { ok: true, message: "Thanks — I'll reply within 48 hours." };
  }

  const endpoint = FORMSPREE_ENDPOINT();
  if (!endpoint) {
    return {
      ok: false,
      message:
        "Contact form is not configured. Set NEXT_PUBLIC_FORMSPREE_ID in .env.local.",
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      return { ok: false, message: "Submission failed. Try again." };
    }
    return { ok: true, message: "Thanks — I'll reply within 48 hours." };
  } catch {
    return { ok: false, message: "Network error. Try again." };
  }
}
