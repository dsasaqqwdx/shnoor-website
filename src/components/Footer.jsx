

import { useState } from "react";
import logo from "../assets/logo.png";

var PRIVACY_CONTENT = "At SHNOOR International LLC, we are committed to protecting your privacy.\n\nInformation We Collect\nWe collect information you provide directly to us, such as your name, email address, phone number, and any other information you choose to provide when contacting us or using our services.\n\nHow We Use Your Information\n- To provide, maintain, and improve our services\n- To respond to your inquiries and fulfill your requests\n- To send you updates, newsletters, and marketing communications (with your consent)\n- To comply with legal obligations\n\nData Security\nWe implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.\n\nThird-Party Sharing\nWe do not sell, trade, or rent your personal information to third parties. We may share information with trusted partners who assist us in operating our business, subject to confidentiality agreements.\n\nCookies\nOur website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings.\n\nContact Us\nFor any privacy-related concerns, please contact us at info@shnoor.com.\n\nLast updated: January 2025";

var TERMS_CONTENT = "By accessing and using SHNOOR International LLC website and services, you agree to the following terms.\n\nAcceptance of Terms\nBy using our services, you confirm that you are at least 18 years of age and agree to be bound by these Terms and Conditions.\n\nServices\nSHNOOR International LLC provides IT consulting, staffing, SAP outsourcing, export management, logistics, and related services. We reserve the right to modify or discontinue services at any time.\n\nIntellectual Property\nAll content on this website, including text, graphics, logos, and images, is the property of SHNOOR International LLC and is protected by applicable copyright and trademark laws.\n\nLimitation of Liability\nSHNOOR International LLC shall not be liable for any indirect, incidental, or consequential damages arising from your use of our services or website.\n\nGoverning Law\nThese terms shall be governed by the laws of the Sultanate of Oman. Any disputes shall be subject to the exclusive jurisdiction of courts in Muscat, Oman.\n\nChanges to Terms\nWe reserve the right to update these terms at any time. Continued use of our services constitutes acceptance of the revised terms.\n\nContact Us\nFor questions regarding these terms, contact us at info@shnoor.com.\n\nLast updated: January 2025";

var btnStyle = {
  background: "none",
  border: "none",
  padding: 0,
  cursor: "pointer",
  color: "rgba(255,255,255,.6)",
  fontSize: ".875rem",
  display: "block",
  marginBottom: ".5rem",
  textAlign: "left",
  fontFamily: "'DM Sans',sans-serif",
  textDecoration: "none",
  width: "100%",
};

function FLink(props) {
  function onEnter(e) { e.currentTarget.style.color = "var(--gold)"; }
  function onLeave(e) { e.currentTarget.style.color = "rgba(255,255,255,.6)"; }
  return (
    <button style={btnStyle} onClick={props.onClick} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      {props.label}
    </button>
  );
}

