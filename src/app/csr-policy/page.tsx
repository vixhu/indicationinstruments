import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSR Policy | Veethree (Indication Instruments Limited)",
  description: "Corporate Social Responsibility (CSR) Policy for Indication Instruments Limited.",
};

export default function CsrPolicyPage() {
  const introContent = (
    <>
      <p style={{ marginBottom: "1rem" }}>
        The CSR Policy reflects the company's continuing commitment to contributing to economic, environmental, and social development in the vicinity of its facilities and operations.
      </p>
      
      <p style={{ marginBottom: "0.5rem" }}>The objective is to:</p>
      <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
        <li>Improve the quality of life of communities.</li>
        <li>Foster sustainable development.</li>
        <li>Support the company's workforce and their families.</li>
        <li>Minimise business risks.</li>
        <li>Build reputation and competitive advantage.</li>
        <li>Integrate CSR into the company's broader business approach.</li>
      </ul>

      <p style={{ marginBottom: "0.5rem" }}>The company's CSR initiatives cover four key platforms:</p>
      <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
        <li>Community</li>
        <li>Environment</li>
        <li>Workplace</li>
        <li>Marketplace</li>
      </ul>
      
      <p>
        The company intends to involve employees in its CSR programmes while addressing the needs of various stakeholders.
      </p>
    </>
  );

  const sections = [
    {
      title: "Focus Areas & Scope",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>The policy primarily focuses on:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Disaster relief.</li>
            <li>Promotion of education.</li>
            <li>Special education.</li>
            <li>Employment-enhancing vocational skills.</li>
            <li>Initiatives benefiting children, women, elderly people, and differently abled persons.</li>
            <li>Livelihood enhancement projects.</li>
          </ul>
          
          <p style={{ marginBottom: "0.75rem" }}>
            The areas and subjects specified in <strong>Schedule VII of the Companies Act, 2013</strong>, including amendments made from time to time, serve as the basis for the company's CSR initiatives.
          </p>
          <p>
            The company will encourage interventions that contribute to the overall development of the communities in which it operates.
          </p>
        </>
      ),
    },
    {
      title: "Commitment & Focus Areas",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>
            The company will undertake activities permitted under the <strong>Companies Act, 2013</strong>, applicable <strong>CSR Rules</strong>, and <strong>Schedule VII of the Companies Act, 2013</strong>, with particular focus on the following:
          </p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li style={{ marginBottom: "0.5rem" }}>Develop the required capabilities and self-reliance of beneficiaries at the grassroots level, recognising these as prerequisites for social and economic development.</li>
            <li style={{ marginBottom: "0.5rem" }}>Undertake affirmative action and interventions such as skill building and vocational training to enhance employability and generate livelihoods for people, including individuals from disadvantaged sections of society.</li>
            <li style={{ marginBottom: "0.5rem" }}>Pursue CSR programmes primarily in areas within the economic vicinity of the company's operations to enable close supervision and maximise development impact.</li>
            <li style={{ marginBottom: "0.5rem" }}>Carry out CSR programmes in relevant local areas to fulfil commitments arising from requests by government or regulatory authorities, including earmarking and spending funds through government administrative bodies or directly through developmental works in areas surrounding the company's operations.</li>
            <li style={{ marginBottom: "0.5rem" }}>Give priority to promoting education, with particular focus on special education and vocational training aimed at improving employment opportunities. The company is also committed to livelihood enhancement projects benefiting children, women, elderly people, differently abled persons, and other vulnerable groups.</li>
            <li style={{ marginBottom: "0.5rem" }}>Undertake activities during natural calamities and participate in disaster management initiatives.</li>
            <li>Contribute to the <strong>Prime Minister's National Relief Fund</strong> or other funds established by the Central Government for socio-economic development, relief, and welfare of Scheduled Castes, Scheduled Tribes, other backward classes, minorities, and women.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Composition of the CSR Committee",
      content: (
        <>
          <div style={{ overflowX: "auto", marginTop: "1rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr>
                  <th style={{ backgroundColor: "#fbfcfd", color: "#111", padding: "1rem", fontWeight: 600, borderBottom: "2px solid rgba(0,0,0,0.08)" }}>S. No.</th>
                  <th style={{ backgroundColor: "#fbfcfd", color: "#111", padding: "1rem", fontWeight: 600, borderBottom: "2px solid rgba(0,0,0,0.08)" }}>Name of Director</th>
                  <th style={{ backgroundColor: "#fbfcfd", color: "#111", padding: "1rem", fontWeight: 600, borderBottom: "2px solid rgba(0,0,0,0.08)" }}>Nature of Directorship</th>
                  <th style={{ backgroundColor: "#fbfcfd", color: "#111", padding: "1rem", fontWeight: 600, borderBottom: "2px solid rgba(0,0,0,0.08)" }}>Position</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)" }}>1</td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)", fontWeight: 500 }}>Mr. J.L. Gambhir</td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)" }}>Independent Director</td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)" }}>Chairperson</td>
                </tr>
                <tr>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)" }}>2</td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)", fontWeight: 500 }}>Mr. H.M. Lalani</td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)" }}>Non-Executive Director</td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)" }}>Member</td>
                </tr>
                <tr>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)" }}>3</td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)", fontWeight: 500 }}>Mr. S.L. Choudhary</td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)" }}>Non-Executive Director</td>
                  <td style={{ padding: "1rem", borderBottom: "1px solid rgba(0,0,0,0.08)", color: "rgba(17,17,17,0.75)" }}>Member</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ),
    },
  ];

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111", minHeight: "100vh" }}>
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
          zIndex: 0,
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
            backgroundColor: "#ffffff",
          }}
        >
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div className="label is-black" data-reveal="true" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none', alignSelf: 'flex-start' }}>
                  <div className="icon-embed-custom w-embed">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                      <circle cx={2} cy={2} r={2} fill="currentColor" />
                    </svg>
                  </div>
                  <div className="t-label-1-rg text-weight-semibold">LEGAL</div>
                </div>

                <h1
                  data-reveal="true"
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    fontWeight: 800,
                    lineHeight: 1.1,
                    letterSpacing: "-0.02em",
                    color: "#111111",
                    margin: 0,
                  }}
                >
                  CSR <span style={{ color: "#C6203F" }}>Policy</span>
                </h1>

                <div
                  data-reveal="true"
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "2rem",
                    marginTop: "2rem",
                    paddingTop: "2rem"
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <span style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px", color: "rgba(17,17,17,0.5)", fontWeight: 600 }}>
                      Last Updated
                    </span>
                    <span style={{ fontSize: "1.05rem", color: "#111111", fontWeight: 500 }}>
                      23 June 2026
                    </span>
                  </div>
                  
                  <div style={{ width: "1px", height: "32px", backgroundColor: "rgba(0,0,0,0.1)" }}></div>
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    <span style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px", color: "rgba(17,17,17,0.5)", fontWeight: 600 }}>
                      Effective Date
                    </span>
                    <span style={{ fontSize: "1.05rem", color: "#111111", fontWeight: 500 }}>
                      23 June 2026
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTENT SECTION */}
        <section style={{ padding: "5rem 0", backgroundColor: "#fbfcfd" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              
              {/* Introduction Text Block */}
              <div style={{ marginBottom: "4rem" }}>
                <h2 style={{ fontSize: "2.25rem", fontWeight: 700, marginBottom: "1.5rem", color: "#111111", letterSpacing: "-0.02em" }}>
                  CSR Policy Overview
                </h2>
                <div style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "1.1rem", lineHeight: 1.7 }}>
                  {introContent}
                </div>
              </div>

              {/* Stack of Sections */}
              <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                {sections.map((section, idx) => (
                    <div 
                      key={idx}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        borderBottom: idx !== sections.length - 1 ? "1px solid rgba(0,0,0,0.08)" : "none",
                        paddingBottom: idx !== sections.length - 1 ? "2rem" : "0"
                      }}
                    >
                      <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "1rem", color: "#111111", letterSpacing: "-0.01em" }}>
                        {section.title}
                      </h3>
                      <div style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                        {section.content}
                      </div>
                    </div>
                ))}
              </div>

            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
