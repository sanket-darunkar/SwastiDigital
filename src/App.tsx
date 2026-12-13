import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import WhatsAppFloat from "./components/ui/WhatsAppFloat";
import HomePage from "./pages/HomePage";
import WorkPage from "./pages/WorkPage";
import ServicesPage from "./pages/ServicesPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import { useLenis } from "./hooks/useLenis";
import { useCursor } from "./hooks/useCursor";

function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-eyebrow mb-4">404</div>
        <h1 className="text-h1 text-white mb-4">Page Not Found</h1>
        <a href="/" className="btn-primary text-sm">Go Home</a>
      </div>
    </main>
  );
}

export default function App() {
  useLenis();
  useCursor();

  return (
    <>
      {/* Noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Custom cursor */}
      <div id="sd-cursor" className="sd-cursor" aria-hidden="true" />
      <div id="sd-cursor-ring" className="sd-cursor-ring" aria-hidden="true" />

      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
