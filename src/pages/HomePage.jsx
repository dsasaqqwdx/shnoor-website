
// import { useState } from "react";
// import { SERVICES_LIST, TESTIMONIALS, BLOGS } from "../data";

// export default function HomePage({ setPage }) {
//   const [tIdx, setTIdx] = useState(0);

//   return (
//     <div>

//       <style>{`

       

//         .btn-gold {
//           background: var(--gold);
//           color: var(--navy);
//           border: none;
//           padding: 12px 32px;
//           border-radius: 10px;
//           font-weight: 700;
//           cursor: pointer;
//           font-family: 'DM Sans', sans-serif;
//           transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
//           display: inline-block;
//         }
//         .btn-gold:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 20px rgba(200,146,42,.45);
//           filter: brightness(1.08);
//         }
//         .btn-gold:active { transform: translateY(0); }

//         .btn-navy {
//           background: var(--navy);
//           color: #fff;
//           border: none;
//           padding: 12px 32px;
//           border-radius: 10px;
//           font-weight: 600;
//           cursor: pointer;
//           font-family: 'DM Sans', sans-serif;
//           transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
//           display: inline-block;
//         }
//         .btn-navy:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 6px 20px rgba(11,31,58,.35);
//           background: #122647;
//         }
//         .btn-navy:active { transform: translateY(0); }

//         .btn-outline-white {
//           background: transparent;
//           color: #fff;
//           border: 2px solid rgba(255,255,255,.5);
//           padding: 12px 32px;
//           border-radius: 10px;
//           font-weight: 600;
//           cursor: pointer;
//           font-family: 'DM Sans', sans-serif;
//           transition: border-color .2s ease, background .2s ease, transform .2s ease;
//           display: inline-block;
//         }
//         .btn-outline-white:hover {
//           border-color: rgba(255,255,255,.95);
//           background: rgba(255,255,255,.1);
//           transform: translateY(-2px);
//         }
//         .btn-outline-white:active { transform: translateY(0); }

//         .btn-text-gold {
//           background: none;
//           border: none;
//           color: var(--gold);
//           font-weight: 700;
//           cursor: pointer;
//           font-size: .85rem;
//           padding: 0;
//           font-family: 'DM Sans', sans-serif;
//           transition: letter-spacing .2s ease, opacity .2s ease;
//           display: inline-block;
//         }
//         .btn-text-gold:hover {
//           letter-spacing: .04em;
//           opacity: .8;
//         }

//         @media (max-width: 400px) {
//           .hero-btn-group {
//             flex-direction: column !important;
//             align-items: center;
//           }
//           .hero-btn-group .btn-gold,
//           .hero-btn-group .btn-outline-white {
//             width: 100%;
//             max-width: 220px;
//             text-align: center;
//           }
//         }

//         .about-img-wrap {
//           position: relative;
//           transition: transform .35s ease;
//         }
//         .about-img-wrap:hover { transform: translateY(-6px); }
//         .about-img-wrap img {
//           transition: box-shadow .35s ease;
//         }
//         .about-img-wrap:hover img {
//           box-shadow: 0 30px 64px rgba(11,31,58,.22) !important;
//         }
//         .about-badge {
//           position: absolute;
//           bottom: -16px;
//           left: -16px;
//           background: var(--gold);
//           color: var(--navy);
//           padding: 14px 20px;
//           border-radius: 12px;
//           font-weight: 900;
//           font-size: 1.2rem;
//           box-shadow: 0 8px 24px rgba(200,146,42,.4);
//           transition: transform .25s ease, box-shadow .25s ease;
//         }
//         .about-img-wrap:hover .about-badge {
//           transform: scale(1.06);
//           box-shadow: 0 12px 32px rgba(200,146,42,.55);
//         }

//         .stat-item {
//           cursor: default;
//           transition: transform .25s ease;
//           padding: 0.5rem;
//           border-radius: 10px;
//         }
//         .stat-item:hover { transform: translateY(-5px); }
//         .stat-item:hover .stat-num {
//           text-shadow: 0 2px 14px rgba(200,146,42,.45);
//         }
//         @media (max-width: 576px) {
//           .stat-num { font-size: 2rem !important; }
//         }

//         .vision-img-wrap { overflow: hidden; border-radius: var(--radius); }
//         .vision-img-wrap img {
//           width: 100%;
//           border-radius: var(--radius);
//           box-shadow: 0 20px 50px rgba(11,31,58,.12);
//           transition: transform .4s ease, box-shadow .4s ease;
//           display: block;
//         }
//         .vision-img-wrap:hover img {
//           transform: scale(1.03);
//           box-shadow: 0 28px 60px rgba(11,31,58,.2);
//         }

