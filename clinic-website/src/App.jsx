import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import AboutPreview from "./components/AboutPreview";
import DoctorsPreview from "./components/DoctorsPreview";
import ServicesPreview from "./components/ServicesPreview";
import ContactPreview from "./components/ContactPreview";
import Footer from "./components/Footer";

import BookingPage from "./pages/BookingPage";
import ServicesPage from "./pages/ServicesPage";
import ThankYouPage from "./pages/ThankYouPage";

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustStrip />
      <AboutPreview />
      <DoctorsPreview />
      <ServicesPreview />
      <ContactPreview />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/book-appointment"
          element={<BookingPage />}
        />
        <Route
          path="/services"
          element={<ServicesPage />}
        />
        <Route
          path="/thank-you"
          element={<ThankYouPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;