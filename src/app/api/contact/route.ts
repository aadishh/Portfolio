interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactInput(body: ContactPayload): {
  data?: { name: string; email: string; message: string };
  fieldErrors?: FieldErrors;
} {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const fieldErrors: FieldErrors = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name.";
  } else if (name.length > 120) {
    fieldErrors.name = "Name must be 120 characters or fewer.";
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    fieldErrors.email = "Enter a valid email address.";
  }

  if (message.length < 10) {
    fieldErrors.message = "Message should be at least 10 characters.";
  } else if (message.length > 4000) {
    fieldErrors.message = "Message must be 4000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  return { data: { name, email, message } };
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return Response.json({ error: "Request body must be a JSON object." }, { status: 400 });
  }

  const { data, fieldErrors } = validateContactInput(rawBody as ContactPayload);
  if (fieldErrors || !data) {
    return Response.json(
      { error: "Please check the form fields and try again.", fieldErrors },
      { status: 400 }
    );
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!botToken || !chatId) {
    return Response.json(
      { error: "Telegram bot is not configured on the server." },
      { status: 500 }
    );
  }

  const telegramPayload = {
    chat_id: chatId,
    parse_mode: "HTML",
    text: [
      "<b>New Portfolio Message</b>",
      `<b>Name:</b> ${escapeHtml(data.name)}`,
      `<b>Email:</b> ${escapeHtml(data.email)}`,
      "",
      "<b>Message:</b>",
      escapeHtml(data.message),
    ].join("\n"),
  };

  try {
    const upstream = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(telegramPayload),
      signal: AbortSignal.timeout(10000),
    });

    if (!upstream.ok) {
      return Response.json(
        { error: "Failed to deliver message to Telegram. Please try again later." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true, message: "Message delivered to Adish Thank You." });
  } catch {
    return Response.json(
      { error: "Could not reach Telegram right now. Please try again later." },
      { status: 502 }
    );
  }
}
