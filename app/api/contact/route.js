import { NextResponse } from "next/server";
import { Resend } from "resend";

const CONTACT_EMAIL = "craftlinehaven@gmail.com";

export async function POST(request) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { success: false, error: "Email sending isn't configured yet (missing RESEND_API_KEY). See README." },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request." }, { status: 400 });
  }

  const { name, email, topic, message } = body || {};

  if (!name || !email || !message) {
    return NextResponse.json({ success: false, error: "Name, email, and message are required." }, { status: 400 });
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      // Resend's shared test sender — works with no domain setup. Swap for
      // your own verified domain's address (e.g. contact@yourdomain.com)
      // once you add one, for better deliverability.
      from: "Craftline Contact Form <onboarding@resend.dev>",
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: `Craftline contact form: ${topic || "General inquiry"}`,
      text: `From: ${name} <${email}>\nTopic: ${topic || "Not specified"}\n\n${message}`,
    });

    if (error) {
      return NextResponse.json({ success: false, error: error.message || "Failed to send." }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message || "Failed to send." }, { status: 500 });
  }
}
