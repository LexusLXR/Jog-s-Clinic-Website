
import "./Footer.css";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Doctors", href: "#doctors" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

// Add the clinic's verified contact details later.
const contact = {
  phone: "",
  whatsapp: "",
  address: "",
  instagram: "",
};

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Clinic information */}
        <div className="footer-about">
          <div className="footer-logo">
            <img
              src="/images/logo_trace.svg"
              alt="Dr Jog's Healthcare logo"
            />
            <div>
              <h2>Dr Jog's Healthcare</h2>
              <span>COMPASSIONATE CARE</span>
            </div>
          </div>

          <p>
            Compassionate care, personal attention and
            a commitment to your health and wellbeing.
          </p>
        </div>

        {/* Quick links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact information */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          {contact.phone && (
            <a href={`tel:${contact.phone}`}>
              Phone: {contact.phone}
            </a>
          )}

          {contact.whatsapp && (
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp: {contact.whatsapp}
            </a>
          )}

          {contact.address && (
            <p>{contact.address}</p>
          )}

          {!contact.phone && !contact.whatsapp && !contact.address && (
            <p>Clinic contact details coming soon.</p>
          )}
        </div>

        {/* Social media */}
        <div className="footer-social">
          <h3>Follow Us</h3>

          {contact.instagram ? (
            <a
              href={contact.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram →
            </a>
          ) : (
            <p>Follow us on social media.</p>
          )}

          {contact.whatsapp && (
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp →
            </a>
          )}
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Dr Jog's Healthcare.
          All rights reserved.
        </p>
        <span>Compassionate Care. Personal Attention.</span>
      </div>

    </footer>
  );
}

export default Footer;