function downloadProfile() {
  fetch("/company-profile.pdf")
    .then(function(response) { return response.blob(); })
    .then(function(blob) {
      var url = window.URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = "SHNOOR-International-Company-Profile.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    })
    .catch(function() {
      window.open("/company-profile.pdf", "_blank");
    });
}

export default function Footer(props) {
  var setPage = props.setPage;
  var modalState = useState(null);
  var activeModal = modalState[0];
  var setActiveModal = modalState[1];

  function goServices() { setPage("services"); }
  function openPrivacy() { setActiveModal("privacy"); }
  function openTerms() { setActiveModal("terms"); }
  function closeModal() { setActiveModal(null); }
  function stopProp(e) { e.stopPropagation(); }
  function openLinkedIn() { window.open("https://www.linkedin.com/company/shnoor-international", "_blank"); }

  var modalTitle = activeModal === "privacy" ? "Privacy Policy" : "Terms and Conditions";
  var modalContent = activeModal === "privacy" ? PRIVACY_CONTENT : TERMS_CONTENT;

  return (
    <div>
      <footer className="sn-footer">
        <div className="container">
          <div className="row g-5">

            
            <div className="col-lg-3 col-md-6">
              <div style={{ marginBottom: "1.25rem" }}>
                <img
                  src={logo}
                  alt="SHNOOR International"
                  style={{ 
  height: "100px", 
  width: "auto", 
  background: "#fff", 
  padding: "8px 12px", 
  borderRadius: "16px" 
}}
                />
              </div>
              <p>Bridging innovation and trade with expert IT solutions and global reach. Headquartered in Muscat, Oman.</p>
              <div className="d-flex gap-2 flex-wrap mt-3">
                <span className="partner-badge" style={{ fontSize: ".7rem" }}>Google Partner</span>
                <span className="partner-badge" style={{ fontSize: ".7rem" }}>SEMrush</span>
                <span className="partner-badge" style={{ fontSize: ".7rem" }}>Meta Business</span>
                <span className="partner-badge" style={{ fontSize: ".7rem" }}>Diamond</span>
              </div>
            </div>

            
            <div className="col-lg-2 col-md-6 col-6">
              <div className="sn-footer-head">Contacts</div>
              <p>
                info@shnoor.com
                <br />
                <span style={{ fontSize: ".75rem", color: "rgba(255,255,255,.4)" }}>(General)</span>
              </p>
              <p style={{ marginTop: "8px" }}>
                proc@shnoor.com
                <br />
                <span style={{ fontSize: ".75rem", color: "rgba(255,255,255,.4)" }}>(Sales)</span>
              </p>
            </div>

            
            <div className="col-lg-2 col-md-6 col-6">
              <div className="sn-footer-head">Location</div>
              <p>10009 Mount Tabor Road, Odessa Missouri, United States.</p>
            </div>

            
            <div className="col-lg-2 col-md-6 col-6">
              <div className="sn-footer-head">Services</div>
              <FLink label="Cloud Management" onClick={goServices} />
              <FLink label="Enterprise Management" onClick={goServices} />
              <FLink label="Data and AI" onClick={goServices} />
              <FLink label="Consulting and Staffing" onClick={goServices} />
              <FLink label="Background Verification" onClick={goServices} />
              <FLink label="Health Care" onClick={goServices} />
            </div>

            
            <div className="col-lg-3 col-md-6 col-6">
              <div className="sn-footer-head">Useful Links</div>
              <FLink label="Privacy Policy" onClick={openPrivacy} />
              <FLink label="Terms and Conditions" onClick={openTerms} />
              <FLink label="Company Profile " onClick={downloadProfile} />
              <div className="sn-footer-head mt-4">Connect</div>
              <FLink label="LinkedIn" onClick={openLinkedIn} />
            </div>

          </div>

          <div className="divider" />

          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <p style={{ margin: 0, fontSize: ".82rem" }}>
              Copyrights 2025. All Rights Reserved. SHNOOR INTERNATIONAL LLC
            </p>
            <span style={{ color: "rgba(255,255,255,.5)", fontSize: ".82rem" }}>LinkedIn</span>
          </div>

        </div>
      </footer>

      
      {activeModal && (
        <div
          onClick={closeModal}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(11,31,58,.85)",
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            onClick={stopProp}
            style={{
              background: "#fff",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "640px",
              maxHeight: "80vh",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              boxShadow: "0 24px 60px rgba(11,31,58,.3)",
            }}
          >
            
            <div
              style={{
                padding: "1.5rem 2rem",
                borderBottom: "1px solid #DDE4EC",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "var(--navy)",
              }}
            >
              <h4 style={{ color: "#fff", margin: 0, fontFamily: "'DM Serif Display',serif" }}>
                {modalTitle}
              </h4>
              <button
                onClick={closeModal}
                style={{
                  background: "rgba(255,255,255,.15)",
                  border: "none",
                  borderRadius: "8px",
                  width: "32px",
                  height: "32px",
                  cursor: "pointer",
                  color: "#fff",
                  fontSize: "1rem",
                  fontFamily: "sans-serif",
                }}
              >
                X
              </button>
            </div>

            <div style={{ padding: "2rem", overflowY: "auto", flex: 1 }}>
              <pre
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: ".9rem",
                  lineHeight: 1.85,
                  color: "var(--text)",
                  whiteSpace: "pre-wrap",
                  margin: 0,
                }}
              >
                {modalContent}
              </pre>
            </div>

            
            <div style={{ padding: "1rem 2rem", borderTop: "1px solid #DDE4EC", textAlign: "right" }}>
              <button
                onClick={closeModal}
                style={{
                  background: "var(--gold)",
                  color: "var(--navy)",
                  border: "none",
                  padding: "10px 28px",
                  borderRadius: "8px",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "'DM Sans',sans-serif",
                }}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}