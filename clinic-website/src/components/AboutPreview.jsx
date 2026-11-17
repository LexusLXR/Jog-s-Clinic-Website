
import "./AboutPreview.css";

function AboutPreview() {
  return (
    <section className="about-preview" id="about">
      <div className="about-image">
        <img
          src="/images/doctors_2.png"
          alt="Doctor at Dr Jog's Healthcare"
        />
      </div>

      <div className="about-content">
        <span className="about-label">ABOUT OUR CLINIC</span>

        <h2>
          Healthcare with
          <span> Compassion and Care</span>
        </h2>

        <p>
          At Dr Jog's Healthcare, compassionate care is at the
          heart of our approach. We believe in treating every
          patient with attention, respect and understanding.
        </p>

        <p>
          Our focus is on making your healthcare experience
          comfortable and welcoming.
        </p>

        <a href="" className="about-button">
          Learn More →
        </a>
      </div>
    </section>
  );
}

export default AboutPreview;
