import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | Veethree (Indication Instruments Limited)",
  description: "Cookie Policy for Indication Instruments Limited.",
};

export default function CookiesPolicyPage() {
  const introContent = (
    <>
      <p style={{ marginBottom: "1rem" }}>
        This policy explains how Indication Instruments Limited ("Indication Instruments", "Veethree", "we", "our", or "us") uses cookies and similar technologies when visitors access{" "}
        <a href="https://indicationinstruments.com/" style={{ color: "#C6203F", textDecoration: "underline" }}>
          https://indicationinstruments.com/
        </a>{" "}
        (the "Website").
      </p>
      <p>
        By continuing to browse or use the Website, users consent to the use of cookies as described in this Policy, subject to their cookie preferences where applicable.
      </p>
    </>
  );

  const sections = [
    {
      title: "Your Cookie Consent Status",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>
            Your current cookie consent status is managed automatically by the Website's consent system.
          </p>
          <p>
            Users can view or change their cookie preferences by selecting the cookie settings icon located in the bottom corner of the screen.
          </p>
        </>
      ),
    },
    {
      title: "What Are Cookies?",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>
            Cookies are small text files stored on a computer, smartphone, tablet, or other device when visiting a website.
          </p>
          <p style={{ marginBottom: "0.5rem" }}>Cookies help websites:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Recognise a device.</li>
            <li>Remember preferences.</li>
            <li>Improve functionality.</li>
            <li>Provide insights into how visitors interact with the Website.</li>
          </ul>
          <p>
            Cookies generally do not contain personally identifiable information, but may be associated with personal information where permitted by applicable law.
          </p>
        </>
      ),
    },
    {
      title: "Types of Cookies We Use",
      content: (
        <>
          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Essential Cookies</h4>
          <p style={{ marginBottom: "0.5rem" }}>
            Essential cookies are required for the proper operation of the Website. They enable core functions such as:
          </p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Page navigation.</li>
            <li>Security.</li>
            <li>Form submissions.</li>
            <li>Access to protected areas.</li>
          </ul>
          <p style={{ marginBottom: "1rem" }}>
            These cookies cannot be disabled through the Website's cookie preference settings because they are necessary for the Website to function correctly.
          </p>
          
          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Analytics Cookies</h4>
          <p>
            Analytics cookies help understand how visitors use the Website by collecting information about website traffic, visitor behaviour, and overall performance.
          </p>
        </>
      ),
    },
    {
      title: "Microsoft Clarity",
      content: (
        <>
          <p style={{ marginBottom: "1rem" }}>
            Microsoft Clarity provides behavioural analytics through heatmaps and session recordings to help understand how visitors interact with the Website.
          </p>
          
          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Common cookies:</h4>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>_clck</li>
            <li>_clsk</li>
            <li>CLID</li>
            <li>ANONCHK</li>
            <li>MR</li>
            <li>MUID</li>
            <li>SM</li>
          </ul>

          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Typical duration:</h4>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Session cookies.</li>
            <li>Persistent cookies for up to 1 year.</li>
          </ul>

          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Purpose:</h4>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Heatmaps.</li>
            <li>Session recordings.</li>
            <li>User interaction analysis.</li>
            <li>Website usability improvements.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Google Analytics",
      content: (
        <>
          <p style={{ marginBottom: "1rem" }}>
            Google Analytics helps measure Website usage, understand visitor journeys, and improve the performance of online services.
          </p>
          
          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Common cookies:</h4>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>_ga</li>
            <li>_ga_&lt;container-id&gt;</li>
            <li>_gid</li>
            <li>_gat</li>
          </ul>

          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Typical duration:</h4>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Session cookies.</li>
            <li>Persistent cookies for up to 2 years.</li>
          </ul>

          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Purpose:</h4>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Website traffic analysis.</li>
            <li>Visitor engagement reporting.</li>
            <li>Traffic source attribution.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Functional Cookies",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>
            Functional cookies remember user preferences and settings to provide a more personalised browsing experience. These may remember:
          </p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Language preferences.</li>
            <li>Region or location preferences.</li>
            <li>User interface settings.</li>
            <li>Other Website customisation options.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Marketing and Advertising Cookies",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>
            The Website currently does not use marketing or advertising cookies to deliver targeted advertisements.
          </p>
          <p>
            If advertising or remarketing services are introduced in the future, this Cookies Policy will be updated accordingly.
          </p>
        </>
      ),
    },
    {
      title: "Third-Party Cookies",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>
            Some cookies may be placed by trusted third-party service providers that help operate and improve the Website. These providers maintain their own privacy and cookie policies.
          </p>
          
          <p style={{ marginBottom: "0.5rem" }}>The Website currently uses:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Microsoft Clarity.</li>
            <li>Google Analytics.</li>
          </ul>
          
          <p>
            Users are encouraged to review the privacy policies of these providers for more information about how they process information.
          </p>
        </>
      ),
    },
    {
      title: "Cookie Duration",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>Cookies generally fall into two categories:</p>
          
          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Session Cookies</h4>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Temporary cookies.</li>
            <li>Automatically deleted when the browser is closed.</li>
          </ul>

          <h4 style={{ fontSize: "1.05rem", fontWeight: 700, margin: "1rem 0 0.5rem", color: "#111" }}>Persistent Cookies</h4>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Remain on the user's device for a specified period.</li>
            <li>Can also be manually deleted through browser settings.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Managing Your Cookie Preferences",
      content: (
        <>
          <p style={{ marginBottom: "0.5rem" }}>Users can control how cookies are used on their devices. Most web browsers allow users to:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 1rem 0" }}>
            <li>Block all cookies.</li>
            <li>Accept only first-party cookies.</li>
            <li>Receive notifications before cookies are stored.</li>
            <li>Delete existing cookies.</li>
            <li>Automatically clear cookies when the browser closes.</li>
          </ul>
          
          <p style={{ marginBottom: "1rem" }}>
            Please note that disabling certain cookies may affect Website functionality and performance.
          </p>
          
          <p style={{ marginBottom: "0.5rem" }}>Users may disable analytics tracking through available browser and service-level controls, including:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Google Analytics Opt-out Browser Add-on.</li>
            <li>Microsoft privacy settings to limit Microsoft Clarity data collection.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Do Not Track",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>
            Some browsers support a Do Not Track (DNT) setting that communicates tracking preferences to websites.
          </p>
          <p style={{ marginBottom: "0.5rem" }}>Where supported:</p>
          <ul style={{ paddingLeft: "1.5rem", listStyleType: "disc", margin: "0.5rem 0 0 0" }}>
            <li>Google Analytics and Microsoft Clarity may not fully respond to Do Not Track requests.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Changes to This Cookies Policy",
      content: (
        <>
          <p style={{ marginBottom: "0.75rem" }}>
            This Cookies Policy may be updated from time to time to reflect changes in technology, legal requirements, or business practices.
          </p>
          <p style={{ marginBottom: "0.75rem" }}>
            Updates will be published on this page together with the revised Effective Date.
          </p>
          <p>
            Users are encouraged to review the Policy periodically to remain informed about how cookies are used on the Website.
          </p>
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
                  Cookie <span style={{ color: "#C6203F" }}>Policy</span>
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
