import nodemailer from "nodemailer";
import { logger } from "./lib/logger";

const GMAIL_USER = process.env.GMAIL_USER;
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;

const transporter = GMAIL_USER && GMAIL_APP_PASSWORD
  ? nodemailer.createTransport({
      service: "gmail",
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
    })
  : null;

export async function sendContactNotification(params: {
  fromName: string;
  fromEmail: string;
  message: string;
}) {
  if (!transporter || !GMAIL_USER) {
    logger.warn("Email notifications not configured — skipping");
    return;
  }
  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${GMAIL_USER}>`,
      to: GMAIL_USER,
      subject: `New message from ${params.fromName} — Portfolio`,
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:auto;background:#0f0014;color:#e2e8f0;border-radius:12px;overflow:hidden">
          <div style="background:linear-gradient(135deg,#a855f7,#ec4899);padding:24px 32px">
            <h2 style="margin:0;color:#fff;font-size:20px">New Contact Form Message</h2>
          </div>
          <div style="padding:32px">
            <p style="margin:0 0 8px"><strong style="color:#c084fc">From:</strong> ${params.fromName}</p>
            <p style="margin:0 0 8px"><strong style="color:#c084fc">Email:</strong> <a href="mailto:${params.fromEmail}" style="color:#38bdf8">${params.fromEmail}</a></p>
            <hr style="border:none;border-top:1px solid #2d1b4e;margin:20px 0"/>
            <p style="margin:0 0 8px"><strong style="color:#c084fc">Message:</strong></p>
            <p style="background:#1e0a3c;padding:16px;border-radius:8px;line-height:1.6;margin:0">${params.message.replace(/\n/g, "<br/>")}</p>
          </div>
          <div style="padding:16px 32px;background:#0a0010;text-align:center;font-size:12px;color:#6b7280">
            Sent from your portfolio contact form
          </div>
        </div>
      `,
    });
    logger.info({ to: GMAIL_USER }, "Contact notification email sent");
  } catch (err) {
    logger.error({ err }, "Failed to send contact notification email");
  }
}
