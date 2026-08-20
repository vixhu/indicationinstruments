import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology | Indication Instruments",
  description: "Technology Leadership & Innovation At IIL",
};

const capabilitiesData = [
  {
    title: "E-Cockpit Integration",
    items: [
      "Seamless integration of Linux-based digital instrument clusters with Android-powered infotainment systems.",
      "Capacitive touchscreen interfaces delivering intuitive, tablet-like user experiences."
    ]
  },
  {
    title: "Hybrid & Local Dimming Displays",
    items: [
      "Hybrid display technologies (TFT + Segment LCD) providing flexible and cost-effective display solutions.",
      "Local dimming technology for improved contrast, enhanced visibility, and optimized power efficiency."
    ]
  },
  {
    title: "Flexible Display Architecture",
    items: [
      "Display solutions ranging from 2.4\" to 12.3\" to suit diverse vehicle platforms.",
      "Modular display architectures designed for passenger vehicles, commercial vehicles, ADAS, and off-highway applications."
    ]
  },
  {
    title: "Advanced Vision Systems",
    items: [
      "Digital Side View E-Mirror systems that reduce blind spots through high-resolution camera feeds.",
      "Surround View Systems (SVS) providing a complete 360-degree view for improved vehicle awareness.",
      "Automotive-grade camera solutions supporting multiple resolutions and interface standards."
    ]
  },
  {
    title: "Driver Monitoring & Assistance",
    items: [
      "AI-powered Driver Monitoring Systems (DMS) integrated into digital instrument clusters.",
      "Real-time alerts for driver drowsiness, distraction, and occupancy monitoring to enhance road safety."
    ]
  },
  {
    title: "Connectivity & Telematics",
    items: [
      "Advanced telematics solutions enabling real-time vehicle diagnostics, remote monitoring, and fleet connectivity.",
      "Support for connected vehicle ecosystems through reliable data communication and integration."
    ]
  },
  {
    title: "Parking & Safety Systems",
    items: [
      "Reverse and front-view camera integration for enhanced maneuverability.",
      "Radar-assisted predictive warning systems designed to improve collision avoidance and vehicle safety."
    ]
  },
  {
    title: "Multilingual Audio & Heads-Up Display",
    items: [
      "Built-in multilingual voice alerts for clear driver communication.",
      "Heads-Up Display (HUD) technology projecting critical driving information directly onto the windshield."
    ]
  }
];

