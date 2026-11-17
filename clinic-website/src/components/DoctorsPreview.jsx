
import "./DoctorsPreview.css";

const doctors = [
  {
    id: 1,
    name: "Dr Siddharth Priyadarshi",
    role: "Healthcare Professional",
    image: "/images/sid.png",
  },
  {
    id: 2,
    name: "Dr Sujana Jog",
    role: "Healthcare Professional",
    image: "/images/jog.png",
  },
];

function DoctorsPreview() {
  return (
    <section className="doctors-preview" id="doctors">

      <div className="doctors-heading">
        <span>MEET OUR DOCTORS</span>
        <h2>
          Dedicated Professionals,
          <span> Compassionate Care</span>
        </h2>
        <p>
          Get to know the professionals behind your healthcare.
        </p>
      </div>

      <div className="doctors-grid">
        {doctors.map((doctor) => (
          <div
            className="doctor-card"
            key={doctor.id}
            tabIndex={0}
          >
            <img
              src={doctor.image}
              alt={doctor.name}
              className="doctor-photo"
            />

            <div className="doctor-overlay">
              <div className="doctor-info">
                <span className="doctor-role">
                  {doctor.role}
                </span>

                <h3>{doctor.name}</h3>
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default DoctorsPreview;
