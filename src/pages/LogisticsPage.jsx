
export default function LogisticsPage() {
  return (
    <div>

      <style>{`

        /* ═══════════════════════════════════════
           PROMO STRIP CHECK ITEMS
        ═══════════════════════════════════════ */
        .logis-check-item {
          transition: transform .2s ease, color .2s ease;
          cursor: default;
        }
        .logis-check-item:hover {
          transform: translateX(5px);
          color: var(--gold) !important;
        }
        .logis-check-item:hover .logis-check-icon {
          color: var(--gold) !important;
        }

        /* ═══════════════════════════════════════
           APPROACH IMAGE
        ═══════════════════════════════════════ */
        .logistics-img-wrap { overflow: hidden; border-radius: var(--radius); }
        .logistics-img-wrap img {
          width: 100%;
          border-radius: var(--radius);
          box-shadow: 0 20px 50px rgba(11,31,58,.12);
          transition: transform .4s ease, box-shadow .4s ease;
          display: block;
        }
        .logistics-img-wrap:hover img {
          transform: scale(1.03);
          box-shadow: 0 28px 64px rgba(11,31,58,.2);
        }

        /* ═══════════════════════════════════════
           CHECK LIST ITEMS
        ═══════════════════════════════════════ */
        .check-list li {
          transition: transform .2s ease, color .2s ease;
          cursor: default;
        }
        .check-list li:hover {
          transform: translateX(6px);
          color: var(--navy) !important;
        }

        /* ═══════════════════════════════════════
           SERVICE CARDS
        ═══════════════════════════════════════ */
        .srv-card {
          transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
        }
        .srv-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 42px rgba(11,31,58,.13);
          border-color: var(--gold) !important;
        }
        .srv-icon {
          transition: transform .3s ease;
          display: inline-block;
        }
        .srv-card:hover .srv-icon {
          transform: scale(1.2) rotate(-6deg);
        }

      `}</style>

      <div style={{ position: "relative", overflow: "hidden", minHeight: 320 }}>
        <img
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=500&fit=crop"
          alt="Logistics trucks"
          style={{ width: "100%", height: 320, objectFit: "cover" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "rgba(11,31,58,.55)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
          <div className="container pb-3">
            <div className="logis-promo">
              <div style={{ borderRight: "1px solid rgba(200,146,42,.3)", paddingRight: "1.5rem" }}>
                <div style={{ color: "var(--gold)", fontWeight: 700, fontSize: ".85rem", letterSpacing: 1, textTransform: "uppercase" }}>
                  ⏵ OUR BEST SERVICE
                </div>
              </div>
              <div className="logis-check" style={{ flex: 1 }}>
                <div className="logis-check-item"><span className="logis-check-icon">✔</span> Support Fast Delivery</div>
                <div className="logis-check-item"><span className="logis-check-icon">✔</span> International Shipping</div>
              </div>
              <div className="logis-check" style={{ flex: 1 }}>
                <div className="logis-check-item"><span className="logis-check-icon">✔</span> Maintained Security</div>
                <div className="logis-check-item"><span className="logis-check-icon">✔</span> Safe and Guaranteed</div>
              </div>
              <div style={{ borderLeft: "1px solid rgba(200,146,42,.3)", paddingLeft: "1.5rem" }}>
                <div style={{ color: "rgba(255,255,255,.6)", fontSize: ".8rem" }}>🌐 Visit Our Website</div>
                <div style={{ fontWeight: 700, fontSize: ".9rem", color: "var(--gold2)" }}>www.shnoor.com</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="row align-items-center g-5 mb-5">
            <div className="col-lg-6">
              <div className="sec-label">Logistics Management</div>
              <h2 className="sec-title mb-4">
                Streamline Your<br /><span>Logistics Management</span>
              </h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1.5rem" }}>
                At SHNOOR International LLC, we simplify global trade with reliable logistics management solutions. We specialize in providing dry containers for seamless import and export operations, ensuring safe and timely delivery of goods across international markets.
              </p>
              <ul className="check-list" style={{ paddingLeft: 0 }}>
                {[
                  "Dry container procurement and management",
                  "Customs documentation and compliance",
                  "Cross-border freight coordination",
                  "Last-mile delivery tracking",
                  "Supplier and carrier network management",
                ].map(i => <li key={i}>{i}</li>)}
              </ul>
            </div>
            <div className="col-lg-6">
              <div className="logistics-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=680&h=460&fit=crop"
                  alt="Warehouse"
                />
              </div>
            </div>
          </div>

          <div className="sec-label">Our Capabilities</div>
          <h2 className="sec-title mb-4">Logistics <span>Services</span></h2>
          <div className="row g-4">
            {[
              { icon: "🚢", t: "Sea Freight",  d: "Reliable ocean shipping solutions with dry containers across India–GCC trade corridors." },
              { icon: "✈️", t: "Air Freight",  d: "Time-critical air cargo for urgent shipments with full customs documentation support." },
              { icon: "🚛", t: "Road Freight", d: "Ground transportation with real-time tracking from warehouse to final delivery point." },
              { icon: "🏭", t: "Warehousing",  d: "Secure storage and inventory management facilities with 24/7 monitoring and control." },
            ].map(c => (
              <div key={c.t} className="col-md-6 col-lg-3">
                <div className="srv-card">
                  <div className="srv-icon">{c.icon}</div>
                  <h5>{c.t}</h5>
                  <p>{c.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}