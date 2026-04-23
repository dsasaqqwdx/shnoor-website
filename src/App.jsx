
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";
import logo from "./assets/logo.png";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import LogisticsPage from "./pages/LogisticsPage";
import CareersPage from "./pages/CareersPage";
import ExportPage from "./pages/ExportPage";
import ContactPage from "./pages/ContactPage";

function SplashScreen({ onDone }) {
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHiding(true), 2000);
    const t2 = setTimeout(() => onDone(), 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "#fff",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      transition: "opacity .6s ease",
      opacity: hiding ? 0 : 1,
      pointerEvents: hiding ? "none" : "all"
    }}>
      <img
        src={logo}
        alt="SHNOOR International"
        style={{ height: 120, width: "auto", animation: "splashPop .6s ease forwards" }}
      />
      <div style={{
        marginTop: "1.5rem", width: 180, height: 3,
        background: "#eee", borderRadius: 10, overflow: "hidden"
      }}>
        <div style={{
          height: "100%", borderRadius: 10,
          background: "var(--gold)",
          animation: "splashBar 2s ease forwards"
        }} />
      </div>
      <p style={{
        marginTop: "1rem", fontSize: ".8rem",
        letterSpacing: 3, textTransform: "uppercase",
        color: "var(--muted)", fontFamily: "'DM Sans',sans-serif"
      }}>
        Loading...
      </p>
      <style>{`
        @keyframes splashPop {
          from { opacity: 0; transform: scale(.8); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes splashBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [splash, setSplash] = useState(true);

  // ✅ Scroll to top on every page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  if (splash) return <SplashScreen onDone={() => setSplash(false)} />;

  const renderPage = () => {
    if (page.startsWith("service-")) {
      const index = parseInt(page.split("-")[1]);
      return <ServiceDetailPage serviceIndex={index} setPage={setPage} />;
    }

    switch (page) {
      case "home":      return <HomePage setPage={setPage} />;
      case "about":     return <AboutPage />;
      case "services":  return <ServicesPage setPage={setPage} />;
      case "logistics": return <LogisticsPage />;
      case "careers":   return <CareersPage />;
      case "export":    return <ExportPage />;
      case "contact":   return <ContactPage />;
      default:          return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div>
      <Navbar page={page} setPage={setPage} />
      <div className="page-wrap">
        {renderPage()}
        <Footer setPage={setPage} />
      </div>
    </div>
  );
}