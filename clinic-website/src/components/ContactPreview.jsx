
import "./ContactPreview.css";

const contactDetails = {
  phone: "",
  whatsapp: "",
  instagram: "",
  address: "",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2535.8371288908634!2d77.43407540946794!3d28.607604075576663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef90796b66d7%3A0x6b409906c42a8c7!2sDr%20Jog's%20Healthcare%20Clinic!5e1!3m2!1sen!2sin!4v1794919987399!5m2!1sen!2sin",
};

function ContactPreview() {
  return (
    <section className="contact-preview" id="contact">

      <div className="contact-heading">
        <span>GET IN TOUCH</span>
        <h2>
          We're Here to <span>Help You</span>
        </h2>
        <p>
          Have a question or need an appointment?
          Get in touch with us.
        </p>
      </div>

      <div className="contact-container">

        {/* Contact information */}
        <div className="contact-info">

          <div className="contact-card">
            <div className="contact-icon">☎</div>
            <div>
              <h3>Call Us</h3>
              <p>Speak with our clinic</p>
              {contactDetails.phone && (
                <a href={`tel:${contactDetails.phone}`}>
                  {contactDetails.phone}
                </a>
              )}
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">◉</div>
            <div>
              <h3>WhatsApp</h3>
              <p>Message us directly</p>
              {contactDetails.whatsapp && (
                <a
                  href={`https://wa.me/${contactDetails.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp →
                </a>
              )}
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">◎</div>
            <div>
              <h3>Instagram</h3>
              <p>Follow our clinic</p>
              {contactDetails.instagram && (
                <a
                  href={contactDetails.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit Instagram →
                </a>
              )}
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-icon">⌖</div>
            <div>
              <h3>Visit Our Clinic</h3>
              <p>Find us at our location</p>
              <span>{contactDetails.address || "Clinic address to be added"}</span>
            </div>
          </div>

        </div>

        {/* Google Maps */}
        <div className="contact-map">
          {contactDetails.mapEmbedUrl ? (
            <iframe
              src={contactDetails.mapEmbedUrl}
              title="Dr Jog's Healthcare location"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="map-placeholder">
              <span>⌖</span>
              <h3>Google Maps Location</h3>
              <p>Clinic map will appear here.</p>
            </div>
          )}
        </div>

      </div>

    </section>
  );
}

export default ContactPreview;
