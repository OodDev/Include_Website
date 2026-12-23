import type { ContactResult } from "@/lib/contact/submit";

/**
 * Static-export stand-in for the contact Server Action (aliased in
 * next.config.ts). GitHub Pages has no server: the contact page renders the
 * notOperational notice, so this is never reached — it fails closed if it is.
 */
export async function sendContactMessage(_prev: ContactResult | null, _formData: FormData): Promise<ContactResult> {
  return { ok: false, error: "delivery" };
}
