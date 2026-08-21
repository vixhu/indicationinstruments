import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Veethree (Indication Instruments Limited)",
  description: "Privacy Policy for Indication Instruments Limited.",
};

export default function PrivacyPolicyPage() {
  const introContent = (
    <>
      <p style={{ marginBottom: "1rem" }}>
        Indication Instruments Limited ("Indication Instruments", "Veethree", "we", "our", or "us") values user privacy and is committed to protecting personal information.
      </p>
      <p style={{ marginBottom: "1rem" }}>
        This Privacy Policy describes how personal information is collected, used, stored, disclosed, and protected when users access or use{" "}
        <a href="https://indicationinstruments.com/" style={{ color: "#C6203F", textDecoration: "underline" }}>
          https://indicationinstruments.com/
        </a>
        .
      </p>
      <p>
        By accessing or using the Website, users acknowledge that they have read and understood this Privacy Policy.
      </p>
    </>
  );

  const sections = [
    {
      title: "About Us",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>
            Indication Instruments Limited operates under the brand name Veethree and has been manufacturing precision instruments since 1976.
          </p>
          <p style={{ marginBottom: "0.75rem" }}>
            Indication Instruments Limited acts as the data controller for personal information collected through the Website.
          </p>
          <p>
            For privacy-related questions or requests:<br />
            <strong style={{ color: "#111" }}>Email:</strong>{" "}
            <a href="mailto:info@indicationinstruments.com" style={{ color: "#C6203F", textDecoration: "underline" }}>
              info@indicationinstruments.com
            </a>
          </p>
        </>
      ),
    },
    {
      title: "Information We Collect",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>We collect personal information voluntarily provided when users:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1.5rem 0" }}>
            <li>Submit an enquiry through contact forms.</li>
            <li>Request a quotation or product catalogue.</li>
            <li>Apply for employment through the Careers section.</li>
            <li>Subscribe to newsletters or marketing communications.</li>
            <li>Communicate through forms available on the Website.</li>
          </ul>

          <p style={{ marginBottom: "0.5rem" }}>Depending on the interaction, collected information may include:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1.5rem 0" }}>
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company name</li>
            <li>Job title</li>
            <li>Address, where applicable</li>
            <li>Any information voluntarily included in a message or enquiry</li>
          </ul>

          <p style={{ marginBottom: "0.5rem" }}>When users visit the Website, certain technical information may also be collected automatically, including:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1.5rem 0" }}>
            <li>IP address</li>
            <li>Approximate geographic location</li>
            <li>Browser type and version</li>
            <li>Operating system</li>
            <li>Device type</li>
            <li>Screen resolution</li>
            <li>Pages viewed</li>
            <li>Navigation behaviour</li>
            <li>Session duration</li>
            <li>Referring websites or search engines</li>
            <li>Date and time of visit</li>
          </ul>
          
          <p>This information helps improve Website performance, usability, and security.</p>
        </>
      ),
    },
    {
      title: "Analytics and Tracking Technologies",
      content: (
        <>
          <p style={{ marginBottom: "1rem" }}>
            The Website uses third-party analytics services to understand how visitors interact with the Website and improve the user experience.
          </p>
          
          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Microsoft Clarity</h4>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1.5rem 0" }}>
            <li>Used to analyse user behaviour through heatmaps and session recordings.</li>
            <li>May collect information such as mouse movements, clicks, scrolling behaviour, and device information.</li>
            <li>Used to improve Website usability.</li>
          </ul>

          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Google Analytics 4 (GA4)</h4>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Used to understand Website traffic, visitor engagement, and overall Website performance.</li>
            <li>Uses cookies and similar technologies to collect information about Website usage.</li>
            <li>Data may be processed on Google's servers located in different jurisdictions.</li>
            <li>Users may disable Google Analytics tracking by installing Google's Analytics Opt-out Browser Add-on.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Cookies",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>The Website uses cookies and similar technologies to:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Enhance functionality.</li>
            <li>Analyse traffic.</li>
            <li>Improve the browsing experience.</li>
          </ul>
          <p>
            For detailed information about cookies and how users can manage their preferences, refer users to the Cookie Policy.
          </p>
        </>
      ),
    },
    {
      title: "How We Use Your Information",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>Information collected may be used to:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Respond to enquiries and customer support requests.</li>
            <li>Process product catalogue and quotation requests.</li>
            <li>Evaluate job applications.</li>
            <li>Improve the Website and user experience.</li>
            <li>Analyse Website performance and visitor behaviour.</li>
            <li>Send newsletters or promotional communications where consent has been provided.</li>
            <li>Maintain Website security and prevent fraudulent activities.</li>
            <li>Comply with legal and regulatory obligations.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Legal Basis for Processing",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>Where required by applicable law, personal information may be processed on one or more of the following legal grounds:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>User consent.</li>
            <li>Performance of a contract or pre-contractual request.</li>
            <li>Legitimate business interests.</li>
            <li>Compliance with legal obligations.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Data Retention",
      content: (
        <>
          <p style={{ marginBottom: "1rem" }}>
            Personal information is retained only for as long as necessary to fulfil the purposes described in this Privacy Policy or to comply with legal requirements.
          </p>
          
          <p style={{ marginBottom: "0.5rem" }}>General retention periods:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Contact and enquiry submissions: up to 2 years.</li>
            <li>Recruitment-related information: up to 2 years.</li>
            <li>Website analytics data: generally up to 26 months, unless configured otherwise.</li>
          </ul>
          
          <p>When information is no longer required, it is securely deleted or anonymised.</p>
        </>
      ),
    },
    {
      title: "Sharing of Information",
      content: (
        <>
          <p style={{ marginBottom: "1rem" }}>
            Indication Instruments does not sell, rent, or trade personal information.
          </p>
          
          <p style={{ marginBottom: "0.5rem" }}>Information may be shared with:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Analytics providers.</li>
            <li>Website hosting and IT service providers.</li>
            <li>Cloud infrastructure providers.</li>
            <li>Professional advisers.</li>
            <li>Government or regulatory authorities where legally required.</li>
          </ul>
          
          <p>Service providers are required to maintain appropriate safeguards for the protection of personal information.</p>
        </>
      ),
    },
    {
      title: "International Data Transfers",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>Some service providers may process information outside India.</p>
          <p>
            Where international transfers occur, Indication Instruments takes reasonable steps to ensure personal information remains protected through appropriate contractual and organisational safeguards.
          </p>
        </>
      ),
    },
    {
      title: "Your Rights",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>Subject to applicable laws, users may have the right to:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Access personal information held about them.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of personal information.</li>
            <li>Restrict or object to certain processing activities.</li>
            <li>Withdraw consent where processing relies on consent.</li>
            <li>Lodge a complaint with the relevant data protection authority.</li>
          </ul>
          
          <p>
            To exercise these rights:<br />
            <strong style={{ color: "#111" }}>Email:</strong>{" "}
            <a href="mailto:info@indicationinstruments.com" style={{ color: "#C6203F", textDecoration: "underline" }}>
              info@indicationinstruments.com
            </a>
          </p>
        </>
      ),
    },
    {
      title: "Information Security",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>Indication Instruments implements appropriate technical, administrative, and organisational measures to safeguard personal information against:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Unauthorised access.</li>
            <li>Unauthorised disclosure.</li>
            <li>Alteration.</li>
            <li>Destruction.</li>
          </ul>
          <p>
            Although reasonable efforts are made to protect information, no method of electronic transmission or storage can be guaranteed to be completely secure.
          </p>
        </>
      ),
    },
    {
      title: "Third-Party Websites",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>The Website may contain links to third-party websites for convenience.</p>
          <p style={{ marginBottom: "0.75rem" }}>Indication Instruments is not responsible for the privacy practices or content of external websites.</p>
          <p>Users are encouraged to review the respective privacy policies of third-party websites before providing personal information.</p>
        </>
      ),
    },
    {
      title: "Updates to This Privacy Policy",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>The Privacy Policy may be updated periodically to reflect changes in:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Business practices.</li>
            <li>Legal requirements.</li>
            <li>Technology.</li>
          </ul>
          <p style={{ marginBottom: "0.75rem" }}>
            Any updates will be published on the page together with the revised Effective Date and Last Updated date.
          </p>
          <p>Continued use of the Website after updates constitutes acceptance of the revised Privacy Policy.</p>
        </>
      ),
    },
    {
      title: "Contact Us",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>Indication Instruments Limited</p>
          <p style={{ marginBottom: "0.5rem" }}>
            <strong style={{ color: "#111" }}>Website:</strong>{" "}
            <a href="https://indicationinstruments.com/" style={{ color: "#C6203F", textDecoration: "underline" }}>
              https://indicationinstruments.com/
            </a>
          </p>
          <p>
            <strong style={{ color: "#111" }}>Email:</strong>{" "}
            <a href="mailto:info@indicationinstruments.com" style={{ color: "#C6203F", textDecoration: "underline" }}>
              info@indicationinstruments.com
            </a>
          </p>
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
                  Privacy <span style={{ color: "#C6203F" }}>Policy</span>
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
                  Introduction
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
