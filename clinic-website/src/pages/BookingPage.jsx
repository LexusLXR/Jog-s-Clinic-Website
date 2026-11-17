
import "./BookingPage.css";

function BookingPage() {
  const handleSubmit = (event) => {
    event.preventDefault();

    alert("Your appointment request has been submitted!");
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
                min={new Date().toISOString().split("T")[0]}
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

          <button type="submit" className="booking-submit">
            Submit Appointment Request
          </button>

          <p className="booking-note">
            Your appointment request will be reviewed by our team.
          </p>

        </form>
      </div>
    </div>
  );
}

export default BookingPage;
