import nodemailer from "nodemailer";

const allowedReasons = new Set([
  "Project inquiry",
  "Collaboration",
  "Question",
  "Other",
]);

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const { name, email, reason, message } = request.body || {};
  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanMessage = typeof message === "string" ? message.trim() : "";

  if (
    cleanName.length === 0 ||
    cleanName.length > 100 ||
    cleanEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
    !allowedReasons.has(reason) ||
    cleanMessage.length === 0 ||
    cleanMessage.length > 5000
  ) {
    return response.status(400).json({ error: "Please check your details and try again." });
  }

  const smtpUser = (process.env.SMTP_USER || "").trim();
  const smtpPass = (process.env.SMTP_APP_PASSWORD || "").replace(/\s+/g, "");
  const recipient =
    (process.env.CONTACT_TO_EMAIL || "").trim() || smtpUser || "zmyujatawng@gmail.com";

  if (!smtpUser || !smtpPass) {
    console.error("Contact form is unavailable: SMTP_USER/SMTP_APP_PASSWORD is not configured.");
    return response.status(503).json({
      error: "Message sending is not configured yet. Please email me directly.",
    });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const subject = `Portfolio contact: ${reason}`;
  const text = `Name: ${cleanName}\nEmail: ${cleanEmail}\nReason: ${reason}\n\n${cleanMessage}`;
  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111">
      <h2 style="margin:0 0 12px">New portfolio message</h2>
      <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
      <p><strong>Reason:</strong> ${escapeHtml(reason)}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space:pre-wrap">${escapeHtml(cleanMessage)}</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      to: recipient,
      replyTo: cleanEmail,
      subject,
      text,
      html,
    });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return response.status(502).json({
      error: "Your message could not be sent. Please try again or email me directly.",
    });
  }

  return response.status(200).json({ message: "Message sent." });
}
