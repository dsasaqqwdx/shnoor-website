
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", mobile: "", email: "", message: "" });
  const [ok, setOk] = useState(false);

  const handleSubmit = () => {
    setOk(true);
    setForm({ name: "", mobile: "", email: "", message: "" });
    setTimeout(() => setOk(false), 3500);
  };

  return (
    <div>

      <style>{`

        /* ═══════════════════════════════════════
           FORM INPUTS
        ═══════════════════════════════════════ */
        .cf-input {
          transition: border-color .2s ease, box-shadow .2s ease, transform .15s ease;
        }
        .cf-input:focus {
          transform: translateY(-1px);
          box-shadow: 0 4px 16px rgba(200,146,42,.18) !important;
          border-color: var(--gold) !important;
          outline: none;
        }
        .cf-input:hover:not(:focus) {
          border-color: rgba(200,146,42,.5) !important;
        }

        /* ═══════════════════════════════════════
           SUBMIT BUTTON
        ═══════════════════════════════════════ */
        .cf-btn {
          transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
        }
        .cf-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 22px rgba(11,31,58,.3);
          filter: brightness(1.06);
        }
        .cf-btn:active { transform: translateY(0); }

        /* ═══════════════════════════════════════
           CONTACT INFO CARDS
        ═══════════════════════════════════════ */
        .contact-info-card {
          background: var(--off);
          border-radius: var(--radius);
          padding: 2rem;
          height: 100%;
          transition: transform .25s ease, box-shadow .25s ease, background .25s ease;
          border-left: 3px solid transparent;
        }
        .contact-info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 36px rgba(11,31,58,.1);
          background: #fff;
          border-left-color: var(--gold);
        }
        .contact-info-icon {
          font-size: 2rem;
          margin-bottom: .75rem;
          display: inline-block;
          transition: transform .25s ease;
        }
        .contact-info-card:hover .contact-info-icon {
          transform: scale(1.2) rotate(-8deg);
        }
        .contact-info-card h5 {
          transition: color .2s ease;
        }
        .contact-info-card:hover h5 {
          color: var(--gold) !important;
        }

      `}</style>

      <div className="contact-hero">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=700&fit=crop"
          alt="Office"
        />
        <div className="container">
          {ok ? (
            <div style={{ textAlign: "center", color: "#fff" }}>
              <div style={{ fontSize: "4rem" }}>✅</div>
              <h2 style={{ fontFamily: "'DM Serif Display',serif", marginTop: "1rem" }}>Message Sent!</h2>
              <p style={{ color: "rgba(255,255,255,.7)" }}>We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <div className="contact-form-box mx-auto">
              <h3 style={{ color: "#fff", fontFamily: "'DM Serif Display',serif", marginBottom: "1.5rem", textAlign: "center" }}>
                Get in Touch
              </h3>

              <label className="cf-label">Name*</label>
              <input
                className="cf-input"
                placeholder="Your name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />

              <label className="cf-label">Mobile number*</label>
              <input
                className="cf-input"
                placeholder="Your mobile number"
                value={form.mobile}
                onChange={e => setForm({ ...form, mobile: e.target.value })}
              />

              <label className="cf-label">Your email*</label>
              <input
                className="cf-input"
                type="email"
                placeholder="Your email address"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />

              <label className="cf-label">Message*</label>
              <textarea
                className="cf-input"
                rows={4}
                placeholder="Enter your message"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                style={{ resize: "vertical" }}
              />

              <button className="cf-btn" onClick={handleSubmit}>SUBMIT</button>
            </div>
          )}
        </div>
      </div>

      <section style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="contact-info-card">
                <div className="contact-info-icon">📧</div>
                <h5 style={{ color: "var(--navy)", marginBottom: ".5rem" }}>Email Us</h5>
                <p style={{ color: "var(--muted)", fontSize: ".9rem", margin: 0 }}>
                  info@shnoor.com (General)<br />proc@shnoor.com (Sales)
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="contact-info-card">
                <div className="contact-info-icon">📍</div>
                <h5 style={{ color: "var(--navy)", marginBottom: ".5rem" }}>Head Office</h5>
                <p style={{ color: "var(--muted)", fontSize: ".9rem", margin: 0 }}>
                  Muscat, Oman<br />(Headquarters)
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="contact-info-card">
                <div className="contact-info-icon">🏢</div>
                <h5 style={{ color: "var(--navy)", marginBottom: ".5rem" }}>US Office</h5>
                <p style={{ color: "var(--muted)", fontSize: ".9rem", margin: 0 }}>
                  10009 Mount Tabor Road,<br />Odessa, Missouri, USA
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}