export default function TechnologyPage() {
  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111" }}>
      {/* Dynamic Background Mesh */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: "none",
          backgroundImage: "radial-gradient(circle at 50% 15%, rgba(198, 32, 63, 0.04) 0%, transparent 60%)",
          zIndex: 0
        }}
      />

      <main className="relative z-10">
        
        {/* HERO SECTION */}
        <section
          style={{
            position: "relative",
            paddingTop: "6rem",
            paddingBottom: "4rem",
            borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
            backgroundColor: "#ffffff"
          }}
        >
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none', alignSelf: 'flex-start' }}>
                  <div className="icon-embed-custom w-embed">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                      <circle cx={2} cy={2} r={2} fill="currentColor" />
                    </svg>
                  </div>
                  <div className="t-label-1-rg text-weight-semibold">TECHNOLOGY</div>
                </div>

                <h1
                  data-reveal="true"
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    fontWeight: 800,
                    lineHeight: 1.1,
                    letterSpacing: "-0.02em",
                    color: "#111111",
                    margin: 0
                  }}
                >
                  Technology Leadership <span style={{ color: "#C6203F" }}>& Innovation At IIL</span>
                </h1>

                <p
                  data-reveal="true"
                  style={{
                    fontSize: "1.25rem",
                    lineHeight: 1.6,
                    color: "rgba(17, 17, 17, 0.75)",
                    maxWidth: "960px",
                    margin: 0
                  }}
                >
                  At Indication Instruments Ltd. (IIL), our focus is on delivering next-generation technology solutions for automotive and industrial applications. With nearly five decades of experience, we continue to evolve by integrating advanced digital systems, smarter interfaces, and intelligent safety technologies into our products. Our commitment to innovation is reflected in our new infrastructure, global partnerships, and forward-looking vision.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FUNCTIONAL SAFETY SECTION */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#fbfcfd" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "4rem", alignItems: "flex-start" }}>
                
                {/* Left Content */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                    <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                      <div className="icon-embed-custom w-embed">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                          <circle cx={2} cy={2} r={2} fill="currentColor" />
                        </svg>
                      </div>
                      <div className="t-label-1-rg text-weight-semibold">CYBERSECURITY</div>
                    </div>
                  </div>
                  <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginBottom: "1.5rem", lineHeight: 1.2, color: "#111111" }}>
                    Strengthening Functional Safety & Cybersecurity
                  </h2>
                  <div style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "1.05rem", lineHeight: 1.7, display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    <p>
                      We have finalized a strategic tie-up with a global partner specializing in cybersecurity and functional safety, enhancing our readiness for ISO 26262 and UNECE WP.29 compliance.
                    </p>
                  </div>
                </div>

                {/* Right Image */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div style={{ position: "relative", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff", boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)", aspectRatio: "4/3" }}>
                    <img src="/assets/technology%20page/security%20image.jpg" alt="Functional Safety & Cybersecurity" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ADVANCED DESIGN INFRASTRUCTURE SECTION */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "4rem", alignItems: "flex-start" }}>
                
                {/* Left Image */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", order: 2 }}>
                  <div style={{ position: "relative", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff", boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)", aspectRatio: "4/3" }}>
                    <img src="/assets/technology%20page/3d%20modelling.png" alt="Advanced Design Infrastructure" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                </div>

                {/* Right Content */}
                <div style={{ order: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                    <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                      <div className="icon-embed-custom w-embed">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                          <circle cx={2} cy={2} r={2} fill="currentColor" />
                        </svg>
                      </div>
                      <div className="t-label-1-rg text-weight-semibold">INFRASTRUCTURE</div>
                    </div>
                  </div>
                  <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginBottom: "1.5rem", lineHeight: 1.2, color: "#111111" }}>
                    Advanced Design Infrastructure
                  </h2>
                  <div style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "1.05rem", lineHeight: 1.7, display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    <p>
                      Fully equipped design labs, CAD stations, embedded software tools, modelling machines, and simulation environments for:
                    </p>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
                      {[
                        "3D mechanical modeling",
                        "PCB design",
                        "Embedded Software requirements development, software testing (black-box & white box), and SDLC management",
                        "RPT development and design verification by physical modelling",
                        "Signal integrity and reliability simulation",
                        "UI/UX and graphic design",
                        "Embedded software development with AUTOSAR and ASPICE level 2 compliance"
                      ].map((item, i) => (
                        <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "1.05rem", color: "rgba(17,17,17,0.8)", lineHeight: 1.6 }}>
                          <div style={{ flexShrink: 0, marginTop: "0.25rem", color: "#C6203F" }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* SMART PROCESS TECHNOLOGIES SECTION */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#fbfcfd" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "4rem", alignItems: "flex-start" }}>
                
                {/* Left Content */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                    <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                      <div className="icon-embed-custom w-embed">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                          <circle cx={2} cy={2} r={2} fill="currentColor" />
                        </svg>
                      </div>
                      <div className="t-label-1-rg text-weight-semibold">MANUFACTURING</div>
                    </div>
                  </div>
                  <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginBottom: "1.5rem", lineHeight: 1.2, color: "#111111" }}>
                    Smart Process Technologies
                  </h2>
                  <div style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "1.05rem", lineHeight: 1.7, display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
                      {[
                        "Our state-of-the-art SMT (Surface Mount Technology) line ensures high precision, scalability, and traceability in PCB assembly, achieving near-zero rejection rates across high-mix production.",
                        "Integrated robotic test rigs for simulation of mechanical operations.",
                        "Vision-based testing rigs for display, telltale, and assembly verification.",
                        "QR code integration across all critical components for traceability.",
                        "Use of poka-yoke (error-proofing) mechanisms across assembly lines.",
                        "Automated calibration and validation for critical sensor components."
                      ].map((item, i) => (
                        <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "1.05rem", color: "rgba(17,17,17,0.8)", lineHeight: 1.6 }}>
                          <div style={{ flexShrink: 0, marginTop: "0.25rem", color: "#C6203F" }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Image */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div style={{ position: "relative", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff", boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)", aspectRatio: "4/3" }}>
                    <img src="/assets/technology%20page/lab.png" alt="Smart Process Technologies" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ADVANCED TESTING & VALIDATION SECTION */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "4rem", alignItems: "flex-start" }}>
                
                {/* Left Image */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", order: 2 }}>
                  <div style={{ position: "relative", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff", boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)", aspectRatio: "4/3" }}>
                    <img src="/assets/technology%20page/testing.png" alt="Advanced Testing & Validation" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                </div>

                {/* Right Content */}
                <div style={{ order: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                    <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                      <div className="icon-embed-custom w-embed">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                          <circle cx={2} cy={2} r={2} fill="currentColor" />
                        </svg>
                      </div>
                      <div className="t-label-1-rg text-weight-semibold">VALIDATION</div>
                    </div>
                  </div>
                  <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginBottom: "1.5rem", lineHeight: 1.2, color: "#111111" }}>
                    Advanced Testing & Validation
                  </h2>
                  <div style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "1.05rem", lineHeight: 1.7, display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
                      {[
                        "In-house environmental chambers, thermal/vibration testing, and endurance cycling.",
                        "Full EMI/EMC compliance testing.",
                        "In-house HIL, SIL, and regression testing labs with test automation.",
                        "Use of Azure DevOps and GIT (Azure Cloud) for software lifecycle & version control."
                      ].map((item, i) => (
                        <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "1.05rem", color: "rgba(17,17,17,0.8)", lineHeight: 1.6 }}>
                          <div style={{ flexShrink: 0, marginTop: "0.25rem", color: "#C6203F" }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* TEAM & STRATEGY GRID */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#fbfcfd" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "5rem" }}>
                
                {/* Column 1: Footprint & Expansion */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "4rem", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                      <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                        <div className="icon-embed-custom w-embed">
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                            <circle cx={2} cy={2} r={2} fill="currentColor" />
                          </svg>
                        </div>
                        <div className="t-label-1-rg text-weight-semibold">FOOTPRINT</div>
                      </div>
                    </div>
                    <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1.5rem", lineHeight: 1.2, color: "#111111" }}>
                      Expanding Technology Footprint
                    </h2>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
                      {[
                        "We have recently launched our Advanced Technology Centre in Bengaluru, with a focused mandate on ADAS, computer vision, intelligent sensing, embedded systems, automotive clusters, and displays.",
                        "Our Engineering & Technology Centre (Faridabad), now operating at near full capacity of 100 engineers and forming a core part of our long-term innovation engine, has been a longstanding pillar of innovation. We are currently expanding it to accommodate 50% more engineers."
                      ].map((item, i) => (
                        <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "1.05rem", color: "rgba(17,17,17,0.8)", lineHeight: 1.7 }}>
                          <div style={{ flexShrink: 0, marginTop: "0.25rem", color: "#C6203F" }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Team Members */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
                    <div style={{ backgroundColor: "#ffffff", borderRadius: "16px", border: "1px solid rgba(0,0,0,0.08)", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
                      <div style={{ width: "100%", height: "220px", overflow: "hidden", backgroundColor: "rgba(198, 32, 63, 0.05)" }}>
                        <img src="/assets/technology%20page/exp1.png" alt="Chief Technology Officer" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <div style={{ padding: "1.5rem", textAlign: "center" }}>
                        <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#111111" }}>Leadership</div>
                        <div style={{ fontSize: "0.85rem", color: "#C6203F", fontWeight: 700, marginTop: "0.3rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Chief Technology Officer</div>
                      </div>
                    </div>
                    <div style={{ backgroundColor: "#ffffff", borderRadius: "16px", border: "1px solid rgba(0,0,0,0.08)", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
                      <div style={{ width: "100%", height: "220px", overflow: "hidden", backgroundColor: "rgba(198, 32, 63, 0.05)" }}>
                        <img src="/assets/technology%20page/exp2.png" alt="Head of Technology Centre" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <div style={{ padding: "1.5rem", textAlign: "center" }}>
                        <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#111111" }}>Leadership</div>
                        <div style={{ fontSize: "0.85rem", color: "#C6203F", fontWeight: 700, marginTop: "0.3rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Head of Tech Centre</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column 2: Advisory & Strategy */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "4rem", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                      <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                        <div className="icon-embed-custom w-embed">
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                            <circle cx={2} cy={2} r={2} fill="currentColor" />
                          </svg>
                        </div>
                        <div className="t-label-1-rg text-weight-semibold">ADVISORY</div>
                      </div>
                    </div>
                    <h2 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1.5rem", lineHeight: 1.2, color: "#111111" }}>
                      Technology Strategy Advisory
                    </h2>
                    <p style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "1.05rem", lineHeight: 1.7, margin: 0 }}>
                      We have appointed Peter Osterberg, an internationally respected former Tier-1 executive with expertise in vehicle electronics and software platforms, as our Technology Strategy Consultant, to help formulate our long-term technology and product roadmap.
                    </p>
                  </div>

                  {/* Advisory Member */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr", maxWidth: "260px" }}>
                    <div style={{ backgroundColor: "#ffffff", borderRadius: "16px", border: "1px solid rgba(0,0,0,0.08)", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
                      <div style={{ width: "100%", height: "220px", overflow: "hidden", backgroundColor: "rgba(198, 32, 63, 0.05)" }}>
                        <img src="/assets/technology%20page/strat1.png" alt="Technology Strategy Consultant" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <div style={{ padding: "1.5rem", textAlign: "center" }}>
                        <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#111111" }}>Peter Osterberg</div>
                        <div style={{ fontSize: "0.85rem", color: "#C6203F", fontWeight: 700, marginTop: "0.3rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>Strategy Consultant</div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES SECTION (PORTFOLIO) */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ marginBottom: "3rem", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.5rem" }}>
                <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                  <div className="icon-embed-custom w-embed text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                      <circle cx={2} cy={2} r={2} fill="currentColor" />
                    </svg>
                  </div>
                  <div className="t-label-1-rg text-weight-semibold text-white">SYSTEM</div>
                </div>
                <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginTop: "0.5rem", color: "#111111", textTransform: "none" }}>
                  Smart Connected & Safe Automotive System
                </h2>
                <p style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "1.15rem", lineHeight: 1.6, maxWidth: "800px", marginTop: "0.5rem" }}>
                  Our technology roadmap is built around the future of mobility—creating connected, intelligent, safe, and user-centric solutions. We develop advanced display, sensing, connectivity, and driver assistance technologies that enable smarter cockpits and safer vehicles.
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "960px" }}>
                {capabilitiesData.map((cap, idx) => (
                  <div key={idx} style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    borderRadius: "12px",
                    padding: "2rem",
                    display: "flex",
                    flexDirection: "column"
                  }}>
                    <div>
                      <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1.25rem", color: "#111111", letterSpacing: "-0.3px" }}>
                        {idx + 1}. {cap.title}
                      </h3>
                      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        {cap.items.map((item, i) => (
                          <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.95rem", color: "rgba(17,17,17,0.75)", lineHeight: 1.6 }}>
                            <div style={{ flexShrink: 0, marginTop: "0.15rem", color: "#C6203F" }}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </div>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}

                {/* Advanced Level Sensing (Item 9) handled separately for length */}
                <div style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(0, 0, 0, 0.08)",
                  borderRadius: "12px",
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column"
                }}>
                  <div>
                    <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem", color: "#111111", letterSpacing: "-0.3px" }}>
                      9. Advanced Level Sensing & Sensor Technologies
                    </h3>
                    <p style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "0.95rem", marginBottom: "1.5rem" }}>High-precision sensing solutions for automotive and industrial applications, including:</p>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {[
                        "Capacitive, inductive, and reed-switch technologies for measuring fluid levels.",
                        "Radar sensors for object detection and predictive safety applications.",
                        "LiDAR technology for high-resolution 3D environmental mapping.",
                        "Rain and Light Sensors (RLS) for automatic headlamp and wiper control.",
                        "Automotive-grade camera systems supporting surround view, driver monitoring.",
                        "Tire Pressure Monitoring Systems (TPMS) for continuous tire pressure monitoring.",
                        "Urea Quality Sensors for SCR systems and emission compliance."
                      ].map((item, i) => (
                        <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "0.95rem", color: "rgba(17,17,17,0.75)", lineHeight: 1.6 }}>
                          <div style={{ flexShrink: 0, marginTop: "0.15rem", color: "#C6203F" }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                          </div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
