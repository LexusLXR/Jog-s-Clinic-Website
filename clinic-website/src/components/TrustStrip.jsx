
import "./TrustStrip.css";

const features = [
  {
    icon: "♡",
    title: "Patient-first care",
    description: "Thoughtful attention at every visit",
  },
  {
    icon: "♧",
    title: "Personal attention",
    description: "A welcoming experience",
  },
  {
    icon: "▦",
    title: "Simple appointments",
    description: "Booking made straightforward",
  },
  {
    icon: "♡",
    title: "Here to help",
    description: "Care and guidance when you need ",
  },
];

function TrustStrip() {
  return (
    <section className="trust-strip">
      {features.map((feature, index) => (
        <div className="trust-item" key={index}>
          <div className="trust-icon">{feature.icon}</div>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      ))}
    </section>
  );
}

export default TrustStrip;
