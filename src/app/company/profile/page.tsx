import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company Profile | Indication Instruments",
  description:
    "Discover our journey, our capabilities, and the core values that drive Indication Instruments to engineer precision for clarity and trust.",
};

const timelineData = [
  { year: "1976", title: "Company Founded", description: "Founded by T.M. Lalani as a family-owned business in Faridabad, India." },
  { year: "1977", title: "First OEM Customer", description: "Secured first Original Equipment Manufacturer (OEM) partnership." },
  { year: "1983", title: "Global Exports Begin", description: "Dispatched first international export shipment, beginning global expansion." },
  { year: "1994", title: "First Electronic Product", description: "Successfully developed and launched our first electronic tachometer." },
  { year: "1995", title: "ISO 9001 Certification", description: "Achieved international ISO 9001 quality management standard certification." },
  { year: "1998", title: "QS 9000 Certification", description: "Attained automotive-specific QS 9000 quality certification." },
  { year: "2003", title: "Veethree North America", description: "Established sales and distribution office in Chicago, USA." },
  { year: "2006", title: "TS 16949 Certification", description: "Upgraded automotive quality management systems to ISO/TS 16949." },
  { year: "2007", title: "Global Expansion (USA & ANZ)", description: "Established Veethree Electronics LLC in Florida, USA, and sales office in New Zealand." },
  { year: "2012", title: "Stepper Motor Clusters", description: "Pioneered and launched our first stepper-based automotive instrument cluster." },
  { year: "2017", title: "J1939 & UK Tech Centre", description: "Introduced bulk production J1939 CAN instruments and established Veethree Technology Ltd in the UK." },
  { year: "2018", title: "IATF 16949 Certification", description: "Achieved current gold-standard IATF 16949 automotive certification." },
  { year: "2020", title: "Self-Calibrating Sensors", description: "Innovated and launched capacitive self-calibrating fuel level sensors." },
  { year: "2023", title: "Plant-2 Established", description: "Commissioned new state-of-the-art Manufacturing Plant-2 to double production capacity." },
  { year: "2024", title: "Tech Centres Setup", description: "Established dedicated Tech Centres in Faridabad & Bengaluru for advanced R&D." }
];

const locationsData = [
  {
    name: "Indication Instruments Ltd. Plant – 1",
    location: "Faridabad, Haryana (India)",
    type: "Primary Manufacturing Facility & Group HQ",
    image: "/assets/indication/offices/IILIndicationInstrumentsLtd.webp",
    badge: "Plant 1",
    desc: "Sprawling manufacturing plant featuring SMT lines, automated calibration, and environmental testing labs."
  },
  {
    name: "New Manufacturing Plant – 2",
    location: "Faridabad, Haryana (India)",
    type: "Expanded Modern Manufacturing Facility",
    image: "/assets/indication/offices/IILNewManufacturingPlant-2.webp",
    badge: "Plant 2",
    desc: "Next-generation 200,000 sq. ft. facility with robotic assembly, vision inspection rigs, and poka-yoke systems."
  },
  {
    name: "Tech. Centre Faridabad",
    location: "Faridabad, Haryana (India)",
    type: "R&D, Hardware & EMC Testing Hub",
    image: "/assets/indication/offices/IILNewManufacturingPlant-3.webp",
    badge: "Tech Centre",
    desc: "Center of excellence for black box hardware engineering, mechanical styling, and environmental compliance."
  },
  {
    name: "Tech. Centre Bengaluru",
    location: "Bengaluru, Karnataka (India)",
    type: "Software, Embedded Systems & IoT Hub",
    image: "/assets/indication/offices/IILNewManufacturingPlant-4.webp",
    badge: "Tech Centre",
    desc: "Specialized software hub developing J1939 protocols, cybersecurity features, and functional safety software."
  }
];

const groupEntities = [
  { name: "Veethree Electronics LLC", role: "Sales, Engineering & Support", loc: "Florida & Chicago, USA" },
  { name: "Veethree Technologies Ltd.", role: "Engineering & Tech Support", loc: "United Kingdom" },
  { name: "Veethree ANZ Ltd.", role: "Sales & Distribution Office", loc: "New Zealand" },
  { name: "Naugatuck Glass LLC", role: "Specialized Display Glass Components", loc: "USA" }
];

