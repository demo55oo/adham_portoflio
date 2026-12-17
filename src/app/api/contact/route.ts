import { Resend } from "resend";
import { NextResponse } from "next/server";

const TO = process.env.CONTACT_TO_EMAIL || "adhammansour886@gmail.com";
const FROM =
  process.env.CONTACT_FROM_EMAIL || "Portfolio <hello@adhammansour.com>";

function mailtoHref(name: string, email: string, message: string) {
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
  return `mailto:${TO}?subject=${subject}&body=${body}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim().slice(0, 120);
    const email = String(body.email || "").trim().slice(0, 200);
    const message = String(body.message || "").trim().slice(0, 5000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: FROM,
        to: [TO],
        replyTo: email,
        subject: `Portfolio contact from ${name}`,
        text: `From: ${name} <${email}>\n\n${message}`,
        html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
      });
      if (error) {
        return NextResponse.json(
          { error: error.message, mailto: mailtoHref(name, email, message) },
          { status: 500 }
        );
      }
      return NextResponse.json({ ok: true });
    }

    // No Resend key: open the visitor's mail client with the message filled in.
    // shortcut: set RESEND_API_KEY on Vercel when you want server-side delivery
    return NextResponse.json({
      ok: true,
      mailto: mailtoHref(name, email, message),
    });
  } catch {
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
