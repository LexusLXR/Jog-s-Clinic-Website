import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BookingPage.css";

function todayInClinicTimezone() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type) => parts.find((part) => part.type === type).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function BookingPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      patientName: formData.get("patientName"),
      attendantName: formData.get("attendantName"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      preferredDate: formData.get("date"),
      preferredTime: formData.get("time"),
    };

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setFeedback({
          type: "error",
          message:
            data.message ||
            "We could not submit your appointment request. Please try again.",
        });
        return;
      }

      navigate("/thank-you", {
        state: {
          appointmentId: data.appointmentId,
          patientName: payload.patientName,
          preferredDate: payload.preferredDate,
          preferredTime: payload.preferredTime,
        },
      });
      
    } catch (error) {
      console.error("Appointment submission failed:", error);
      setFeedback({
        type: "error",
        message:
          "Could not reach the server. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-container">

        <div className="booking-heading">
          <span>DR JOG'S HEALTHCARE</span>
          <h1>Book Your Appointment</h1>
          <p>
            Please fill in your details below to request
            an appointment with our healthcare team.
          </p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>

          <h2>Patient Information</h2>

          <div className="form-group">
            <label htmlFor="patientName">Patient's Full Name *</label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              placeholder="Enter patient's full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="attendantName">
              Accompanying Person's Name
            </label>
            <input
              type="text"
              id="attendantName"
              name="attendantName"
              placeholder="Enter accompanying person's name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter your mobile number"
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Complete Address *</label>
            <textarea
              id="address"
              name="address"
              placeholder="Enter your complete address"
              rows="4"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Preferred Date *</label>
              <input
                type="date"
                id="date"
                name="date"
                min={todayInClinicTimezone()}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="time">Preferred Time *</label>
              <input
                type="time"
                id="time"
                name="time"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="booking-submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Submitting..."
              : "Submit Appointment Request"}
          </button>

          {feedback && (
            <p
              className={`booking-feedback ${feedback.type}`}
              role="status"
              aria-live="polite"
            >
              {feedback.message}
            </p>
          )}

          <p className="booking-note">
            Your appointment request will be reviewed by our team.
          </p>

        </form>
      </div>
    </div>
  );
}

export default BookingPage;