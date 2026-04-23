
import { JOBS } from "../data";

export default function CareersPage() {
  return (
    <div>

      <style>{`

        /* ═══════════════════════════════════════
           CAREERS HERO IMAGE
        ═══════════════════════════════════════ */
        .careers-img-wrap { overflow: hidden; border-radius: var(--radius); }
        .careers-img-wrap img {
          width: 100%;
          border-radius: var(--radius);
          box-shadow: 0 20px 50px rgba(0,0,0,.3);
          transition: transform .4s ease;
          display: block;
        }
        .careers-img-wrap:hover img {
          transform: scale(1.03);
        }

        /* ═══════════════════════════════════════
           SCAM AWARENESS CARDS
        ═══════════════════════════════════════ */
        .scam-card {
          background: #fff;
          border: 1.5px solid var(--gold);
          border-radius: var(--radius);
          padding: 1rem 1.25rem;
          height: 100%;
          transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
        }
        .scam-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 32px rgba(200,146,42,.18);
          border-color: #b8860b;
        }
        .scam-card-icon {
          font-size: 1.4rem;
          margin-bottom: .5rem;
          display: inline-block;
          transition: transform .25s ease;
        }
        .scam-card:hover .scam-card-icon {
          transform: scale(1.2) rotate(-5deg);
        }

        /* ═══════════════════════════════════════
           JOB CARDS
        ═══════════════════════════════════════ */
        .job-card {
          transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
        }
        .job-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 42px rgba(11,31,58,.12);
          border-color: var(--gold) !important;
        }
        .job-tag {
          transition: background .2s ease, color .2s ease;
        }
        .job-card:hover .job-tag {
          background: var(--navy) !important;
          color: #fff !important;
        }

        /* ═══════════════════════════════════════
           APPLY BUTTON
        ═══════════════════════════════════════ */
        .apply-btn {
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease, color .2s ease;
        }
        .apply-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(11,31,58,.2);
          background: var(--navy) !important;
          color: #fff !important;
        }
        .apply-btn:active { transform: translateY(0); }

        /* ═══════════════════════════════════════
           OPEN APPLICATION CTA
        ═══════════════════════════════════════ */
        .open-application-box {
          background: var(--off);
          border-radius: var(--radius);
          padding: 3rem;
          text-align: center;
          margin-top: 3rem;
          transition: box-shadow .3s ease;
          border-left: 4px solid transparent;
        }
        .open-application-box:hover {
          box-shadow: 0 12px 36px rgba(11,31,58,.08);
          border-left-color: var(--navy);
        }

        .btn-navy-lg {
          background: var(--navy);
          color: #fff;
          border: none;
          padding: 12px 32px;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
        }
        .btn-navy-lg:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(11,31,58,.3);
          background: #122647;
        }
        .btn-navy-lg:active { transform: translateY(0); }

      `}</style>

      
      <div className="careers-banner">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <div className="careers-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=480&fit=crop"
                  alt="Careers"
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="sec-label" style={{ color: "var(--gold2)" }}>Join Our Team</div>
              <h1 style={{ color: "#fff", fontSize: "clamp(2rem,5vw,3.5rem)", marginBottom: "1.5rem" }}>
                Find your<br />future
              </h1>
              <h3 style={{ color: "rgba(255,255,255,.85)", fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.2rem,2.5vw,1.7rem)", marginBottom: "1rem" }}>
                Are you ready to take on the challenge?
              </h3>
              <p style={{ color: "rgba(255,255,255,.65)", lineHeight: 1.9, marginBottom: "1rem" }}>
                At SHNOOR International LLC, we believe that great companies are built by great people. We're looking for innovators, problem-solvers, and go-getters who are passionate about making an impact in the worlds of technology and global trade.
              </p>
              <p style={{ color: "rgba(255,255,255,.65)", lineHeight: 1.9 }}>
                At SHNOOR International, you won't just be doing a job—you'll be building a career where your skills make a difference.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Recruitment Scam Awareness ── */}
      <div style={{
        background: "#fff8e8",
        borderTop: "4px solid var(--gold)",
        borderBottom: "4px solid var(--gold)",
        padding: "4rem 0"
      }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <span style={{ fontSize: "2.5rem" }}>⚠️</span>
            <div>
              <div className="sec-label" style={{ color: "#b8860b" }}>Important Notice</div>
              <h2 style={{ color: "var(--navy)", fontSize: "clamp(1.5rem,3vw,2.2rem)" }}>Recruitment Scams Awareness</h2>
            </div>
          </div>

          <p style={{ color: "var(--muted)", lineHeight: 1.8, maxWidth: 800, marginBottom: "2rem" }}>
            At SHNOOR International LLC, integrity and transparency are at the heart of our recruitment process. Unfortunately, fraudulent individuals misuse our name to mislead job seekers with fake offers and false promises. <strong>We never charge any fees, request payments, or ask for financial information at any stage of our hiring process.</strong>
          </p>

          <div className="row g-3">
            {[
              { icon: "💰", title: "No Fees Ever",          desc: "We never ask for money, deposits, or processing fees in exchange for a job." },
              { icon: "📧", title: "Verify Our Email Domain",desc: "All legitimate communication comes from @shnoor.com only. Ignore Gmail, Yahoo or Hotmail addresses." },
              { icon: "📝", title: "Watch for Red Flags",   desc: "Poorly written offer letters, suspicious formatting, or urgent requests for personal/financial info." },
              { icon: "📱", title: "Unofficial Channels",   desc: "Beware of job offers via WhatsApp, Telegram, or social media claiming to represent SHNOOR." },
            ].map(b => (
              <div key={b.title} className="col-md-6 col-lg-3">
                <div className="scam-card">
                  <div className="scam-card-icon">{b.icon}</div>
                  <h5 style={{ color: "var(--navy)", fontWeight: 700, marginBottom: ".3rem" }}>{b.title}</h5>
                  <p style={{ color: "var(--muted)", fontSize: ".85rem", lineHeight: 1.6, margin: 0 }}>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            background: "#fdecea",
            border: "1.5px solid #e74c3c",
            borderRadius: "var(--radius)",
            padding: "1.25rem 1.5rem",
            marginTop: "2rem",
            display: "flex",
            gap: "1rem",
            alignItems: "flex-start"
          }}>
            <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>🚨</span>
            <p style={{ color: "#5a1a1a", lineHeight: 1.7, fontSize: ".9rem", margin: 0 }}>
              If you receive any communication — via email, phone, social media, or messaging apps — <strong style={{ color: "#c0392b" }}>claiming to represent SHNOOR International and requesting money</strong> for job opportunities, please treat it as a scam. Such activities are fraudulent and have no connection with our company. Report suspicious activity to <strong>info@shnoor.com</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* ── Current Job Openings ── */}
      <section style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="sec-label">Latest Openings</div>
            <h2 className="sec-title">Current <span>Opportunities</span></h2>
          </div>
          <div className="row g-4">
            {JOBS.map(j => (
              <div key={j.title} className="col-md-6">
                <div className="job-card">
                  <span className="job-tag">{j.tag}</span>
                  <h4 style={{ color: "var(--navy)", fontFamily: "'DM Serif Display',serif", marginBottom: ".5rem" }}>{j.title}</h4>
                  <div style={{ color: "var(--muted)", fontSize: ".8rem", marginBottom: ".75rem" }}>📍 {j.loc}</div>
                  <p style={{ color: "var(--muted)", fontSize: ".875rem", lineHeight: 1.7 }}>{j.desc}</p>
                  <button className="apply-btn">Apply Now →</button>
                </div>
              </div>
            ))}
          </div>

          <div className="open-application-box">
            <h3 style={{ color: "var(--navy)", marginBottom: "1rem" }}>Don't see the right role?</h3>
            <p style={{ color: "var(--muted)", maxWidth: 500, margin: "0 auto 1.5rem" }}>
              SHNOOR is always looking for exceptional talent. Send us your resume and tell us how you'd like to contribute.
            </p>
            <button className="btn-navy-lg">Submit Open Application →</button>
          </div>
        </div>
      </section>

    </div>
  );
}