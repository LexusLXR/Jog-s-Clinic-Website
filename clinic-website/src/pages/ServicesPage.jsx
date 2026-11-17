
import { useNavigate } from "react-router-dom";
import "./ServicesPage.css";

const services = [
  {
    id: 1,
    icon: "🩺",
    title: "General Consultation",
    description:
      "Medical consultation for common health concerns, symptoms and general wellbeing."
  },
  {
    id: 2,
    icon: "🌡️",
    title: "Fever & Common Illness",
    description:
      "Assessment and medical guidance for fever, seasonal illnesses and common infections."
  },
  {
    id: 3,
    icon: "❤️",
    title: "Blood Pressure Monitoring",
    description:
      "Blood pressure assessment, monitoring and guidance for ongoing care."
  },
  {
    id: 4,
    icon: "🩸",
    title: "Diabetes Management",
    description:
      "Routine blood sugar monitoring and guidance for diabetes care."
  },
  {
    id: 5,
    icon: "📋",
    title: "Health Checkups",
    description:
      "General health assessments and preventive healthcare guidance."
  },
  {
    id: 6,
    icon: "💊",
    title: "Follow-up Consultation",
    description:
      "Follow-up visits to review symptoms, treatment progress and ongoing health concerns."
  }
];

function ServicesPage() {
  const navigate = useNavigate();

  return (
    <section className="services-page">

      <div className="services-page-header">
        <span className="services-label">
          WHAT WE OFFER
        </span>

        <h1>
          Our Healthcare <span>Services</span>
        </h1>

        <p>
          Your health matters to us. Explore our range of
          general healthcare services designed to support
          your health and wellbeing.
        </p>
      </div>

      <div className="services-page-grid">

        {services.map((service) => (
          <div className="service-page-card" key={service.id}>

            <div className="service-page-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <button
              className="service-book-btn"
              onClick={() => navigate("/book-appointment")}
            >
              Book Appointment →
            </button>

          </div>
        ))}

      </div>

      <div className="services-page-cta">
        <h2>Looking for Medical Assistance?</h2>

        <p>
          Book an appointment with our healthcare team.
        </p>

        <button
          onClick={() => navigate("/book-appointment")}
        >
          Book Your Appointment →
        </button>
      </div>

    </section>
  );
}

export default ServicesPage;
