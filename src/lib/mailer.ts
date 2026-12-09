import nodemailer from "nodemailer";

import type { EnquiryValues } from "@/lib/enquiry";

export class MailConfigError extends Error {}

function getConfig() {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL) {
    throw new MailConfigError(
      "SMTP is not configured. Copy .env.example to .env.local and fill it in.",
    );
  }

  return {
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    user: SMTP_USER,
    pass: SMTP_PASS,
    to: CONTACT_TO_EMAIL,
    from: CONTACT_FROM_EMAIL || SMTP_USER,
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildRows(values: EnquiryValues) {
  return [
    ["Name", values.name],
    ["Company", values.company],
    ["Email", values.email],
    ["Phone / WhatsApp", values.phone],
    ["Project / requirement", values.project],
  ].filter(([, value]) => value);
}

function buildText(values: EnquiryValues) {
  const details = buildRows(values).map(([label, value]) => `${label}: ${value}`);
  return [...details, "", "Message:", values.message].join("\n");
}

function buildHtml(values: EnquiryValues) {
  const rows = buildRows(values)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#525960">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(value)}</strong></td></tr>`,
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#040a11">
      <h2 style="margin:0 0 12px">New website enquiry</h2>
      <table style="border-collapse:collapse">${rows}</table>
      <p style="margin:20px 0 4px;color:#525960">Message</p>
      <p style="margin:0;white-space:pre-wrap">${escapeHtml(values.message)}</p>
    </div>`;
}

export async function sendEnquiryEmail(values: EnquiryValues) {
  const config = getConfig();

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: { user: config.user, pass: config.pass },
  });

  await transporter.sendMail({
    from: `"DND Website" <${config.from}>`,
    to: config.to,
    replyTo: `"${values.name.replace(/"/g, "")}" <${values.email}>`,
    subject: `Website enquiry: ${values.project || values.name}`,
    text: buildText(values),
    html: buildHtml(values),
  });
}
