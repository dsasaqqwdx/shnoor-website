
import { SERVICES_LIST } from "../data";

const SERVICE_DETAILS = {
  "Cloud Management": {
    tagline: "Scalable. Secure. Always On.",
    overview: "SHNOOR International's Cloud Management practice helps enterprises design, migrate, and operate cloud environments that are built for performance and resilience. Whether you're moving from on-premise infrastructure or optimizing an existing multi-cloud setup, our architects deliver tailored solutions on AWS, Azure, and GCP.",
    highlights: [
      "Cloud readiness assessment & strategy",
      "Infrastructure migration with minimal downtime",
      "Cost optimization & FinOps practices",
      "24/7 monitoring, alerting & incident response",
      "Disaster recovery & backup automation",
      "Multi-cloud & hybrid architecture design",
    ],
    benefits: ["Reduce infrastructure costs by up to 40%", "99.99% uptime SLA-backed environments", "Faster time-to-market for your applications"],
  },
  "AI & Data Science Solutions": {
    tagline: "Turn data into decisions.",
    overview: "From raw datasets to actionable intelligence, SHNOOR's AI & Data Science team builds end-to-end solutions that drive measurable business outcomes. We work across industries — finance, healthcare, retail, and logistics — delivering models that are accurate, explainable, and production-ready.",
    highlights: [
      "Predictive analytics & forecasting models",
      "Natural Language Processing (NLP) solutions",
      "Computer vision & image recognition",
      "MLOps pipelines & model lifecycle management",
      "Business intelligence dashboards",
      "Generative AI integration & fine-tuning",
    ],
    benefits: ["Automate repetitive decision-making", "Surface insights buried in your data", "Accelerate R&D with AI-driven experimentation"],
  },
  "SAP Outsourcing & Support": {
    tagline: "Your SAP. Our expertise.",
    overview: "We provide end-to-end SAP services — from greenfield implementations to ongoing managed support. Our certified SAP consultants cover key modules including MM, SD, FI/CO, HCM, and more, ensuring your enterprise systems are always aligned with business needs.",
    highlights: [
      "SAP S/4HANA implementation & migration",
      "Module support: MM, SD, FI/CO, HCM, PP",
      "Custom ABAP development",
      "SAP BTP & integration services",
      "Post-go-live support & enhancement",
      "SAP training & change management",
    ],
    benefits: ["Faster SAP rollouts with certified experts", "Reduce total cost of ownership", "24/7 support coverage across time zones"],
  },
  "IT Consulting & Staffing": {
    tagline: "The right people. Right now.",
    overview: "Finding great technology talent is hard. SHNOOR makes it easy. We offer both strategic IT consulting and flexible staffing — placing vetted professionals in contract, contract-to-hire, or full-time roles across technology stacks and domains.",
    highlights: [
      "Tech talent sourcing & vetting",
      "Contract, C2H, and permanent placements",
      "Team augmentation for ongoing projects",
      "IT strategy & digital transformation consulting",
      "Vendor management & SOW-based delivery",
      "Cross-border placements (India, GCC, SEA)",
    ],
    benefits: ["Hire in as little as 2 weeks", "Access to pre-vetted senior talent pool", "Reduce recruitment overhead significantly"],
  },
  "Export Management Solutions": {
    tagline: "From India to the World — seamlessly.",
    overview: "SHNOOR International simplifies the complexity of international trade. We handle the full export lifecycle — from documentation and customs clearance to final-mile delivery — for businesses trading between India and the GCC region including UAE, Bahrain, Qatar, Oman and Malaysia.",
    highlights: [
      "Export documentation & compliance",
      "Customs clearance & HS code classification",
      "Freight forwarding & carrier negotiation",
      "Trade finance support",
      "DGFT & regulatory guidance",
      "Real-time shipment tracking",
    ],
    benefits: ["Reduce customs delays & penalties", "Single point of contact for all export needs", "Expertise in India–GCC trade corridors"],
  },
  "Logistics & Supply Chain": {
    tagline: "Moving goods. Powering commerce.",
    overview: "Our logistics and supply chain division ensures your goods move efficiently across borders. We specialize in dry container shipping, cross-border road freight, and warehouse coordination — keeping your supply chain lean and responsive.",
    highlights: [
      "Dry container booking & management",
      "Cross-border road freight (India–GCC)",
      "Warehouse & inventory coordination",
      "Last-mile delivery solutions",
      "Supply chain visibility dashboards",
      "Cold-chain & special cargo handling",
    ],
    benefits: ["End-to-end visibility across your supply chain", "Competitive freight rates through our carrier network", "Dedicated logistics coordinator for your account"],
  },
  "Background Verification": {
    tagline: "Trust, verified.",
    overview: "Protect your organization from costly hiring mistakes. SHNOOR's background verification service delivers fast, accurate, and compliant checks across employment history, education, criminal records, identity, and professional references — for candidates anywhere in India and the GCC.",
    highlights: [
      "Employment history verification",
      "Education & credential validation",
      "Criminal background checks",
      "Identity & address verification",
      "Professional reference checks",
      "Global database screening",
    ],
    benefits: ["Reports delivered in 2–5 business days", "GDPR & local regulation compliant", "Integrated API for HRMS/ATS platforms"],
  },
  "Health Care IT": {
    tagline: "Technology that cares.",
    overview: "SHNOOR's Healthcare IT division builds digital infrastructure for modern healthcare providers. From EHR implementations to telemedicine platforms and analytics dashboards, we help hospitals, clinics, and health systems deliver better patient outcomes through technology.",
    highlights: [
      "EHR/EMR implementation & integration",
      "Telemedicine & remote patient monitoring",
      "Healthcare data analytics & reporting",
      "HL7/FHIR interoperability",
      "HIPAA-compliant cloud environments",
      "Patient engagement mobile apps",
    ],
    benefits: ["Reduce administrative burden on clinical staff", "Improve patient engagement & outcomes", "Meet regulatory compliance with confidence"],
  },
  "Network Management": {
    tagline: "Always connected. Always secure.",
    overview: "Our network management team designs, deploys, and continuously monitors enterprise network infrastructure to ensure maximum uptime, security, and performance. From LAN/WAN design to SD-WAN and zero-trust security architectures, we keep your business connected.",
    highlights: [
      "Network design & architecture",
      "SD-WAN & MPLS implementation",
      "24/7 NOC monitoring & alerting",
      "Firewall, VPN & zero-trust security",
      "Wi-Fi design & optimization",
      "Network performance audits",
    ],
    benefits: ["Proactive issue detection before downtime occurs", "Reduce mean time to resolution (MTTR)", "Secure connectivity for remote & hybrid teams"],
  },
};