const statsData = [
  { num: "1,000+", label: "Global Employees", sub: "Dedicated workforce" },
  { num: "100+", label: "Skilled Engineers", sub: "R&D & Design experts" },
  { num: "200k", label: "Sq. Ft. Facilities", sub: "Self-owned space" },
  { num: "10M+", label: "Units Annually", sub: "Advanced production" },
  { num: "40+", label: "Years J1939 Leadership", sub: "CANbus pioneers" },
  { num: "50+", label: "Countries Served", sub: "Across 6 Continents" }
];

export default function CompanyProfilePage() {
  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111", overflowX: "hidden" }}>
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
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="100%"
                      height="100%"
                      viewBox="0 0 4 4"
                      fill="none"
                      preserveAspectRatio="xMidYMid meet"
                      aria-hidden="true"
                      role="img"
                    >
                      <circle cx={2} cy={2} r={2} fill="currentColor" />
                    </svg>
                  </div>
                  <div className="t-label-1-rg text-weight-semibold">COMPANY PROFILE</div>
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
                  Engineering Precision for <br />
                  <span style={{ color: "#C6203F" }}>Clarity and Trust.</span>
                </h1>

                <p
                  data-reveal="true"
                  style={{
                    fontSize: "1.25rem",
                    lineHeight: 1.6,
                    color: "rgba(17, 17, 17, 0.75)",
                    maxWidth: "780px",
                    margin: 0
                  }}
                >
                  Discover our journey, our capabilities, and the core values that drive Indication Instruments to engineer world-class displays, instrument clusters, and sensors.
                </p>

                {/* Key Metrics Banner */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                    gap: "1rem",
                    marginTop: "2.5rem"
                  }}
                >
                  {statsData.map((stat, i) => (
                    <div
                      key={i}
                      style={{
                        backgroundColor: "#ffffff",
                        border: "1px solid rgba(0, 0, 0, 0.08)",
                        borderRadius: "12px",
                        padding: "1.25rem 1rem",
                        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)"
                      }}
                    >
                      <div style={{ fontSize: "2rem", fontWeight: 800, color: "#C6203F", lineHeight: 1 }}>
                        {stat.num}
                      </div>
                      <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#111111", marginTop: "0.4rem" }}>
                        {stat.label}
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "rgba(17, 17, 17, 0.55)", marginTop: "0.2rem" }}>
                        {stat.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR HISTORY SECTION */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "3rem", alignItems: "flex-start" }}>
                {/* Left Content */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                    <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                      <div className="icon-embed-custom w-embed">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="100%"
                          height="100%"
                          viewBox="0 0 4 4"
                          fill="none"
                          preserveAspectRatio="xMidYMid meet"
                          aria-hidden="true"
                          role="img"
                        >
                          <circle cx={2} cy={2} r={2} fill="currentColor" />
                        </svg>
                      </div>
                      <div className="t-label-1-rg text-weight-semibold">HISTORY</div>
                    </div>
                  </div>
                  <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginBottom: "1.5rem", lineHeight: 1.2, color: "#111111" }}>
                    48+ Years of Technological Leadership &amp; Family Values
                  </h2>
                  <div style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "1.05rem", lineHeight: 1.7, display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    <p>
                      Founded in 1976 by <strong>T.M. Lalani</strong>, Indication Instruments Limited (IIL) began as a family-owned business in Faridabad, India. Today, three generations of the Lalani family continue to drive innovation in automotive electronics while upholding core values.
                    </p>
                    <p>
                      IIL designs and manufactures displays, instrument clusters, and sensors for trucks, buses, tractors, construction equipment, material handling equipment, gensets, and compressors across six continents.
                    </p>
                  </div>
                </div>

                {/* Right Image Showcase */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div
                    style={{
                      position: "relative",
                      borderRadius: "16px",
                      overflow: "hidden",
                      border: "1px solid rgba(0, 0, 0, 0.08)",
                      backgroundColor: "#ffffff",
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)"
                    }}
                  >
                    <img
                      src="/assets/indication/tmlalani.png"
                      alt="T.M. Lalani - Founder of Indication Instruments"
                      style={{ width: "100%", height: "460px", objectFit: "cover" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: "linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)",
                        padding: "3rem 2rem 2rem 2rem"
                      }}
                    >
                      <div style={{ fontSize: "2rem", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.5px" }}>T.M. Lalani</div>
                      <div style={{ fontSize: "0.9rem", color: "rgba(255, 255, 255, 0.75)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginTop: "0.2rem" }}>FOUNDER</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VEETHREE GROUP SECTION */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#fbfcfd" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "4rem", alignItems: "center" }}>
                
                {/* Left: Intro & Veethree List */}
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                  <p style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "1.2rem", lineHeight: 1.6, margin: 0 }}>
                    As part of the <strong>Veethree Group</strong>, IIL offers global sales, engineering, and manufacturing support through:
                  </p>
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    {[
                      { num: "01", name: "Veethree Electronics LLC", loc: "USA" },
                      { num: "02", name: "Veethree Technologies Ltd", loc: "UK" },
                      { num: "03", name: "Naugatuck Glass LLC", loc: "USA" }
                    ].map((item, idx) => (
                      <div key={idx} style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "1.25rem", 
                        backgroundColor: "#ffffff", 
                        padding: "1.5rem", 
                        borderRadius: "12px", 
                        boxShadow: "0 4px 20px rgba(0,0,0,0.03)", 
                        border: "1px solid rgba(0,0,0,0.05)" 
                      }}>
                        <div style={{ 
                          display: "flex", 
                          alignItems: "center", 
                          justifyContent: "center", 
                          width: "48px", 
                          height: "48px", 
                          background: `
                            linear-gradient(rgba(198, 32, 63, 0.7), rgba(198, 32, 63, 0.7)) top left,
                            linear-gradient(rgba(198, 32, 63, 0.7), rgba(198, 32, 63, 0.7)) top left,
                            linear-gradient(rgba(198, 32, 63, 0.7), rgba(198, 32, 63, 0.7)) top right,
                            linear-gradient(rgba(198, 32, 63, 0.7), rgba(198, 32, 63, 0.7)) top right,
                            linear-gradient(rgba(198, 32, 63, 0.7), rgba(198, 32, 63, 0.7)) bottom left,
                            linear-gradient(rgba(198, 32, 63, 0.7), rgba(198, 32, 63, 0.7)) bottom left,
                            linear-gradient(rgba(198, 32, 63, 0.7), rgba(198, 32, 63, 0.7)) bottom right,
                            linear-gradient(rgba(198, 32, 63, 0.7), rgba(198, 32, 63, 0.7)) bottom right,
                            rgba(198, 32, 63, 0.08)
                          `,
                          backgroundSize: `
                            2px 10px, 10px 2px, 
                            2px 10px, 10px 2px, 
                            2px 10px, 10px 2px, 
                            2px 10px, 10px 2px, 
                            100% 100%
                          `,
                          backgroundRepeat: 'no-repeat',
                          color: "#333333", 
                          fontWeight: 800, 
                          fontSize: "1.1rem",
                          flexShrink: 0
                        }}>
                          {item.num}
                        </div>
                        <div style={{ fontSize: "1.1rem", color: "#111111", fontWeight: 500, lineHeight: 1.4 }}>
                          {item.name} <br /> <span style={{ color: "rgba(17,17,17,0.6)", fontSize: "0.95rem" }}>{item.loc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Debt Free Box */}
                <div
                  style={{
                    backgroundColor: "rgba(198, 32, 63, 0.05)",
                    padding: "2.5rem",
                    borderRadius: "16px",
                    border: "1px solid rgba(198, 32, 63, 0.15)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: "1rem",
                    justifyContent: "center"
                  }}
                >
                  <p style={{ margin: 0, fontWeight: 600, color: "#111111", fontSize: "1.2rem", lineHeight: 1.6 }}>
                    All group companies are 100% debt-free and operate from self-owned facilities, ensuring stability and long-term commitment.
                  </p>
                </div>
                
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES SECTION */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ marginBottom: "3rem", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.5rem" }}>
                <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                  <div className="icon-embed-custom w-embed">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="100%"
                      height="100%"
                      viewBox="0 0 4 4"
                      fill="none"
                      preserveAspectRatio="xMidYMid meet"
                      aria-hidden="true"
                      role="img"
                    >
                      <circle cx={2} cy={2} r={2} fill="currentColor" />
                    </svg>
                  </div>
                  <div className="t-label-1-rg text-weight-semibold">CAPABILITIES</div>
                </div>
                <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginTop: "0.5rem", color: "#111111", textTransform: "none" }}>
                  End-to-End Engineering &amp; High-Volume Manufacturing
                </h2>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
                {/* Capability Card 1 */}
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    borderRadius: "16px",
                    padding: "2rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  <div>
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "10px",
                        backgroundColor: "rgba(198, 32, 63, 0.1)",
                        color: "#C6203F",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                        fontSize: "1.2rem",
                        marginBottom: "1.25rem"
                      }}
                    >
                      01
                    </div>
                    <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.75rem", color: "#111111" }}>
                      Black Box Engineering
                    </h3>
                    <p style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                      Over 100 skilled engineers specializing in complete black box design—integrating mechanical design, hardware, software, graphic styling, and prototyping expertise.
                    </p>
                  </div>
                  <div style={{ marginTop: "1.5rem", paddingTop: "1rem", borderTop: "1px solid rgba(0, 0, 0, 0.06)", fontSize: "0.85rem", color: "#C6203F", fontWeight: 600 }}>
                    Full Mechanical &amp; Electronics Integration
                  </div>
                </div>

                {/* Capability Card 2 */}
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    borderRadius: "16px",
                    padding: "2rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  <div>
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "10px",
                        backgroundColor: "rgba(198, 32, 63, 0.1)",
                        color: "#C6203F",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                        fontSize: "1.2rem",
                        marginBottom: "1.25rem"
                      }}
                    >
                      02
                    </div>
                    <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.75rem", color: "#111111" }}>
                      200,000 Sq. Ft. Manufacturing
                    </h3>
                    <p style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                      Our modern plants produce over 10 million units annually with advanced SMT lines, automated vision inspection rigs, robotics, and poka-yoke error proofing.
                    </p>
                  </div>
                  <div style={{ marginTop: "1.5rem", paddingTop: "1rem", borderTop: "1px solid rgba(0, 0, 0, 0.06)", fontSize: "0.85rem", color: "#C6203F", fontWeight: 600 }}>
                    10M+ Annual Units Capacity
                  </div>
                </div>

                {/* Capability Card 3 */}
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    borderRadius: "16px",
                    padding: "2rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  <div>
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "10px",
                        backgroundColor: "rgba(198, 32, 63, 0.1)",
                        color: "#C6203F",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                        fontSize: "1.2rem",
                        marginBottom: "1.25rem"
                      }}
                    >
                      03
                    </div>
                    <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.75rem", color: "#111111" }}>
                      Testing &amp; Software Performance
                    </h3>
                    <p style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                      Rigorous environmental, EMC, and software testing ensure extreme field reliability. Global OEM customers consistently rank our embedded software performance above competitors.
                    </p>
                  </div>
                  <div style={{ marginTop: "1.5rem", paddingTop: "1rem", borderTop: "1px solid rgba(0, 0, 0, 0.06)", fontSize: "0.85rem", color: "#C6203F", fontWeight: 600 }}>
                    Top-Ranked Embedded Software
                  </div>
                </div>

                {/* Capability Card 4 */}
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    borderRadius: "16px",
                    padding: "2rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  <div>
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "10px",
                        backgroundColor: "rgba(198, 32, 63, 0.1)",
                        color: "#C6203F",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: "bold",
                        fontSize: "1.2rem",
                        marginBottom: "1.25rem"
                      }}
                    >
                      04
                    </div>
                    <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.75rem", color: "#111111" }}>
                      Certifications &amp; Security
                    </h3>
                    <p style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                      IATF 16949-certified, leader in J1939 instruments for over four decades, offering cybersecurity and functional safety compliance with a robust global supply chain across 50+ countries.
                    </p>
                  </div>
                  <div style={{ marginTop: "1.5rem", paddingTop: "1rem", borderTop: "1px solid rgba(0, 0, 0, 0.06)", fontSize: "0.85rem", color: "#C6203F", fontWeight: 600 }}>
                    IATF 16949 &amp; ISO Certified
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LOCATIONS SECTION */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ marginBottom: "3rem", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.5rem" }}>
                <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                  <div className="icon-embed-custom w-embed">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="100%"
                      height="100%"
                      viewBox="0 0 4 4"
                      fill="none"
                      preserveAspectRatio="xMidYMid meet"
                      aria-hidden="true"
                      role="img"
                    >
                      <circle cx={2} cy={2} r={2} fill="currentColor" />
                    </svg>
                  </div>
                  <div className="t-label-1-rg text-weight-semibold">GLOBAL OPERATIONS</div>
                </div>
                <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginTop: "0.5rem", color: "#111111" }}>
                  Our Manufacturing Plants &amp; Technical Centers
                </h2>
              </div>

              {/* Main Plants Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}>
                {locationsData.map((loc, index) => (
                  <div
                    key={index}
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid rgba(0, 0, 0, 0.08)",
                      borderRadius: "16px",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)"
                    }}
                  >
                    <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
                      <img
                        src={loc.image}
                        alt={loc.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          top: "12px",
                          right: "12px",
                          backgroundColor: "#C6203F",
                          color: "#ffffff",
                          fontSize: "11px",
                          fontWeight: 700,
                          padding: "4px 10px",
                          borderRadius: "20px"
                        }}
                      >
                        {loc.badge}
                      </span>
                    </div>
                    <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                      <div>
                        <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.4rem", color: "#111111" }}>
                          {loc.name}
                        </h3>
                        <div style={{ fontSize: "0.85rem", color: "#C6203F", fontWeight: 600, marginBottom: "0.75rem" }}>
                          {loc.location}
                        </div>
                        <p style={{ fontSize: "0.88rem", color: "rgba(17, 17, 17, 0.65)", lineHeight: 1.5 }}>
                          {loc.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Group Companies / Global Support Network */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(0, 0, 0, 0.08)",
                  borderRadius: "16px",
                  padding: "2rem",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03)"
                }}
              >
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.5rem", color: "#111111" }}>
                  Global Group Support Network (Veethree Group)
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "1rem" }}>
                  {groupEntities.map((entity, i) => (
                    <div
                      key={i}
                      style={{
                        backgroundColor: "#f8f9fa",
                        border: "1px solid rgba(0, 0, 0, 0.06)",
                        borderRadius: "12px",
                        padding: "1.25rem"
                      }}
                    >
                      <div style={{ fontSize: "1rem", fontWeight: 700, color: "#111111", marginBottom: "0.3rem" }}>
                        {entity.name}
                      </div>
                      <div style={{ fontSize: "0.82rem", color: "#C6203F", fontWeight: 600, marginBottom: "0.2rem" }}>
                        {entity.loc}
                      </div>
                      <div style={{ fontSize: "0.78rem", color: "rgba(17, 17, 17, 0.6)" }}>
                        {entity.role}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR VALUES SECTION */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ marginBottom: "3rem", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.5rem" }}>
                <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                  <div className="icon-embed-custom w-embed">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="100%"
                      height="100%"
                      viewBox="0 0 4 4"
                      fill="none"
                      preserveAspectRatio="xMidYMid meet"
                      aria-hidden="true"
                      role="img"
                    >
                      <circle cx={2} cy={2} r={2} fill="currentColor" />
                    </svg>
                  </div>
                  <div className="t-label-1-rg text-weight-semibold">VALUES · OUR VALUES</div>
                </div>
                <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginTop: "0.5rem", color: "#111111" }}>
                  Principles That Guide Our Innovation &amp; Growth
                </h2>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    borderRadius: "16px",
                    padding: "2rem",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  <div style={{ color: "#C6203F", fontWeight: 800, fontSize: "1.5rem", marginBottom: "0.75rem" }}>01</div>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem", color: "#111111" }}>
                    Ethical Practices &amp; Diversity
                  </h3>
                  <p style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                    At IIL, we embrace ethical practices and value diversity as essential pillars of our company culture and decision-making.
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    borderRadius: "16px",
                    padding: "2rem",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  <div style={{ color: "#C6203F", fontWeight: 800, fontSize: "1.5rem", marginBottom: "0.75rem" }}>02</div>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem", color: "#111111" }}>
                    Top Employer for Women
                  </h3>
                  <p style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                    Recognized as a top employer for women in our community, offering equal growth, leadership, and empowerment opportunities.
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    borderRadius: "16px",
                    padding: "2rem",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  <div style={{ color: "#C6203F", fontWeight: 800, fontSize: "1.5rem", marginBottom: "0.75rem" }}>03</div>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem", color: "#111111" }}>
                    Environmental Sustainability
                  </h3>
                  <p style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                    Sustainability remains a core focus as we actively strive to reduce environmental impact across all manufacturing processes.
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    borderRadius: "16px",
                    padding: "2rem",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.04)"
                  }}
                >
                  <div style={{ color: "#C6203F", fontWeight: 800, fontSize: "1.5rem", marginBottom: "0.75rem" }}>04</div>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem", color: "#111111" }}>
                    Long-Term Partnerships
                  </h3>
                  <p style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                    We value enduring partnerships with suppliers and aim to give our customers every reason to trust and grow with us long-term.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE SECTION */}
        <section style={{ padding: "5rem 0", backgroundColor: "#f8f9fa" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ marginBottom: "3.5rem", textAlign: "center" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: "#C6203F" }}>
                  TIMELINE · OUR JOURNEY
                </span>
                <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginTop: "0.5rem", color: "#111111" }}>
                  Chronological Journey of Innovation &amp; Growth
                </h2>
              </div>

              <div
                style={{
                  position: "relative",
                  maxWidth: "900px",
                  margin: "0 auto",
                  paddingLeft: "1.5rem",
                  borderLeft: "2px solid rgba(198, 32, 63, 0.3)"
                }}
              >
                {timelineData.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      position: "relative",
                      marginBottom: "2.25rem",
                      paddingLeft: "1.5rem"
                    }}
                  >
                    {/* Bullet Node */}
                    <div
                      style={{
                        position: "absolute",
                        left: "-2.15rem",
                        top: "4px",
                        width: "14px",
                        height: "14px",
                        borderRadius: "50%",
                        backgroundColor: "#C6203F",
                        boxShadow: "0 0 10px rgba(198, 32, 63, 0.4)",
                        border: "2px solid #ffffff"
                      }}
                    />

                    <div
                      style={{
                        backgroundColor: "#ffffff",
                        border: "1px solid rgba(0, 0, 0, 0.08)",
                        borderRadius: "12px",
                        padding: "1.25rem 1.5rem",
                        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.04)"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.3rem" }}>
                        <span
                          style={{
                            fontSize: "1.1rem",
                            fontWeight: 800,
                            color: "#C6203F",
                            backgroundColor: "rgba(198, 32, 63, 0.1)",
                            padding: "2px 10px",
                            borderRadius: "6px"
                          }}
                        >
                          {item.year}
                        </span>
                        <h3 style={{ fontSize: "1.1rem", fontWeight: 700, margin: 0, color: "#111111" }}>
                          {item.title}
                        </h3>
                      </div>
                      <p style={{ margin: 0, fontSize: "0.92rem", color: "rgba(17, 17, 17, 0.7)", lineHeight: 1.5 }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section
          style={{
            padding: "4rem 0",
            backgroundColor: "rgba(198, 32, 63, 0.04)",
            borderTop: "1px solid rgba(198, 32, 63, 0.15)",
            textAlign: "center"
          }}
        >
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "800px", margin: "0 auto" }}>
              <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1rem", color: "#111111" }}>
                Ready to Collaborate with Indication Instruments?
              </h2>
              <p style={{ fontSize: "1.1rem", color: "rgba(17, 17, 17, 0.75)", marginBottom: "2rem" }}>
                Partner with us for customized OEM displays, instrument clusters, and smart sensor solutions.
              </p>
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href="/products"
                  style={{
                    backgroundColor: "#C6203F",
                    color: "#ffffff",
                    fontWeight: 700,
                    padding: "0.85rem 1.75rem",
                    borderRadius: "8px",
                    textDecoration: "none",
                    transition: "all 0.2s ease"
                  }}
                >
                  Explore Product Portfolio →
                </a>
                <a
                  href="/contact"
                  style={{
                    backgroundColor: "#ffffff",
                    color: "#111111",
                    fontWeight: 700,
                    padding: "0.85rem 1.75rem",
                    borderRadius: "8px",
                    border: "1px solid rgba(0, 0, 0, 0.2)",
                    textDecoration: "none",
                    transition: "all 0.2s ease"
                  }}
                >
                  Contact Our R&amp;D Team
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
