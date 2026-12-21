import { Link, useLocation } from "react-router-dom";
import "./ThankYouPage.css";

function formatDate(value) {
  if (!value) return "";

  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatTime(value) {
  if (!value) return "";

  const [hours, minutes] = value.split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return value;

  const period = hours >= 12 ? "PM" : "AM";
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`;
}

function ThankYouPage() {
  const location = useLocation();
  const details = location.state || {};

  const preferredDate = formatDate(details.preferredDate);
  const preferredTime = formatTime(details.preferredTime);
  const hasSummary =
    details.appointmentId || preferredDate || preferredTime;

  return (
    <main className="thankyou-page">
      <div className="thankyou-card">
        <div className="thankyou-icon" aria-hidden="true">
          ✓
        </div>

        <span className="thankyou-label">DR JOG'S HEALTHCARE</span>

        <h1>
          Thank You{details.patientName ? `, ${details.patientName}` : ""}!
        </h1>

        <p className="thankyou-message">
          Your appointment request has been received. Our team will
          contact you to confirm your booking.
        </p>

        {hasSummary && (
          <div className="thankyou-summary">
            {details.appointmentId && (
              <div className="thankyou-summary-row">
                <span>Booking Reference</span>
                <strong>#{details.appointmentId}</strong>
              </div>
            )}

            {preferredDate && (
              <div className="thankyou-summary-row">
                <span>Preferred Date</span>
                <strong>{preferredDate}</strong>
              </div>
            )}

            {preferredTime && (
              <div className="thankyou-summary-row">
                <span>Preferred Time</span>
                <strong>{preferredTime}</strong>
              </div>
            )}
          </div>
        )}

        <p className="thankyou-note">
          Please keep your booking reference handy when you contact
          the clinic.
        </p>

        <div className="thankyou-actions">
          <Link to="/" className="thankyou-btn primary">
            Back to Home
          </Link>
          <Link to="/book-appointment" className="thankyou-btn secondary">
            Book Another Appointment
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ThankYouPage;