//         .vision-badge {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           margin-bottom: 1rem;
//           transition: transform .2s ease;
//           cursor: default;
//         }
//         .vision-badge:hover { transform: translateX(5px); }
//         .vision-badge-icon {
//           width: 48px;
//           height: 48px;
//           border-radius: 50%;
//           background: var(--gold);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 1.1rem;
//           flex-shrink: 0;
//           transition: transform .25s ease, box-shadow .25s ease;
//         }
//         .vision-badge:hover .vision-badge-icon {
//           transform: rotate(15deg) scale(1.12);
//           box-shadow: 0 4px 16px rgba(200,146,42,.5);
//         }

//         .srv-card {
//           transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
//         }
//         .srv-card:hover {
//           transform: translateY(-7px);
//           box-shadow: 0 18px 44px rgba(11,31,58,.13);
//           border-color: var(--gold) !important;
//         }
//         .srv-icon {
//           transition: transform .3s ease;
//           display: inline-block;
//         }
//         .srv-card:hover .srv-icon {
//           transform: scale(1.2) rotate(-6deg);
//         }

//         .testi-dot {
//           transition: transform .2s ease, background .2s ease;
//           cursor: pointer;
//         }
//         .testi-dot:hover { transform: scale(1.5); }
//         .testi-avatar {
//           transition: transform .25s ease, box-shadow .25s ease;
//           cursor: default;
//         }
//         .testi-avatar:hover {
//           transform: scale(1.08);
//           box-shadow: 0 4px 18px rgba(200,146,42,.45);
//         }

//         .blog-card {
//           overflow: hidden;
//           transition: transform .3s ease, box-shadow .3s ease;
//         }
//         .blog-card:hover {
//           transform: translateY(-7px);
//           box-shadow: 0 18px 44px rgba(11,31,58,.15);
//         }
//         .blog-card img {
//           transition: transform .45s ease;
//         }
//         .blog-card:hover img {
//           transform: scale(1.06);
//         }

//         .pagination-btn {
//           transition: transform .18s ease, background .2s ease, color .2s ease, box-shadow .2s ease;
//         }
//         .pagination-btn:hover:not(.active) {
//           transform: translateY(-3px);
//           background: var(--navy) !important;
//           color: #fff !important;
//           box-shadow: 0 4px 12px rgba(11,31,58,.2);
//         }
//         .pagination-btn:active { transform: translateY(0); }

//         .portal-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
//           gap: 1rem;
//           max-width: 920px;
//           margin: 0 auto;
//         }
//         @media (max-width: 480px) {
//           .portal-grid { grid-template-columns: 1fr; }
//         }
//         .portal-card {
//           display: flex;
//           align-items: center;
//           gap: 14px;
//           background: rgba(255,255,255,.07);
//           border: 1px solid rgba(200,146,42,.3);
//           border-radius: 14px;
//           padding: 1.25rem 1.5rem;
//           color: #fff;
//           text-decoration: none;
//           transition: transform .25s ease, background .25s ease, border-color .25s ease, box-shadow .25s ease;
//         }
//         .portal-card:hover {
//           transform: translateY(-5px);
//           background: rgba(200,146,42,.18);
//           border-color: rgba(200,146,42,.85);
//           box-shadow: 0 10px 32px rgba(200,146,42,.28);
//           color: #fff;
//           text-decoration: none;
//         }
//         .portal-card:active { transform: translateY(-1px); }
//         .portal-icon {
//           font-size: 1.8rem;
//           flex-shrink: 0;
//           transition: transform .25s ease;
//         }
//         .portal-card:hover .portal-icon {
//           transform: scale(1.15) rotate(-6deg);
//         }
//         .portal-arrow {
//           margin-left: auto;
//           color: var(--gold);
//           font-size: 1.2rem;
//           flex-shrink: 0;
//           transition: transform .25s ease;
//         }
//         .portal-card:hover .portal-arrow {
//           transform: translateX(6px);
//         }

//       `}</style>

//       <div className="hero-banner" style={{ minHeight: 480 }}>
//         <img
//           src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=700&fit=crop"
//           alt="Modern corporate buildings"
//         />
//         <div className="hero-banner-content">
//           <h1>Bridging Innovation and Trade with Expert IT Solutions and Global Reach</h1>
//           <p>Muscat, Oman · UAE · India · Bahrain · Qatar · Malaysia</p>
//           <div className="d-flex gap-3 justify-content-center mt-4 flex-wrap hero-btn-group">
//             <button className="btn-gold" onClick={() => setPage("about")}>About Us</button>
//             <button className="btn-outline-white" onClick={() => setPage("contact")}>Contact Us</button>
//           </div>
//         </div>
//       </div>