export default function ServiceDetailPage({ serviceIndex, setPage }) {
  const service = SERVICES_LIST[serviceIndex];
  if (!service) return null;

  const detail = SERVICE_DETAILS[service.title] || {};
  const highlights = detail.highlights || [];
  const benefits = detail.benefits || [];

  return (
    <div>

      <style>{`

        /* ═══════════════════════════════════════
           BACK BUTTON
        ═══════════════════════════════════════ */
        .back-btn {
          background: transparent;
          border: 1px solid rgba(255,255,255,.4);
          color: #fff;
          padding: 6px 18px;
          border-radius: 20px;
          cursor: pointer;
          font-family: sans-serif;
          font-size: .8rem;
          margin-bottom: 1.5rem;
          width: fit-content;
          transition: background .2s ease, border-color .2s ease, transform .2s ease;
          display: inline-block;
        }
        .back-btn:hover {
          background: rgba(255,255,255,.12);
          border-color: rgba(255,255,255,.8);
          transform: translateX(-3px);
        }

        /* ═══════════════════════════════════════
           BENEFIT ITEMS
        ═══════════════════════════════════════ */
        .benefit-item {
          display: flex;
          align-items: flex-start;
          gap: .75rem;
          margin-bottom: .75rem;
          transition: transform .2s ease;
          cursor: default;
        }
        .benefit-item:hover {
          transform: translateX(5px);
        }
        .benefit-item:hover .benefit-bullet {
          transform: scale(1.3) rotate(45deg);
        }
        .benefit-bullet {
          color: var(--gold);
          font-size: 1.1rem;
          flex-shrink: 0;
          margin-top: 1px;
          transition: transform .2s ease;
        }

        /* ═══════════════════════════════════════
           CAPABILITY / HIGHLIGHT ROWS
        ═══════════════════════════════════════ */
        .capability-row {
          background: var(--off);
          border-radius: 12px;
          padding: 1rem 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          border-left: 4px solid var(--navy);
          transition: transform .22s ease, box-shadow .22s ease, border-left-color .22s ease;
        }
        .capability-row:hover {
          transform: translateX(5px);
          box-shadow: 0 6px 20px rgba(11,31,58,.1);
          border-left-color: var(--gold);
        }
        .capability-num {
          color: var(--navy);
          font-weight: 700;
          font-family: sans-serif;
          font-size: .85rem;
          transition: color .2s ease;
        }
        .capability-row:hover .capability-num {
          color: var(--gold);
        }

        /* ═══════════════════════════════════════
           OTHER SERVICE CARDS
        ═══════════════════════════════════════ */
        .other-service-card {
          background: #fff;
          border-radius: 12px;
          padding: 1.25rem;
          cursor: pointer;
          border: 1px solid #e0e8f0;
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
        }
        .other-service-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 28px rgba(11,31,58,.12);
          border-color: var(--gold);
        }
        .other-service-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
          transition: transform .25s ease;
        }
        .other-service-card:hover .other-service-icon {
          transform: scale(1.2) rotate(-6deg);
        }
        .other-service-card h6 {
          transition: color .2s ease;
        }
        .other-service-card:hover h6 {
          color: var(--gold) !important;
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
          font-family: sans-serif;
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

      <div style={{ position: "relative", minHeight: 340, overflow: "hidden" }}>
        <img
          src={service.img}
          alt={service.title}
          style={{ width: "100%", height: 340, objectFit: "cover", display: "block", filter: "brightness(.45)" }}
        />
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "0 2rem", maxWidth: 900, margin: "0 auto", left: 0, right: 0
        }}>
          <button className="back-btn" onClick={() => setPage("services")}>
            ← Back to Services
          </button>
          <div style={{ fontSize: "2.5rem", marginBottom: ".5rem" }}>{service.icon}</div>
          <h1 style={{ color: "#fff", fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.8rem,4vw,3rem)", marginBottom: ".75rem" }}>
            {service.title}
          </h1>
          {detail.tagline && (
            <p style={{ color: "var(--gold)", fontFamily: "sans-serif", fontSize: "1.1rem", fontStyle: "italic" }}>
              {detail.tagline}
            </p>
          )}
        </div>
      </div>

      <section style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="row g-5">

            <div className="col-lg-6">
              <div className="sec-label">Overview</div>
              <h2 className="sec-title" style={{ fontSize: "clamp(1.4rem,3vw,2rem)", marginBottom: "1.25rem" }}>
                What We <span>Deliver</span>
              </h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, fontFamily: "sans-serif", fontSize: ".95rem" }}>
                {detail.overview || service.desc}
              </p>
              {benefits.length > 0 && (
                <div style={{ marginTop: "2rem" }}>
                  {benefits.map(b => (
                    <div key={b} className="benefit-item">
                      <span className="benefit-bullet">✦</span>
                      <span style={{ color: "var(--muted)", fontFamily: "sans-serif", fontSize: ".9rem", lineHeight: 1.6 }}>{b}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="col-lg-6">
              <div className="sec-label">Capabilities</div>
              <h2 className="sec-title" style={{ fontSize: "clamp(1.4rem,3vw,2rem)", marginBottom: "1.25rem" }}>
                What's <span>Included</span>
              </h2>
              <div style={{ display: "grid", gap: "1rem" }}>
                {highlights.map((h, i) => (
                  <div key={i} className="capability-row">
                    <span className="capability-num">{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ color: "var(--muted)", fontFamily: "sans-serif", fontSize: ".9rem", lineHeight: 1.5 }}>{h}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <div style={{ background: "var(--off)", padding: "4rem 0" }}>
        <div className="container">
          <div className="text-center mb-4">
            <div className="sec-label">Explore More</div>
            <h3 className="sec-title" style={{ fontSize: "1.6rem" }}>Other <span>Services</span></h3>
          </div>
          <div className="row g-3">
            {SERVICES_LIST.filter((_, i) => i !== serviceIndex).slice(0, 3).map(s => {
              const originalIndex = SERVICES_LIST.indexOf(s);
              return (
                <div key={s.title} className="col-md-4">
                  <div
                    className="other-service-card"
                    onClick={() => setPage(`service-${originalIndex}`)}
                  >
                    <span className="other-service-icon">{s.icon}</span>
                    <div>
                      <h6 style={{ color: "var(--navy)", fontFamily: "sans-serif", fontWeight: 700, marginBottom: ".3rem", fontSize: ".9rem" }}>{s.title}</h6>
                      <p style={{ color: "var(--muted)", fontFamily: "sans-serif", fontSize: ".8rem", lineHeight: 1.5, margin: 0 }}>{s.desc.slice(0, 80)}…</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ background: "var(--navy)", padding: "4rem 0" }}>
        <div className="container text-center">
          <h2 style={{ color: "#fff", fontFamily: "'DM Serif Display',serif", marginBottom: "1rem" }}>
            Interested in {service.title}?
          </h2>
          <p style={{ color: "rgba(255,255,255,.6)", maxWidth: 460, margin: "0 auto 2rem", fontFamily: "sans-serif" }}>
            Let's discuss how we can tailor this solution for your business needs.
          </p>
          <button className="btn-gold-lg" onClick={() => setPage("contact")}>
            Get in Touch →
          </button>
        </div>
      </div>

    </div>
  );
}