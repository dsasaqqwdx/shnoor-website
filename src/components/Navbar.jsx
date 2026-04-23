
import { useState } from "react";
import { SERVICES_LIST } from "../data";
import logo from "../assets/logo.png";

const NAV = ["Home", "About Us", "Services", "Logistics Management", "Careers", "Export Management", "Contact"];
const KEYS = ["home", "about", "services", "logistics", "careers", "export", "contact"];

export default function Navbar({ page, setPage }) {
  const [ddOpen, setDdOpen] = useState(false);
  const [mob, setMob] = useState(false);
  const [mobServicesOpen, setMobServicesOpen] = useState(false);

  return (
    <>
      <nav className="sn-nav">
        <div className="sn-logo" onClick={() => setPage("home")}>
          <img src={logo} alt="SHNOOR International" style={{ height: "52px", width: "auto" }} />
        </div>

        <div className="sn-links">
          {NAV.map((n, i) =>
            n === "Services" ? (
              <div key={n} className="sn-dd"
                onMouseEnter={() => setDdOpen(true)}
                onMouseLeave={() => setDdOpen(false)}>
                <button
                  className={`sn-link ${page === "services" || page.startsWith("service-") ? "active" : ""}`}
                  onClick={() => { setPage("services"); setDdOpen(false); }}>
                  Services ▾
                </button>
                {ddOpen && (
                  <div className="sn-dd-menu">
                    {/* "All Services" option at top */}
                    <span
                      className="sn-dd-item"
                      style={{ borderBottom: "1px solid #eee", fontWeight: 700, color: "var(--navy)" }}
                      onClick={() => { setPage("services"); setDdOpen(false); }}>
                      All Services
                    </span>
                    {SERVICES_LIST.map((s, idx) => (
                      <span key={s.title} className="sn-dd-item"
                        onClick={() => {
                          setPage(`service-${idx}`);  // ✅ goes to detail page
                          setDdOpen(false);
                        }}>
                        {s.icon} {s.title}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button key={n}
                className={`sn-link ${page === KEYS[i] ? "active" : ""}`}
                onClick={() => setPage(KEYS[i])}>
                {n}
              </button>
            )
          )}
        </div>

        <button className="sn-hamburger" onClick={() => setMob(true)}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0B1F3A" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mob && (
        <div className="sn-mobile-menu">
          <button className="sn-mobile-close" onClick={() => setMob(false)}>✕</button>
          {NAV.map((n, i) =>
            n === "Services" ? (
              <div key={n} style={{ textAlign: "center" }}>
                <button
                  style={{ fontSize: "1.3rem", fontWeight: 700, background: "none", border: "none", cursor: "pointer", color: "var(--navy)", fontFamily: "'DM Sans',sans-serif" }}
                  onClick={() => setMobServicesOpen(o => !o)}>
                  Services {mobServicesOpen ? "▴" : "▾"}
                </button>
                {mobServicesOpen && (
                  <div style={{ display: "flex", flexDirection: "column", gap: ".5rem", marginTop: ".5rem" }}>
                    <button
                      style={{ fontSize: ".95rem", fontWeight: 700, background: "none", border: "none", cursor: "pointer", color: "var(--navy)", fontFamily: "'DM Sans',sans-serif" }}
                      onClick={() => { setPage("services"); setMob(false); setMobServicesOpen(false); }}>
                      All Services
                    </button>
                    {SERVICES_LIST.map((s, idx) => (
                      <button key={s.title}
                        style={{ fontSize: ".9rem", fontWeight: 500, background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontFamily: "'DM Sans',sans-serif" }}
                        onClick={() => { setPage(`service-${idx}`); setMob(false); setMobServicesOpen(false); }}>
                        {s.icon} {s.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button key={n}
                style={{ fontSize: "1.3rem", fontWeight: 700, background: "none", border: "none", cursor: "pointer", color: "var(--navy)", fontFamily: "'DM Sans',sans-serif" }}
                onClick={() => { setPage(KEYS[i]); setMob(false); }}>
                {n}
              </button>
            )
          )}
        </div>
      )}
    </>
  );
}