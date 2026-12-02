import { siteConfig } from "@/config/site";

export type FormResult = { ok: true; demo: boolean } | { ok: false; error: string };

/**
 * Submits form data to the optional Formspree endpoint in /config/site.ts.
 * When no endpoint is configured, resolves successfully in demo mode.
 */
export async function submitForm(
  formName: string,
  data: Record<string, unknown>,
): Promise<FormResult> {
  const endpoint = siteConfig.formspreeEndpoint;
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 600));
    return { ok: true, demo: true };
  }
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ _form: formName, ...data }),
    });
    if (!res.ok) return { ok: false, error: "Something went wrong. Please try again." };
    return { ok: true, demo: false };
  } catch {
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}