//       <section style={{ padding: "5rem 0", background: "var(--white)" }}>
//         <div className="container">
//           <div className="row align-items-center g-5">
//             <div className="col-lg-7">
//               <div className="sec-label">Who We Are</div>
//               <h2 className="sec-title mb-4">SHNOOR INTERNATIONAL LLC</h2>
//               <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1rem" }}>
//                 SHNOOR INTERNATIONAL LLC has been formed to work progressively in the field of various IT needs focusing primarily on IT Consulting &amp; Staffing, IT Product Development, Application Designing &amp; Development, SAP Outsourcing, Import &amp; Exports of various products from India to United Arab Emirates, Bahrain, Qatar, Oman &amp; Malaysia.
//               </p>
//               <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1rem" }}>
//                 We deal reasonably with producers, farmers, wholesalers, importers, and other stakeholders to establish a strong global presence in international trade right away. Being an import export company, our final aspiration is to close the gap in the foreign market between buyers and sellers.
//               </p>
//               <p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
//                 Headquartered in <strong style={{ color: "var(--navy)" }}>MUSCAT - Oman</strong>, beyond technology, we also specialize in import and export of quality products from India to the UAE, Bahrain, Qatar, Oman, and Malaysia.
//               </p>
//               <button className="btn-navy" onClick={() => setPage("about")} style={{ marginTop: "1.5rem" }}>
//                 Learn More →
//               </button>
//             </div>
//             <div className="col-lg-5">
//               <div className="about-img-wrap">
//                 <img
//                   src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=440&fit=crop"
//                   alt="Business team"
//                   style={{ width: "100%", borderRadius: "var(--radius)", boxShadow: "0 20px 50px rgba(11,31,58,.15)" }}
//                 />
//                 <div className="about-badge">
//                   100+ Clients<br /><span style={{ fontSize: ".7rem", fontWeight: 600, opacity: .8 }}>WORLDWIDE</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <div className="stat-band">
//         <div className="container">
//           <div className="row text-center gy-4">
//             {[["100+", "Happy Clients"], ["6", "Countries Served"], ["8+", "IT Services"], ["500+", "Projects Done"]].map(([v, l]) => (
//               <div key={l} className="col-6 col-md-3">
//                 <div className="stat-item">
//                   <div className="stat-num">{v}</div>
//                   <div className="stat-lbl">{l}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <section style={{ padding: "5rem 0", background: "var(--off)" }}>
//         <div className="container">
//           <div className="row align-items-center g-5">
//             <div className="col-lg-5">
//               <div className="vision-img-wrap">
//                 <img
//                   src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=500&fit=crop"
//                   alt="Leadership"
//                 />
//               </div>
//             </div>
//             <div className="col-lg-7">
//               <div className="sec-label">Our Vision</div>
//               <h2 className="sec-title mb-4">Predict the Future<br />with <span>SHNOOR</span></h2>
//               <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1.5rem" }}>
//                 Our team combines industry expertise with innovative thinking to deliver solutions that are tailored, scalable, and future-ready. Whether you're seeking end-to-end product development, specialized IT talent, or application design that blends functionality with creativity—SHNOOR International is here to help you achieve success.
//               </p>
//               <div className="vision-badge">
//                 <div className="vision-badge-icon">⭐</div>
//                 <span style={{ color: "var(--muted)", fontSize: ".9rem" }}>
//                   Top rated by <strong style={{ color: "var(--navy)" }}>100+ clients</strong> across 6 countries
//                 </span>
//               </div>
//               <button className="btn-gold" onClick={() => setPage("about")}>Learn More →</button>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section style={{ padding: "5rem 0" }}>
//         <div className="container">
//           <div className="text-center mb-5">
//             <div className="sec-label">What We Do</div>
//             <h2 className="sec-title">Connecting Technology &amp; Trade <span>Together</span></h2>
//           </div>
//           <div className="row g-4">
//             {SERVICES_LIST.slice(0, 6).map((s, i) => (
//               <div key={s.title} className="col-md-6 col-lg-4">
//                 <div className="srv-card">
//                   <div className="srv-icon">{s.icon}</div>
//                   <h5>{s.title}</h5>
//                   <p>{s.desc}</p>
//                   <button
//                     className="btn-text-gold"
//                     onClick={() => setPage(`service-${i}`)}
//                     style={{ marginTop: "1rem" }}
//                   >
//                     Learn more →
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div className="text-center mt-4">
//             <button className="btn-navy" onClick={() => setPage("services")} style={{ padding: "12px 36px" }}>
//               View All Services
//             </button>
//           </div>
//         </div>
//       </section>

