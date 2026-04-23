
export default function AboutPage() {
  return (
    <div>

      <style>{`

        /* ═══════════════════════════════════════
           MISSION / VISION CARDS
        ═══════════════════════════════════════ */
        .mv-card {
          transition: transform .25s ease, box-shadow .25s ease, border-left-color .25s ease;
        }
        .mv-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(11,31,58,.10);
          border-left-color: var(--gold) !important;
        }

        /* ═══════════════════════════════════════
           APPROACH IMAGE
        ═══════════════════════════════════════ */
        .approach-img-wrap { overflow: hidden; border-radius: var(--radius); }
        .approach-img-wrap img {
          width: 100%;
          border-radius: var(--radius);
          box-shadow: 0 20px 50px rgba(11,31,58,.12);
          transition: transform .4s ease, box-shadow .4s ease;
          display: block;
        }
        .approach-img-wrap:hover img {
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
           INSIGHT / PARTNERSHIP BOX
        ═══════════════════════════════════════ */
        .insight-box {
          background: var(--off);
          border-radius: var(--radius);
          padding: 2.5rem;
          margin-bottom: 3rem;
          transition: box-shadow .3s ease;
          border-left: 4px solid transparent;
        }
        .insight-box:hover {
          box-shadow: 0 12px 36px rgba(11,31,58,.08);
          border-left-color: var(--gold);
        }

        /* ═══════════════════════════════════════
           CORE VALUE CARDS
        ═══════════════════════════════════════ */
        .value-card {
          transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
        }
        .value-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(11,31,58,.12);
          border-color: var(--gold) !important;
        }
        .value-card h6 {
          transition: color .2s ease;
        }
        .value-card:hover h6 {
          color: var(--gold) !important;
        }

        /* ═══════════════════════════════════════
           TEAM IMAGE
        ═══════════════════════════════════════ */
        .team-img-wrap { overflow: hidden; border-radius: var(--radius); }
        .team-img-wrap img {
          width: 100%;
          border-radius: var(--radius);
          box-shadow: 0 20px 50px rgba(11,31,58,.12);
          transition: transform .4s ease, box-shadow .4s ease;
          display: block;
        }
        .team-img-wrap:hover img {
          transform: scale(1.03);
          box-shadow: 0 28px 64px rgba(11,31,58,.18);
        }

      `}</style>

      <div className="about-hero">
        <div className="container text-center" style={{ color: "#fff" }}>
          <div className="sec-label" style={{ color: "var(--gold2)" }}>Who We Are</div>
          <h1 style={{ color: "#fff", fontSize: "clamp(2rem,5vw,3.5rem)", marginBottom: "1.5rem" }}>
            About SHNOOR<br />International LLC
          </h1>
          <p style={{ color: "rgba(255,255,255,.7)", maxWidth: 600, margin: "0 auto", lineHeight: 1.8 }}>
            Bridging innovation and trade with expert IT solutions and global reach since 2019.
          </p>
        </div>
      </div>

      <section style={{ padding: "5rem 0" }}>
        <div className="container">

          
          <div className="row g-4 mb-5">
            <div className="col-md-6">
              <div className="mv-card">
                <h3>Our mission</h3>
                <p>To provide innovative IT solutions and seamless global trade services that empower our clients to grow, adapt, and succeed in an ever-changing business landscape. We aim to deliver excellence through expertise, reliability, and customer-centric service.</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="mv-card" style={{ borderLeftColor: "var(--navy)" }}>
                <h3>Our vision</h3>
                <p>To be a global leader in uniting technology and trade—transforming businesses with smart IT solutions and fostering stronger international connections that drive economic growth and mutual success.</p>
              </div>
            </div>
          </div>

          
          <div className="row align-items-center g-5 mb-5">
            <div className="col-lg-6">
              <div className="sec-label">Our Approach</div>
              <h2 className="sec-title mb-4">Future-Ready Solutions</h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1rem" }}>
                Our team combines industry expertise with innovative thinking to deliver solutions that are tailored, scalable, and future ready. Whether you're seeking end-to-end product development, specialized IT talent, or application design that blends functionality with creativity—SHNOOR International is here to help you achieve success.
              </p>
              <div className="sec-label mt-4">Why Choose SHNOOR INTERNATIONAL LLC?</div>
              <ul className="check-list mt-2" style={{ paddingLeft: 0 }}>
                {[
                  "Proven record in multiple IT Domains",
                  "Commitment to quality, innovation, and client satisfaction",
                  "Strong international trade network",
                  "Seamless service delivery across industries and geographies",
                ].map(i => <li key={i}>{i}</li>)}
              </ul>
            </div>
            <div className="col-lg-6">
              <div className="approach-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=680&h=460&fit=crop"
                  alt="Team"
                />
              </div>
            </div>
          </div>

          
          <div className="insight-box">
            <p style={{ color: "var(--muted)", lineHeight: 1.95, marginBottom: "1rem" }}>
              At SHNOOR International LLC, we don't just offer services—we build long-term partnerships that help businesses thrive in both the digital and global marketplace. By blending technological expertise with international trade experience, we empower organizations to innovate faster, operate smarter, and reach new markets with confidence.
            </p>
            <p style={{ color: "var(--muted)", lineHeight: 1.95, margin: 0 }}>
              Our expertise in cross-border trade means smooth operations, transparent processes, and compliance with international standards. Whether it's sourcing premium goods from India or delivering products to global destinations, SHNOOR International is your bridge to international business growth.
            </p>
          </div>

         
          <div className="sec-label">Core Values</div>
          <h2 className="sec-title mb-4">What Drives <span>Us Forward</span></h2>
          <div className="row g-4">
            {[
              { t: "Innovation",    d: "We embrace cutting-edge technologies and creative thinking to deliver solutions that stay ahead of the curve." },
              { t: "Integrity",     d: "Transparency and honesty define every interaction—with clients, partners, and the communities we serve." },
              { t: "Excellence",    d: "We hold ourselves to the highest standards in quality, delivery, and customer satisfaction." },
              { t: "Global Mindset",d: "From Oman to Malaysia, our international perspective drives smarter, broader business decisions." },
            ].map(v => (
              <div key={v.t} className="col-sm-6 col-lg-3">
                <div className="value-card">
                  <h6>{v.t}</h6>
                  <p>{v.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section style={{ padding: "0 0 5rem" }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <div className="team-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=440&fit=crop"
                  alt="Our Team"
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="sec-label">Our People</div>
              <h2 className="sec-title mb-4">Great Companies Are<br />Built by <span>Great People</span></h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
                At SHNOOR, our team is our greatest asset. We bring together IT specialists, trade experts, SAP consultants, and business strategists united by a shared passion for innovation and global growth. We invest in our team's skills, well-being, and career growth—because when they thrive, our clients succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}