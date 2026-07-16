import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const smtpUser = process.env.SMTP_USER?.trim() || process.env.SMTP_USERNAME?.trim();
const fromEmail = process.env.EMAIL_FROM?.trim() || smtpUser || "no-reply@stepnova.in";
const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "office.fineoutput@gmail.com";

function createTransporter() {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER?.trim() || process.env.SMTP_USERNAME?.trim();
  const smtpPass = process.env.SMTP_PASSWORD?.trim() || process.env.SMTP_PASS?.trim();

  if (!smtpHost || !smtpUser || !smtpPass) {
    return null;
  }

  return nodemailer.createTransport({
    host: smtpHost,
    port: Number.isFinite(smtpPort) ? smtpPort : 587,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass },
  });
}

export async function POST(request: Request) {
  const transporter = createTransporter();

  if (!transporter) {
    return NextResponse.json(
      { error: "Mail server is not configured. Please set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASSWORD." },
      { status: 500 },
    );
  }

  const body = await request.json();
  const { name, email, phone, interest, message } = body ?? {};

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }

  const mailOptions = {
    from: `Stepnova Website <${fromEmail}>`,
    to: toEmail,
    subject: `New enquiry from ${name} — ${interest}`,
    replyTo: email,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nInterest: ${interest}\n\nMessage:\n${message}`,
    html: `<div style="font-family: sans-serif; line-height: 1.5; color: #111">
      <h2>New Stepnova enquiry</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || "N/A"}</p>
      <p><strong>Interest:</strong> ${interest}</p>
      <hr />
      <p>${message.replace(/\n/g, "<br />")}</p>
    </div>`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true, messageId: info.messageId });
  } catch (error) {
    console.error("Mail send error:", error);
    return NextResponse.json(
      { error: "Unable to send enquiry. Please try again later." },
      { status: 500 },
    );
  }
}