//       <div className="testi-band">
//         <div className="container">
//           <div className="text-center mb-4">
//             <div className="sec-label" style={{ color: "var(--gold2)" }}>Client Stories</div>
//             <h2 style={{ color: "#fff", fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.6rem,3vw,2.4rem)" }}>
//               What Our Clients Say
//             </h2>
//           </div>
//           <div key={tIdx}>
//             <div style={{ color: "var(--gold)", textAlign: "center", fontSize: "1.3rem", marginBottom: "1.5rem" }}>
//               {"★".repeat(TESTIMONIALS[tIdx].stars)}
//             </div>
//             <p className="testi-quote">"{TESTIMONIALS[tIdx].text}"</p>
//             <div style={{ textAlign: "center", marginTop: "2rem" }}>
//               {TESTIMONIALS[tIdx].img ? (
//                 <img
//                   src={TESTIMONIALS[tIdx].img}
//                   alt={TESTIMONIALS[tIdx].name}
//                   style={{
//                     width: 72, height: 72, borderRadius: "50%", objectFit: "cover",
//                     border: "3px solid var(--gold)", margin: "0 auto 0.75rem", display: "block",
//                     transition: "transform .25s ease, box-shadow .25s ease", cursor: "default",
//                   }}
//                   onMouseEnter={e => {
//                     e.currentTarget.style.transform = "scale(1.1)";
//                     e.currentTarget.style.boxShadow = "0 4px 18px rgba(200,146,42,.45)";
//                   }}
//                   onMouseLeave={e => {
//                     e.currentTarget.style.transform = "scale(1)";
//                     e.currentTarget.style.boxShadow = "none";
//                   }}
//                   onError={e => { e.currentTarget.style.display = "none"; }}
//                 />
//               ) : (
//                 <div className="testi-avatar">{TESTIMONIALS[tIdx].init}</div>
//               )}
//               <div style={{ color: "#fff", fontWeight: 600 }}>{TESTIMONIALS[tIdx].name}</div>
//               <div style={{ color: "rgba(255,255,255,.5)", fontSize: ".82rem" }}>{TESTIMONIALS[tIdx].role}</div>
//             </div>
//           </div>
//           <div className="testi-dots">
//             {TESTIMONIALS.map((_, i) => (
//               <div
//                 key={i}
//                 className={`testi-dot ${i === tIdx ? "on" : ""}`}
//                 onClick={() => setTIdx(i)}
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       <section style={{ padding: "5rem 0", background: "var(--off)" }}>
//         <div className="container">
//           <div className="text-center mb-5">
//             <div className="sec-label">Latest Insights</div>
//             <h2 className="sec-title">News &amp; <span>Articles</span></h2>
//           </div>
//           <div className="row g-4">
//             {BLOGS.map(b => (
//               <div key={b.title} className="col-md-4">
//                 <div className="blog-card">
//                   <img src={b.img} alt={b.title} />
//                   <div className="blog-card-body">
//                     <h6>{b.title}</h6>
//                     <p className="blog-date">{b.date}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div className="d-flex justify-content-center gap-2 mt-4">
//             {[1, 2, 3, 4, 5].map(n => (
//               <button key={n} className={`pagination-btn ${n === 1 ? "active" : ""}`}>{n}</button>
//             ))}
//             <button className="pagination-btn">›</button>
//           </div>
//         </div>
//       </section>

//       <section style={{ padding: "3.5rem 0", background: "var(--navy)" }}>
//         <div className="container">
//           <div className="text-center mb-4">
//             <div className="sec-label" style={{ color: "var(--gold2)" }}>Our Platforms</div>
//             <h2 style={{ color: "#fff", fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.4rem,3vw,2rem)" }}>
//               Visit Our <span style={{ color: "var(--gold)" }}>Portals</span>
//             </h2>
//           </div>
//           <div className="portal-grid">
//             {[
//               { icon: "🎓", label: "LMS Portal",        sub: "lms.shnoor.com",        href: "https://lms.shnoor.com/" },
//               { icon: "👥", label: "HRM Portal",        sub: "hrm.shnoor.com",        href: "https://hrm.shnoor.com/" },
//               { icon: "📝", label: "Assessment Portal", sub: "assessment.shnoor.com", href: "https://lms.shnoor.com/" },
//               { icon: "🧾", label: "Invoice Portal",    sub: "invoice.shnoor.com",    href: "https://www.invoicecloud.in/" },
//             ].map(p => (
//               <a key={p.label} href={p.href} target="_blank" rel="noreferrer" className="portal-card">
//                 <span className="portal-icon">{p.icon}</span>
//                 <div>
//                   <div style={{ fontWeight: 700, fontSize: "1rem" }}>{p.label}</div>
//                   <div style={{ fontSize: ".78rem", color: "rgba(255,255,255,.5)", marginTop: 2 }}>{p.sub}</div>
//                 </div>
//                 <span className="portal-arrow">→</span>
//               </a>
//             ))}
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }
import { useState } from "react";
import { SERVICES_LIST, TESTIMONIALS, BLOGS } from "../data";

