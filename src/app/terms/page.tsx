import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | Veethree (Indication Instruments Limited)",
  description: "Terms and Conditions for Indication Instruments Limited.",
};

export default function TermsPage() {
  const introContent = (
    <>
      <p style={{ marginBottom: "1rem" }}>
        These Terms and Conditions govern access to and use of{" "}
        <a href="https://indicationinstruments.com/" style={{ color: "#C6203F", textDecoration: "underline" }}>
          https://indicationinstruments.com/
        </a>
        , owned and operated by <br />Indication Instruments Limited ("Indication Instruments", "Veethree", "we", "our", or "us").
      </p>
      <p>
        By accessing, browsing, or using the Website, users agree to comply with these Terms. If a user does not agree with any part of these Terms, they should discontinue use of the Website.
      </p>
    </>
  );

  const sections = [
    {
      title: "About Us",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>
            Indication Instruments Limited operates under the brand name Veethree and has been manufacturing precision instruments since 1976. The company is incorporated and operates according to the laws of India.
          </p>
          <p>The Website provides information about the company, products, technologies, services, and related business activities.</p>
        </>
      ),
    },
    {
      title: "Use of the Website",
      content: (
        <>
          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Permitted Use</h4>
          <p style={{ marginBottom: "1rem" }}>
            The Website may only be accessed and used for lawful purposes and in accordance with these Terms. Users must use the Website responsibly and must not interfere with its operation or the rights of other users.
          </p>
          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Prohibited Activities</h4>
          <p style={{ marginBottom: "0.5rem" }}>Users must not:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Violate applicable local, national, or international laws or regulations.</li>
            <li>Upload, transmit, or distribute malicious software, viruses, worms, Trojan horses, or harmful code.</li>
            <li>Attempt unauthorized access to the Website, servers, databases, or related systems.</li>
            <li>Interfere with or disrupt Website security or functionality.</li>
            <li>Harvest, scrape, or collect personal information without permission.</li>
            <li>Copy, reproduce, distribute, modify, or commercially exploit Website content unless expressly permitted.</li>
            <li>Send unsolicited advertising, spam, or promotional communications through the Website.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Intellectual Property",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>
            All Website content, including text, images, graphics, logos, icons, product information, technical documentation, videos, software, and Website design, is owned by or licensed to Indication Instruments Limited and protected by applicable copyright, trademark, and other intellectual-property laws.
          </p>
          <p style={{ marginBottom: "0.75rem" }}>Users may view, download, or print content solely for personal, informational, and non-commercial purposes.</p>
          <p>Users may not reproduce, modify, distribute, publish, transmit, create derivative works from, or commercially exploit Website content without prior written permission.</p>
        </>
      ),
    },
    {
      title: "Product Information",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>Reasonable efforts are made to keep Website information accurate and current. However:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Product specifications may change without prior notice.</li>
            <li>Product images are illustrative and may differ from actual products.</li>
            <li>Technical specifications, availability, and features may vary by region or product version.</li>
            <li>Website information does not constitute a legally binding offer to sell a product or service.</li>
            <li>Purchases and commercial transactions are governed by separate contractual agreements.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Disclaimer",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>The Website and all content are provided on an "as is" and "as available" basis.</p>
          <p style={{ marginBottom: "0.75rem" }}>To the maximum extent permitted by law, Indication Instruments makes no warranties or representations regarding:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Uninterrupted Website availability.</li>
            <li>Freedom from viruses or harmful components.</li>
            <li>Accuracy, completeness, or reliability of Website content.</li>
            <li>Suitability for any particular purpose.</li>
          </ul>
          <p style={{ marginTop: "1rem", marginBottom: 0 }}>Use of the Website is entirely at the user's own risk.</p>
        </>
      ),
    },
    {
      title: "Limitation of Liability",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>
            To the fullest extent permitted by law, Indication Instruments Limited shall not be liable for direct, indirect, incidental, consequential, special, or punitive damages arising from or relating to:
          </p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Use of or inability to use the Website.</li>
            <li>Errors or omissions in Website content.</li>
            <li>Loss of business, revenue, profits, or data.</li>
            <li>Website interruptions or technical failures.</li>
            <li>Security breaches beyond the company's reasonable control.</li>
          </ul>
          <p style={{ marginTop: "1rem", marginBottom: 0 }}>Nothing in these Terms excludes liability where such exclusion is prohibited by applicable law.</p>
        </>
      ),
    },
    {
      title: "Third-Party Websites",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>The Website may contain links to third-party websites for convenience.</p>
          <p>
            Such links do not imply endorsement. Indication Instruments is not responsible for the availability, content, security, or privacy practices of third-party websites. Users access such websites at their own discretion.
          </p>
        </>
      ),
    },
    {
      title: "Analytics and Data Collection",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>To improve Website performance and usability, the Website uses:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Microsoft Clarity</li>
            <li>Google Analytics</li>
          </ul>
          <p style={{ marginTop: "1rem", marginBottom: "0.75rem" }}>These services collect information about how visitors interact with the Website.</p>
          <p>Further details about the information collected and how it is processed are available in the Privacy Policy and Cookies Policy.</p>
        </>
      ),
    },
    {
      title: "Privacy",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>Use of the Website is also governed by the Privacy Policy and Cookies Policy.</p>
          <p>By using the Website, users acknowledge that their information may be collected, processed, and stored in accordance with those policies.</p>
        </>
      ),
    },
    {
      title: "Accuracy of Website Content",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>While the company strives to maintain accurate and up-to-date information, it does not guarantee that all Website content is complete, current, or error-free.</p>
          <p>The company reserves the right to modify, update, or remove Website information without prior notice.</p>
        </>
      ),
    },
    {
      title: "Governing Law",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>These Terms shall be governed by and interpreted according to the laws of India.</p>
          <p>Any disputes arising from or relating to these Terms or use of the Website shall be subject to the exclusive jurisdiction of the competent courts in India.</p>
        </>
      ),
    },
    {
      title: "Changes to These Terms",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>The company may revise these Terms from time to time to reflect changes in its business, legal obligations, or Website functionality.</p>
          <p style={{ marginBottom: "0.75rem" }}>Updated versions will be published on this page together with a revised Last Updated date.</p>
          <p>Continued use of the Website following any changes constitutes acceptance of the updated Terms.</p>
        </>
      ),
    },
    {
      title: "Severability",
      content: (
        <>
          <p>If any provision of these Terms is found to be invalid, unlawful, or unenforceable, the remaining provisions shall continue in full force and effect.</p>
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
                  Terms and <span style={{ color: "#C6203F" }}>Conditions</span>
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
