
export default function ExportPage() {

  const icons = {
    docs: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    market: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    handshake: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 16l-6-6-2 2-4-4"/>
        <path d="M2 12l4 4 2-2 6 6 4-4-6-6 2-2-4-4-4 4 2 2-6 6z"/>
      </svg>
    ),
    quality: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6"/>
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
      </svg>
    ),
    freight: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1"/>
        <path d="M16 8h4l3 5v3h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    finance: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
  };

  const services = [
    { icon: icons.docs,      t: "Documentation & Compliance",  d: "Complete export documentation—commercial invoices, packing lists, certificates of origin, and customs declarations handled with precision." },
    { icon: icons.market,    t: "Market Entry Strategy",        d: "Research-backed market entry advice for businesses looking to expand from India into UAE, Bahrain, Qatar, Oman, and Malaysia." },
    { icon: icons.handshake, t: "Buyer-Seller Matchmaking",     d: "We bridge the gap between producers, farmers, wholesalers, importers, and international buyers through our established network." },
    { icon: icons.quality,   t: "Product Quality Assurance",    d: "We guarantee the highest quality of merchandise through qualified consultants and rigorous supplier verification processes." },
    { icon: icons.freight,   t: "Freight & Logistics",          d: "End-to-end freight management including carrier selection, container booking, and last-mile delivery tracking." },
    { icon: icons.finance,   t: "Trade Finance Support",        d: "Guidance on payment terms, letters of credit, and trade finance instruments to secure cross-border transactions." },
  ];

  const corridors = [
    { flag: "🇮🇳", label: "India" },
    { flag: "🇦🇪", label: "UAE" },
    { flag: "🇧🇭", label: "Bahrain" },
    { flag: "🇶🇦", label: "Qatar" },
    { flag: "🇴🇲", label: "Oman" },
    { flag: "🇲🇾", label: "Malaysia" },
  ];

  return (
    <div>

      <style>{`

        /* ═══════════════════════════════════════
           EXPERTISE IMAGE
        ═══════════════════════════════════════ */
        .export-expertise-img { overflow: hidden; border-radius: var(--radius); }
        .export-expertise-img img {
          width: 100%;
          border-radius: var(--radius);
          box-shadow: 0 20px 50px rgba(11,31,58,.12);
          transition: transform .4s ease, box-shadow .4s ease;
          display: block;
        }
        .export-expertise-img:hover img {
          transform: scale(1.03);
          box-shadow: 0 28px 64px rgba(11,31,58,.2);
        }

        /* ═══════════════════════════════════════
           SERVICE CARDS (SVG icon box)
        ═══════════════════════════════════════ */
        .srv-card {
          transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
        }
        .srv-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 42px rgba(11,31,58,.13);
          border-color: var(--gold) !important;
        }
        .export-icon-box {
          width: 60px;
          height: 60px;
          border-radius: 14px;
          background: linear-gradient(135deg, var(--navy) 0%, #1a3a6b 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          margin-bottom: 1.25rem;
          box-shadow: 0 6px 20px rgba(11,31,58,.18);
          transition: transform .28s ease, box-shadow .28s ease;
        }
        .srv-card:hover .export-icon-box {
          transform: scale(1.12) rotate(-5deg);
          box-shadow: 0 10px 28px rgba(11,31,58,.28);
        }

        /* ═══════════════════════════════════════
           TRADE CORRIDOR PILLS
        ═══════════════════════════════════════ */
        .corridor-pill {
          background: rgba(200,146,42,.15);
          border: 1px solid rgba(200,146,42,.3);
          border-radius: 12px;
          padding: 14px 28px;
          color: #fff;
          font-weight: 600;
          font-size: 1rem;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: transform .22s ease, background .22s ease, border-color .22s ease, box-shadow .22s ease;
          cursor: default;
        }
        .corridor-pill:hover {
          transform: translateY(-4px) scale(1.04);
          background: rgba(200,146,42,.28);
          border-color: rgba(200,146,42,.75);
          box-shadow: 0 8px 24px rgba(200,146,42,.22);
        }
        .corridor-flag {
          font-size: 1.4rem;
          transition: transform .22s ease;
        }
        .corridor-pill:hover .corridor-flag {
          transform: scale(1.2);
        }

      `}</style>

      <div className="export-hero">
        <img
          src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1920&h=550&fit=crop"
          alt="Export Management"
        />
        <div className="export-hero-overlay" />
        <div className="export-hero-content">
          <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: 56, height: 56, borderRadius: "50%",
              background: "var(--gold)", display: "flex", alignItems: "center",
              justifyContent: "center", fontSize: "1.5rem",
              fontFamily: "'DM Serif Display',serif", fontWeight: 900, color: "var(--navy)"
            }}>S</div>
          </div>
          <h1 style={{
            color: "#fff", fontSize: "clamp(2.5rem,6vw,5rem)",
            fontFamily: "'DM Serif Display',serif", lineHeight: 1.0, letterSpacing: -1
          }}>
            EXPORT<br />MANAGEMENT
          </h1>
          <p style={{ color: "rgba(255,255,255,.8)", fontSize: "1.2rem", marginTop: "1rem" }}>
            Streamlining Global Trade<br />with Efficiency &amp; Trust®
          </p>
        </div>
      </div>

      <section style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="row align-items-center g-5 mb-5">
            <div className="col-lg-6">
              <div className="sec-label">Our Expertise</div>
              <h2 className="sec-title mb-4">Connecting Markets,<br />Driving <span>Growth</span></h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1rem" }}>
                At SHNOOR International LLC, we simplify the complexities of international trade. Our export management services cover documentation, compliance, freight coordination, and market entry strategies—ensuring your products reach global markets efficiently.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
                We specialize in India to UAE, Bahrain, Qatar, Oman, and Malaysia trade corridors, working directly with producers, farmers, wholesalers, and importers to bridge the gap between buyers and sellers worldwide.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="export-expertise-img">
                <img
                  src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=680&h=440&fit=crop"
                  alt="Port Containers"
                />
              </div>
            </div>
          </div>

          <div className="row g-4">
            {services.map(e => (
              <div key={e.t} className="col-md-6 col-lg-4">
                <div className="srv-card">
                  <div className="export-icon-box">{e.icon}</div>
                  <h5>{e.t}</h5>
                  <p>{e.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ background: "var(--navy)", padding: "4rem 0" }}>
        <div className="container text-center">
          <h2 style={{ color: "#fff", fontFamily: "'DM Serif Display',serif", marginBottom: "1rem" }}>
            Our Trade Corridors
          </h2>
          <p style={{ color: "rgba(255,255,255,.6)", marginBottom: "2.5rem" }}>
            India to the world — seamless connections across key markets
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {corridors.map(c => (
              <div key={c.label} className="corridor-pill">
                <span className="corridor-flag">{c.flag}</span>
                <span>{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}