const ALL_BLOGS = [
  ...BLOGS,
  {
    title: "How SAP Outsourcing Is Transforming Mid-Size Enterprises",
    date: "April 18, 2026",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=340&fit=crop",
  },
  {
    title: "Top 5 IT Staffing Trends to Watch in 2026",
    date: "April 12, 2026",
    img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=340&fit=crop",
  },
  {
    title: "India to GCC Export Opportunities: A 2026 Overview",
    date: "April 5, 2026",
    img: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600&h=340&fit=crop",
  },
  {
    title: "Building Scalable Applications with Modern Cloud Architecture",
    date: "March 29, 2026",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=340&fit=crop",
  },
  {
    title: "The Rise of AI-Driven Logistics in the Middle East",
    date: "March 22, 2026",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=340&fit=crop",
  },
  {
    title: "Why Oman Is Becoming a Hub for IT Consulting",
    date: "March 15, 2026",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=340&fit=crop",
  },
  {
    title: "Application Design Trends Shaping 2026",
    date: "March 8, 2026",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=340&fit=crop",
  },
  {
    title: "Cross-Border Trade: Bridging India and Malaysia",
    date: "March 1, 2026",
    img: "https://images.unsplash.com/photo-1533073526757-2c8ca1df9f1c?w=600&h=340&fit=crop",
  },
  {
    title: "Digital Transformation for SMEs in the Gulf Region",
    date: "February 22, 2026",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=340&fit=crop",
  },
  {
    title: "Cybersecurity Best Practices for Export Companies",
    date: "February 14, 2026",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=340&fit=crop",
  },
  {
    title: "Understanding Bahrain's Import Regulations in 2026",
    date: "February 7, 2026",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=340&fit=crop",
  },
];

const BLOGS_PER_PAGE = 3;
const TOTAL_PAGES = Math.ceil(ALL_BLOGS.length / BLOGS_PER_PAGE);

