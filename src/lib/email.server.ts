type OwnerEmailInput = {
  subject: string;
  text: string;
  replyTo?: string;
  idempotencyKey?: string;
};

/**
 * Sends an internal notification through Resend's HTTP API.
 * Configure RESEND_API_KEY, EMAIL_FROM and OWNER_EMAIL in the environment.
 * If they are missing the message is only stored in the database, never lost.
 */
export async function sendOwnerEmail(input: OwnerEmailInput): Promise<{ sent: boolean }> {
  const apiKey = process.env["RESEND_API_KEY"];
  const from = process.env["EMAIL_FROM"];
  const to = process.env["OWNER_EMAIL"] ?? process.env["RECEPTION_EMAIL"];
  if (!apiKey || !from || !to) {
    console.error("Email not configured: set RESEND_API_KEY, EMAIL_FROM and OWNER_EMAIL");
    return { sent: false };
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        ...(input.idempotencyKey ? { "Idempotency-Key": input.idempotencyKey } : {}),
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: input.subject,
        text: input.text,
        ...(input.replyTo ? { reply_to: input.replyTo } : {}),
      }),
    });
    if (!response.ok) {
      console.error("Email provider error", response.status, await response.text());
      return { sent: false };
    }
    return { sent: true };
  } catch (error) {
    console.error("Email provider request failed", error);
    return { sent: false };
  }
}
