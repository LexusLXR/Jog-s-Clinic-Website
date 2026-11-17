
import "./ServicesPreview.css";

const services = [
  {
    id: 1,
    icon: "✚",
    title: "Service One",
    description: "A short introduction to this healthcare service.",
  },
  {
    id: 2,
    icon: "♡",
    title: "Service Two",
    description: "A short introduction to this healthcare service.",
  },
  {
    id: 3,
    icon: "✓",
    title: "Service Three",
    description: "A short introduction to this healthcare service.",
  },
  {
    id: 4,
    icon: "+",
    title: "Service Four",
    description: "A short introduction to this healthcare service.",
  },
];

function ServicesPreview() {
  return (
    <section className="services-preview" id="services">

      <div className="services-heading">
        <span>WHAT WE OFFER</span>

        <h2>
          Healthcare <span>Services</span>
        </h2>

        <p>
          Care and support designed around your needs.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.id}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <a href="#contact" className="service-link">
              Learn more →
            </a>

          </div>
        ))}
      </div>

    </section>
  );
}

export default ServicesPreview;
