
import { SERVICES_LIST } from "../data";

export default function ServicesPage({ setPage }) {
  return (
    <div>

      <style>{`

        /* ═══════════════════════════════════════
           SERVICE GRID CARDS (sn-card)
        ═══════════════════════════════════════ */
        .sn-card {
          transition: transform .28s ease, box-shadow .28s ease;
          cursor: pointer;
        }
        .sn-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 18px 48px rgba(11,31,58,.15);
        }
        .sn-card img {
          transition: transform .45s ease;
        }
        .sn-card:hover img {
          transform: scale(1.06);
        }
        .sn-card-icon {
          font-size: 1.6rem;
          margin-bottom: .5rem;
          display: inline-block;
          transition: transform .3s ease;
        }
        .sn-card:hover .sn-card-icon {
          transform: scale(1.2) rotate(-6deg);
        }
        .sn-card-learn {
          margin-top: 1rem;
          color: var(--gold);
          font-weight: 700;
          font-size: .85rem;
          transition: letter-spacing .2s ease, opacity .2s ease;
          display: inline-block;
        }
        .sn-card:hover .sn-card-learn {
          letter-spacing: .05em;
          opacity: .8;
        }

        /* ═══════════════════════════════════════
           CTA BUTTON
        ═══════════════════════════════════════ */
        .btn-gold-lg {
          background: var(--gold);
          color: var(--navy);
          border: none;
          padding: 14px 40px;
          border-radius: 10px;
          font-weight: 700;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 1rem;
          transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
        }
        .btn-gold-lg:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(200,146,42,.45);
          filter: brightness(1.08);
        }
        .btn-gold-lg:active { transform: translateY(0); }

      `}</style>

      <div className="hero-banner" style={{ minHeight: 320 }}>
        <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=500&fit=crop" alt="Services" />
        <div className="hero-banner-content">
          <h1>Our Services</h1>
          <p>End-to-end IT and global trade solutions tailored for your growth</p>
        </div>
      </div>

      <section style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="sec-label">What We Offer</div>
            <h2 className="sec-title">
              Comprehensive Solutions for<br /><span>Technology &amp; Trade</span>
            </h2>
          </div>
          <div className="row g-4">
            {SERVICES_LIST.map((s, i) => (
              <div key={s.title} className="col-md-6 col-lg-4">
                <div
                  className="sn-card"
                  onClick={() => setPage(`service-${i}`)}
                >
                  <img src={s.img} alt={s.title} />
                  <div className="sn-card-body">
                    <div className="sn-card-icon">{s.icon}</div>
                    <h5>{s.title}</h5>
                    <p>{s.desc}</p>
                    <div className="sn-card-learn">Learn More →</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ background: "var(--navy)", padding: "4rem 0" }}>
        <div className="container text-center">
          <h2 style={{ color: "#fff", fontFamily: "'DM Serif Display',serif", marginBottom: "1rem" }}>
            Ready to Get Started?
          </h2>
          <p style={{ color: "rgba(255,255,255,.6)", maxWidth: 480, margin: "0 auto 2rem" }}>
            Contact us today to discuss how SHNOOR International can power your business forward.
          </p>
          <button className="btn-gold-lg" onClick={() => setPage("contact")}>
            Get in Touch →
          </button>
        </div>
      </div>

    </div>
  );
}