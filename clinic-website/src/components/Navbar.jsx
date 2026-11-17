
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const close = () => setOpen(false);

    const handleAppointment = () => {
        close();
        navigate("/book-appointment");
    };

    return (
        <nav className="navbar">

            <div className="logo">

                <div className="logo-icon">
                    <img
                        src="/images/logo_trace.svg"
                        alt="Dr Jog's Healthcare"
                    />
                </div>

                <div className="logo-text">
                    <h2>Dr Jog's Healthcare</h2>
                    <p>COMPASSIONATE CARE</p>
                </div>

            </div>

            <ul className={`nav-links ${open ? "open" : ""}`}>
                <li><a href="#home" onClick={close}>Home</a></li>
                <li><a href="#about" onClick={close}>About</a></li>
                <li><a href="#doctors" onClick={close}>Doctors</a></li>
                <li><a href="#services" onClick={close}>Services</a></li>
                <li><a href="#contact" onClick={close}>Contact</a></li>

                <li className="nav-cta">
                    <button
                        className="appointment-btn"
                        onClick={handleAppointment}
                    >
                        Book Appointment
                    </button>
                </li>
            </ul>

            <button
                className="appointment-btn"
                onClick={handleAppointment}
            >
                Book Appointment
            </button>

            <button
                className={`nav-toggle ${open ? "open" : ""}`}
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
                aria-expanded={open}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

        </nav>
    );
}

export default Navbar;
