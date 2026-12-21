import nodemailer from "nodemailer";

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendAppointmentEmail(appointment) {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    DOCTOR_EMAIL,
    EMAIL_FROM,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !DOCTOR_EMAIL) {
    return { sent: false, reason: "Email is not configured." };
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 465,
    secure: (SMTP_SECURE ?? "true") === "true",
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  const {
    appointmentId,
    patientName,
    attendantName,
    phone,
    address,
    preferredDate,
    preferredTime,
  } = appointment;

  const subjectName = String(patientName).replace(/[\r\n]+/g, " ");

  const lines = [
    `New appointment request #${appointmentId}`,
    "",
    `Patient: ${patientName}`,
    `Accompanying person: ${attendantName || "-"}`,
    `Phone: ${phone}`,
    `Address: ${address}`,
    `Preferred date: ${preferredDate}`,
    `Preferred time: ${preferredTime}`,
    "Status: pending",
  ];

  const info = await transporter.sendMail({
    from: EMAIL_FROM || SMTP_USER,
    to: DOCTOR_EMAIL,
    subject: `New appointment request #${appointmentId} - ${subjectName}`,
    text: lines.join("\n"),
    html: `
      <h2>New appointment request #${escapeHtml(appointmentId)}</h2>
      <table cellpadding="8" cellspacing="0" border="1"
             style="border-collapse: collapse; font-family: Arial, sans-serif;">
        <tr><td><strong>Patient</strong></td><td>${escapeHtml(patientName)}</td></tr>
        <tr><td><strong>Accompanying person</strong></td><td>${escapeHtml(attendantName || "-")}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${escapeHtml(phone)}</td></tr>
        <tr><td><strong>Address</strong></td><td>${escapeHtml(address)}</td></tr>
        <tr><td><strong>Preferred date</strong></td><td>${escapeHtml(preferredDate)}</td></tr>
        <tr><td><strong>Preferred time</strong></td><td>${escapeHtml(preferredTime)}</td></tr>
        <tr><td><strong>Status</strong></td><td>pending</td></tr>
      </table>
      <p style="font-family: Arial, sans-serif; color: #555;">
        This request was saved to the clinic database.
      </p>
    `,
  });

  return { sent: true, messageId: info.messageId };
}