// 1. Imports — tools this file needs
import { sendAppointmentEmail } from "./email.js";
import express from "express";
import { pool } from "./db.js";
import { validateAppointment } from "./validation.js";

// 2. Create the Express app and decide which port it listens on
const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

// 3. Health check — is the API and database connection alive?
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, database: "connected" });
  } catch (error) {
    console.error("Health check failed:", error.message);
    res.status(503).json({ ok: false, database: "unavailable" });
  }
});

// 4. The main booking route
app.post("/api/appointments", async (req, res) => {
  // 4a. Check the incoming data
  const { values, errors } = validateAppointment(req.body);

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      message: Object.values(errors).join(" "),
      errors,
    });
  }

  // 4b. Save the appointment to PostgreSQL
  try {
    const result = await pool.query(
      `INSERT INTO appointments
         (patient_name, attendant_name, phone, address, preferred_date, preferred_time)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [
        values.patientName,
        values.attendantName,
        values.phone,
        values.address,
        values.preferredDate,
        values.preferredTime,
      ]
    );

    const appointmentId = String(result.rows[0].id);
    const appointment = { appointmentId, ...values };

    // 4c. Email the doctor. Its own try/catch means an email
    //     failure must NOT fail the saved booking.
    try {
      const emailResult = await sendAppointmentEmail(appointment);
      if (!emailResult.sent) {
        console.warn("Appointment email skipped:", emailResult.reason);
      }
    } catch (error) {
      console.error("Appointment email failed:", error.message);
    }

    // 4d. Tell the browser the booking succeeded
    return res.status(201).json({
      message: "Your appointment request has been received. Our team will contact you to confirm.",
      appointmentId,
    });
  } catch (error) {
    // Database error: INSERT failed
    console.error("Failed to save appointment:", error.message);
    return res.status(500).json({
      message: "We could not save your appointment right now. Please try again later.",
    });
  }
}); // <-- this closes app.post("/api/appointments", ...)

// 5. Unknown /api/... routes → JSON 404
app.use("/api", (req, res) => {
  res.status(404).json({ message: "API route not found." });
});

// 6. Error handler for JSON parsing and anything unexpected
app.use((error, req, res, next) => {
  if (error?.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body." });
  }

  if (error?.type === "entity.too.large") {
    return res.status(413).json({ message: "Request body is too large." });
  }

  console.error("Unhandled server error:", error.message);

  if (res.headersSent) {
    return next(error);
  }

  return res.status(500).json({ message: "Internal server error." });
});

// 7. Start listening for requests
const server = app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});

// 8. Close the server and database cleanly on Ctrl+C
async function shutdown() {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);