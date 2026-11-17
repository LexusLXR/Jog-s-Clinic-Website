import { useNavigate } from "react-router-dom";
import "./Hero.css";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero" id="home">

      {/* Left Content */}
      <div className="hero-content">

        <span className="hero-tag">
          ♡ &nbsp; YOUR HEALTH, OUR PRIORITY
        </span>

        <h1>
          Compassionate Care
          For a Healthier,
          <span> Happier You.</span>
        </h1>

        <p>
          Providing quality healthcare with a
          personal touch. Your health and comfort
          are our priority.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn" onClick={() => navigate("/book-appointment")}>
            Book Your Appointment →
          </button>

          <button className="secondary-btn" onClick={() => navigate("/services")}>
            Explore Services →
          </button>
        </div>

        <div className="hero-trust">
          <p>Committed to your health and wellbeing</p>
          <strong>Professional care. Personal attention.</strong>
        </div>

      </div>

      {/* Right Image */}
      <div className="hero-image">

        <img
          src="/images/doctor.png"
          alt="Doctor at the clinic"
        />

        <div className="floating-card card-one">
          <span>✚</span>
          <h3>Expert Care</h3>
          <p>Patient-focused healthcare</p>
        </div>

        <div className="floating-card card-two">
          <span>♡</span>
          <h3>Personalised Care</h3>
          <p>Your wellbeing matters</p>
        </div>

      </div>

    </section>
  );
}

export default Hero;