export default function HomePage({ setPage }) {
  const [tIdx, setTIdx] = useState(0);
  const [blogPage, setBlogPage] = useState(1);

  const pagedBlogs = ALL_BLOGS.slice(
    (blogPage - 1) * BLOGS_PER_PAGE,
    blogPage * BLOGS_PER_PAGE
  );

  return (
    <div>
      <style>{`
        .btn-gold {
          background: var(--gold);
          color: var(--navy);
          border: none;
          padding: 12px 32px;
          border-radius: 10px;
          font-weight: 700;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;
          display: inline-block;
        }
        .btn-gold:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(200,146,42,.45);
          filter: brightness(1.08);
        }
        .btn-gold:active { transform: translateY(0); }

        .btn-navy {
          background: var(--navy);
          color: #fff;
          border: none;
          padding: 12px 32px;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
          display: inline-block;
        }
        .btn-navy:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(11,31,58,.35);
          background: #122647;
        }
        .btn-navy:active { transform: translateY(0); }

        .btn-outline-white {
          background: transparent;
          color: #fff;
          border: 2px solid rgba(255,255,255,.5);
          padding: 12px 32px;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: border-color .2s ease, background .2s ease, transform .2s ease;
          display: inline-block;
        }
        .btn-outline-white:hover {
          border-color: rgba(255,255,255,.95);
          background: rgba(255,255,255,.1);
          transform: translateY(-2px);
        }
        .btn-outline-white:active { transform: translateY(0); }

        .btn-text-gold {
          background: none;
          border: none;
          color: var(--gold);
          font-weight: 700;
          cursor: pointer;
          font-size: .85rem;
          padding: 0;
          font-family: 'DM Sans', sans-serif;
          transition: letter-spacing .2s ease, opacity .2s ease;
          display: inline-block;
        }
        .btn-text-gold:hover {
          letter-spacing: .04em;
          opacity: .8;
        }

        @media (max-width: 400px) {
          .hero-btn-group {
            flex-direction: column !important;
            align-items: center;
          }
          .hero-btn-group .btn-gold,
          .hero-btn-group .btn-outline-white {
            width: 100%;
            max-width: 220px;
            text-align: center;
          }
        }

        .about-img-wrap {
          position: relative;
          transition: transform .35s ease;
        }
        .about-img-wrap:hover { transform: translateY(-6px); }
        .about-img-wrap img {
          transition: box-shadow .35s ease;
        }
        .about-img-wrap:hover img {
          box-shadow: 0 30px 64px rgba(11,31,58,.22) !important;
        }
        .about-badge {
          position: absolute;
          bottom: -16px;
          left: -16px;
          background: var(--gold);
          color: var(--navy);
          padding: 14px 20px;
          border-radius: 12px;
          font-weight: 900;
          font-size: 1.2rem;
          box-shadow: 0 8px 24px rgba(200,146,42,.4);
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .about-img-wrap:hover .about-badge {
          transform: scale(1.06);
          box-shadow: 0 12px 32px rgba(200,146,42,.55);
        }

        .stat-item {
          cursor: default;
          transition: transform .25s ease;
          padding: 0.5rem;
          border-radius: 10px;
        }
        .stat-item:hover { transform: translateY(-5px); }
        .stat-item:hover .stat-num {
          text-shadow: 0 2px 14px rgba(200,146,42,.45);
        }
        @media (max-width: 576px) {
          .stat-num { font-size: 2rem !important; }
        }

        .vision-img-wrap { overflow: hidden; border-radius: var(--radius); }
        .vision-img-wrap img {
          width: 100%;
          border-radius: var(--radius);
          box-shadow: 0 20px 50px rgba(11,31,58,.12);
          transition: transform .4s ease, box-shadow .4s ease;
          display: block;
        }
        .vision-img-wrap:hover img {
          transform: scale(1.03);
          box-shadow: 0 28px 60px rgba(11,31,58,.2);
        }

        .vision-badge {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 1rem;
          transition: transform .2s ease;
          cursor: default;
        }
        .vision-badge:hover { transform: translateX(5px); }
        .vision-badge-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          flex-shrink: 0;
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .vision-badge:hover .vision-badge-icon {
          transform: rotate(15deg) scale(1.12);
          box-shadow: 0 4px 16px rgba(200,146,42,.5);
        }

        .srv-card {
          transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
        }
        .srv-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 18px 44px rgba(11,31,58,.13);
          border-color: var(--gold) !important;
        }
        .srv-icon {
          transition: transform .3s ease;
          display: inline-block;
        }
        .srv-card:hover .srv-icon {
          transform: scale(1.2) rotate(-6deg);
        }

        .testi-dot {
          transition: transform .2s ease, background .2s ease;
          cursor: pointer;
        }
        .testi-dot:hover { transform: scale(1.5); }
        .testi-avatar {
          transition: transform .25s ease, box-shadow .25s ease;
          cursor: default;
        }
        .testi-avatar:hover {
          transform: scale(1.08);
          box-shadow: 0 4px 18px rgba(200,146,42,.45);
        }

        .blog-card {
          overflow: hidden;
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .blog-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 18px 44px rgba(11,31,58,.15);
        }
        .blog-card img {
          transition: transform .45s ease;
        }
        .blog-card:hover img {
          transform: scale(1.06);
        }

        .pagination-btn {
          transition: transform .18s ease, background .2s ease, color .2s ease, box-shadow .2s ease;
        }
        .pagination-btn:hover:not(.active) {
          transform: translateY(-3px);
          background: var(--navy) !important;
          color: #fff !important;
          box-shadow: 0 4px 12px rgba(11,31,58,.2);
        }
        .pagination-btn:active { transform: translateY(0); }

        .portal-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1rem;
          max-width: 920px;
          margin: 0 auto;
        }
        @media (max-width: 480px) {
          .portal-grid { grid-template-columns: 1fr; }
        }
        .portal-card {
          display: flex;
          align-items: center;
          gap: 14px;
          background: rgba(255,255,255,.07);
          border: 1px solid rgba(200,146,42,.3);
          border-radius: 14px;
          padding: 1.25rem 1.5rem;
          color: #fff;
          text-decoration: none;
          transition: transform .25s ease, background .25s ease, border-color .25s ease, box-shadow .25s ease;
        }
        .portal-card:hover {
          transform: translateY(-5px);
          background: rgba(200,146,42,.18);
          border-color: rgba(200,146,42,.85);
          box-shadow: 0 10px 32px rgba(200,146,42,.28);
          color: #fff;
          text-decoration: none;
        }
        .portal-card:active { transform: translateY(-1px); }
        .portal-icon {
          font-size: 1.8rem;
          flex-shrink: 0;
          transition: transform .25s ease;
        }
        .portal-card:hover .portal-icon {
          transform: scale(1.15) rotate(-6deg);
        }
        .portal-arrow {
          margin-left: auto;
          color: var(--gold);
          font-size: 1.2rem;
          flex-shrink: 0;
          transition: transform .25s ease;
        }
        .portal-card:hover .portal-arrow {
          transform: translateX(6px);
        }
      `}</style>

      <div className="hero-banner" style={{ minHeight: 480 }}>
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=700&fit=crop"
          alt="Modern corporate buildings"
        />
        <div className="hero-banner-content">
          <h1>Bridging Innovation and Trade with Expert IT Solutions and Global Reach</h1>
          <p>Muscat, Oman · UAE · India · Bahrain · Qatar · Malaysia</p>
          <div className="d-flex gap-3 justify-content-center mt-4 flex-wrap hero-btn-group">
            <button className="btn-gold" onClick={() => setPage("about")}>About Us</button>
            <button className="btn-outline-white" onClick={() => setPage("contact")}>Contact Us</button>
          </div>
        </div>
      </div>

      <section style={{ padding: "5rem 0", background: "var(--white)" }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="sec-label">Who We Are</div>
              <h2 className="sec-title mb-4">SHNOOR INTERNATIONAL LLC</h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1rem" }}>
                SHNOOR INTERNATIONAL LLC has been formed to work progressively in the field of various IT needs focusing primarily on IT Consulting &amp; Staffing, IT Product Development, Application Designing &amp; Development, SAP Outsourcing, Import &amp; Exports of various products from India to United Arab Emirates, Bahrain, Qatar, Oman &amp; Malaysia.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1rem" }}>
                We deal reasonably with producers, farmers, wholesalers, importers, and other stakeholders to establish a strong global presence in international trade right away. Being an import export company, our final aspiration is to close the gap in the foreign market between buyers and sellers.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
                Headquartered in <strong style={{ color: "var(--navy)" }}>MUSCAT - Oman</strong>, beyond technology, we also specialize in import and export of quality products from India to the UAE, Bahrain, Qatar, Oman, and Malaysia.
              </p>
              <button className="btn-navy" onClick={() => setPage("about")} style={{ marginTop: "1.5rem" }}>
                Learn More →
              </button>
            </div>
            <div className="col-lg-5">
              <div className="about-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=440&fit=crop"
                  alt="Business team"
                  style={{ width: "100%", borderRadius: "var(--radius)", boxShadow: "0 20px 50px rgba(11,31,58,.15)" }}
                />
                <div className="about-badge">
                  100+ Clients<br /><span style={{ fontSize: ".7rem", fontWeight: 600, opacity: .8 }}>WORLDWIDE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="stat-band">
        <div className="container">
          <div className="row text-center gy-4">
            {[["100+", "Happy Clients"], ["6", "Countries Served"], ["8+", "IT Services"], ["500+", "Projects Done"]].map(([v, l]) => (
              <div key={l} className="col-6 col-md-3">
                <div className="stat-item">
                  <div className="stat-num">{v}</div>
                  <div className="stat-lbl">{l}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section style={{ padding: "5rem 0", background: "var(--off)" }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <div className="vision-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=500&fit=crop"
                  alt="Leadership"
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="sec-label">Our Vision</div>
              <h2 className="sec-title mb-4">Predict the Future<br />with <span>SHNOOR</span></h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1.5rem" }}>
                Our team combines industry expertise with innovative thinking to deliver solutions that are tailored, scalable, and future-ready. Whether you're seeking end-to-end product development, specialized IT talent, or application design that blends functionality with creativity—SHNOOR International is here to help you achieve success.
              </p>
              <div className="vision-badge">
                <div className="vision-badge-icon">⭐</div>
                <span style={{ color: "var(--muted)", fontSize: ".9rem" }}>
                  Top rated by <strong style={{ color: "var(--navy)" }}>100+ clients</strong> across 6 countries
                </span>
              </div>
              <button className="btn-gold" onClick={() => setPage("about")}>Learn More →</button>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="sec-label">What We Do</div>
            <h2 className="sec-title">Connecting Technology &amp; Trade <span>Together</span></h2>
          </div>
          <div className="row g-4">
            {SERVICES_LIST.slice(0, 6).map((s, i) => (
              <div key={s.title} className="col-md-6 col-lg-4">
                <div className="srv-card">
                  <div className="srv-icon">{s.icon}</div>
                  <h5>{s.title}</h5>
                  <p>{s.desc}</p>
                  <button
                    className="btn-text-gold"
                    onClick={() => setPage(`service-${i}`)}
                    style={{ marginTop: "1rem" }}
                  >
                    Learn more →
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button className="btn-navy" onClick={() => setPage("services")} style={{ padding: "12px 36px" }}>
              View All Services
            </button>
          </div>
        </div>
      </section>

      <div className="testi-band">
        <div className="container">
          <div className="text-center mb-4">
            <div className="sec-label" style={{ color: "var(--gold2)" }}>Client Stories</div>
            <h2 style={{ color: "#fff", fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.6rem,3vw,2.4rem)" }}>
              What Our Clients Say
            </h2>
          </div>
          <div key={tIdx}>
            <div style={{ color: "var(--gold)", textAlign: "center", fontSize: "1.3rem", marginBottom: "1.5rem" }}>
              {"★".repeat(TESTIMONIALS[tIdx].stars)}
            </div>
            <p className="testi-quote">"{TESTIMONIALS[tIdx].text}"</p>
            <div style={{ textAlign: "center", marginTop: "2rem" }}>
              {TESTIMONIALS[tIdx].img ? (
                <img
                  src={TESTIMONIALS[tIdx].img}
                  alt={TESTIMONIALS[tIdx].name}
                  style={{
                    width: 72, height: 72, borderRadius: "50%", objectFit: "cover",
                    border: "3px solid var(--gold)", margin: "0 auto 0.75rem", display: "block",
                    transition: "transform .25s ease, box-shadow .25s ease", cursor: "default",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = "scale(1.1)";
                    e.currentTarget.style.boxShadow = "0 4px 18px rgba(200,146,42,.45)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  onError={e => { e.currentTarget.style.display = "none"; }}
                />
              ) : (
                <div className="testi-avatar">{TESTIMONIALS[tIdx].init}</div>
              )}
              <div style={{ color: "#fff", fontWeight: 600 }}>{TESTIMONIALS[tIdx].name}</div>
              <div style={{ color: "rgba(255,255,255,.5)", fontSize: ".82rem" }}>{TESTIMONIALS[tIdx].role}</div>
            </div>
          </div>
          <div className="testi-dots">
            {TESTIMONIALS.map((_, i) => (
              <div
                key={i}
                className={`testi-dot ${i === tIdx ? "on" : ""}`}
                onClick={() => setTIdx(i)}
              />
            ))}
          </div>
        </div>
      </div>

      <section style={{ padding: "5rem 0", background: "var(--off)" }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="sec-label">Latest Insights</div>
            <h2 className="sec-title">News &amp; <span>Articles</span></h2>
          </div>
          <div className="row g-4">
            {pagedBlogs.map(b => (
              <div key={b.title} className="col-md-4">
                <div className="blog-card">
                  <img src={b.img} alt={b.title} />
                  <div className="blog-card-body">
                    <h6>{b.title}</h6>
                    <p className="blog-date">{b.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="d-flex justify-content-center gap-2 mt-4 flex-wrap">
            <button
              className="pagination-btn"
              onClick={() => setBlogPage(p => Math.max(1, p - 1))}
              disabled={blogPage === 1}
              style={{ opacity: blogPage === 1 ? 0.4 : 1 }}
            >
              ‹
            </button>
            {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map(n => (
              <button
                key={n}
                className={`pagination-btn ${n === blogPage ? "active" : ""}`}
                onClick={() => setBlogPage(n)}
              >
                {n}
              </button>
            ))}
            <button
              className="pagination-btn"
              onClick={() => setBlogPage(p => Math.min(TOTAL_PAGES, p + 1))}
              disabled={blogPage === TOTAL_PAGES}
              style={{ opacity: blogPage === TOTAL_PAGES ? 0.4 : 1 }}
            >
              ›
            </button>
          </div>
        </div>
      </section>

      <section style={{ padding: "3.5rem 0", background: "var(--navy)" }}>
        <div className="container">
          <div className="text-center mb-4">
            <div className="sec-label" style={{ color: "var(--gold2)" }}>Our Platforms</div>
            <h2 style={{ color: "#fff", fontFamily: "'DM Serif Display',serif", fontSize: "clamp(1.4rem,3vw,2rem)" }}>
              Visit Our <span style={{ color: "var(--gold)" }}>Portals</span>
            </h2>
          </div>
          <div className="portal-grid">
            {[
              { icon: "🎓", label: "LMS Portal",        sub: "lms.shnoor.com",        href: "https://lms.shnoor.com/" },
              { icon: "👥", label: "HRM Portal",        sub: "hrm.shnoor.com",        href: "https://hrm.shnoor.com/" },
              { icon: "📝", label: "Assessment Portal", sub: "assessment.shnoor.com", href: "https://lms.shnoor.com/" },
              { icon: "🧾", label: "Invoice Portal",    sub: "invoice.shnoor.com",    href: "https://www.invoicecloud.in/" },
            ].map(p => (
              <a key={p.label} href={p.href} target="_blank" rel="noreferrer" className="portal-card">
                <span className="portal-icon">{p.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "1rem" }}>{p.label}</div>
                  <div style={{ fontSize: ".78rem", color: "rgba(255,255,255,.5)", marginTop: 2 }}>{p.sub}</div>
                </div>
                <span className="portal-arrow">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}