import { Resend } from "resend"

// Graceful email sender that no-ops if RESEND_API_KEY is not configured.
// This prevents API routes from crashing when the email integration is missing.

const RESEND_API_KEY = process.env.RESEND_API_KEY
const FROM_EMAIL = process.env.FROM_EMAIL || "no-reply@vectorize.in"

let resend: Resend | null = null

if (RESEND_API_KEY) {
  resend = new Resend(RESEND_API_KEY)
  // eslint-disable-next-line no-console
  console.log("[email] Resend configured.")
} else {
  // eslint-disable-next-line no-console
  console.warn("[email] RESEND_API_KEY is not set. Email sending will be skipped.")
}

export async function sendWelcomeEmail(to: string, apiKey: string): Promise<void> {
  if (!resend) {
    // No-op in the absence of a configured email provider
    return
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject: "Your Vectorize API key",
      text: [
        "Welcome to Vectorize!",
        "",
        "Your API key:",
        apiKey,
        "",
        "Keep it safe. You can start using the API right away:",
        "Docs: https://vectorize.in/docs",
      ].join("\n"),
    })
  } catch (err) {
    // Don't throw to avoid breaking the API flow if email fails.
    // eslint-disable-next-line no-console
    console.error("[email] Failed to send welcome email:", err)
  }
}
