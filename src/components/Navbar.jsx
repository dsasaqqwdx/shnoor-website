
import { useState, useRef } from "react";
import { SERVICES_LIST } from "../data";
import logo from "../assets/logo.png";

const NAV = ["Home", "About Us", "Services", "Logistics Management", "Careers", "Export Management", "Contact"];
const KEYS = ["home", "about", "services", "logistics", "careers", "export", "contact"];

export default function Navbar({ page, setPage }) {
  const [ddOpen, setDdOpen] = useState(false);
  const [mob, setMob] = useState(false);
  const [mobServicesOpen, setMobServicesOpen] = useState(false);
  const closeTimer = useRef(null);

  function handleMouseEnter() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDdOpen(true);
  }

  function handleMouseLeave() {
    closeTimer.current = setTimeout(() => setDdOpen(false), 150);
  }

  function handleItemClick(fn) {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDdOpen(false);
    fn();
  }

  return (
    <>
      <style>{`
        .sn-dd { position: relative; }
        .sn-dd-menu {
          position: absolute;
          top: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 12px 40px rgba(11,31,58,.18);
          min-width: 240px;
          padding: 8px 0;
          z-index: 9999;
          border: 1px solid #eef0f4;
        }
        .sn-dd-item {
          display: block;
          width: 100%;
          padding: 10px 20px;
          font-size: .9rem;
          color: var(--navy);
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          background: none;
          border: none;
          text-align: left;
          transition: background .15s ease, color .15s ease;
          white-space: nowrap;
        }
        .sn-dd-item:hover {
          background: #f4f6fb;
          color: var(--gold);
        }
        .sn-dd-item.all-services {
          font-weight: 700;
          color: var(--navy);
          border-bottom: 1px solid #eef0f4;
          margin-bottom: 4px;
        }
        .sn-dd-item.all-services:hover {
          background: var(--navy);
          color: #fff;
        }
      `}</style>

      <nav className="sn-nav">
        <div className="sn-logo" onClick={() => setPage("home")} style={{ cursor: "pointer" }}>
          <img src={logo} alt="SHNOOR International" style={{ height: "52px", width: "auto" }} />
        </div>

        <div className="sn-links">
          {NAV.map((n, i) =>
            n === "Services" ? (
              <div
                key={n}
                className="sn-dd"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`sn-link ${page === "services" || page.startsWith("service-") ? "active" : ""}`}
                  onClick={() => handleItemClick(() => setPage("services"))}
                >
                  Services ▾
                </button>

                {ddOpen && (
                  <div
                    className="sn-dd-menu"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      className="sn-dd-item all-services"
                      onClick={() => handleItemClick(() => setPage("services"))}
                    >
                      All Services
                    </button>
                    {SERVICES_LIST.map((s, idx) => (
                      <button
                        key={s.title}
                        className="sn-dd-item"
                        onClick={() => handleItemClick(() => setPage(`service-${idx}`))}
                      >
                        {s.icon} {s.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button
                key={n}
                className={`sn-link ${page === KEYS[i] ? "active" : ""}`}
                onClick={() => setPage(KEYS[i])}
              >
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

      {mob && (
        <div className="sn-mobile-menu">
          <button className="sn-mobile-close" onClick={() => setMob(false)}>✕</button>
          {NAV.map((n, i) =>
            n === "Services" ? (
              <div key={n} style={{ textAlign: "center" }}>
                <button
                  style={{ fontSize: "1.3rem", fontWeight: 700, background: "none", border: "none", cursor: "pointer", color: "var(--navy)", fontFamily: "'DM Sans',sans-serif" }}
                  onClick={() => setMobServicesOpen(o => !o)}
                >
                  Services {mobServicesOpen ? "▴" : "▾"}
                </button>
                {mobServicesOpen && (
                  <div style={{ display: "flex", flexDirection: "column", gap: ".5rem", marginTop: ".5rem" }}>
                    <button
                      style={{ fontSize: ".95rem", fontWeight: 700, background: "none", border: "none", cursor: "pointer", color: "var(--navy)", fontFamily: "'DM Sans',sans-serif" }}
                      onClick={() => { setPage("services"); setMob(false); setMobServicesOpen(false); }}
                    >
                      🗂 All Services
                    </button>
                    {SERVICES_LIST.map((s, idx) => (
                      <button
                        key={s.title}
                        style={{ fontSize: ".9rem", fontWeight: 500, background: "none", border: "none", cursor: "pointer", color: "var(--muted)", fontFamily: "'DM Sans',sans-serif" }}
                        onClick={() => { setPage(`service-${idx}`); setMob(false); setMobServicesOpen(false); }}
                      >
                        {s.icon} {s.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button
                key={n}
                style={{ fontSize: "1.3rem", fontWeight: 700, background: "none", border: "none", cursor: "pointer", color: "var(--navy)", fontFamily: "'DM Sans',sans-serif" }}
                onClick={() => { setPage(KEYS[i]); setMob(false); }}
              >
                {n}
              </button>
            )
          )}
        </div>
      )}
    </>
  );
}