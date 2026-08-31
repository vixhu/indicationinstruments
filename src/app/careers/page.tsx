import React from "react";
import { Metadata } from "next";
import { fetchCareers, formatEmploymentType } from "@/lib/careers";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await fetchCareers();
  return {
    title: seo?.meta_title || "Careers | Indication Instruments",
    description:
      seo?.meta_description ||
      "Join Indication Instruments to help engineer the future of displays, instrument clusters, and sensors.",
  };
}

const perks = [
  { title: "Health & Wellness", desc: "Comprehensive health coverage for you and your family." },
  { title: "Continuous Learning", desc: "Sponsored training, workshops, and skill development programs." },
  { title: "Work-Life Balance", desc: "Flexible hours and generous paid time off policies." },
  { title: "Global Opportunities", desc: "Chance to work with international teams across US, UK, and ANZ." },
];

export default async function CareersPage() {
  const { data: jobs } = await fetchCareers();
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

      <style>{`
        @media screen and (max-width: 991px) {
          .careers-main-hero {
            padding-top: 3.5rem !important;
            padding-bottom: 3.5rem !important;
          }
        }
      `}</style>
      <main className="relative z-10">
        {/* HERO SECTION */}
        <section
          className="careers-main-hero"
          style={{
            position: "relative",
            paddingTop: "10rem",
            paddingBottom: "10rem",
            backgroundColor: "#ffffff",
            overflow: "hidden"
          }}
        >
          {/* Background Video */}
          <video
            src="/assets/indication/indication%20video.mp4"
            autoPlay
            muted
            loop
            playsInline
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
              opacity: 0.6
            }}
          />
          {/* Overlay for better text readability */}
          <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1 }} />

          <div className="padding-global relative" style={{ zIndex: 2 }}>
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "flex-start", textAlign: "left", maxWidth: "800px" }}>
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
                  <div className="t-label-1-rg text-weight-semibold">CAREERS</div>
                </div>

                <h1
                  data-reveal="true"
                  className="t-heading-1-md"
                  style={{
                    color: "#ffffff",
                    margin: 0,
                    textShadow: "0 4px 16px rgba(0,0,0,0.4)"
                  }}
                >
                  Shaping the Future of <br />
                  <span className="text-brand-red whitespace-nowrap">Vehicle Instrumentation.</span>
                </h1>

                <p
                  data-reveal="true"
                  style={{
                    fontSize: "1.25rem",
                    lineHeight: 1.6,
                    color: "rgba(255, 255, 255, 0.9)",
                    textShadow: "0 2px 10px rgba(0,0,0,0.4)"
                  }}
                >
                  Join a diverse, innovative team driven by precision and excellence. At Indication Instruments, we're building the technology that powers the world's most demanding industries.
                </p>

                <div style={{ marginTop: "2rem" }}>
                  <a href="#open-positions" style={{
                    display: "inline-block",
                    backgroundColor: "#ffffff",
                    color: "#111111",
                    padding: "1rem 2rem",
                    borderRadius: "8px",
                    fontWeight: 600,
                    textDecoration: "none",
                    transition: "background-color 0.2s"
                  }}>
                    View Open Positions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CULTURE SECTION */}
        <section style={{ padding: "6rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#fbfcfd" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "4rem", alignItems: "center" }}>

                {/* Left Content */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none' }}>
                      <div className="icon-embed-custom w-embed">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img"><circle cx={2} cy={2} r={2} fill="currentColor" /></svg>
                      </div>
                      <div className="t-label-1-rg text-weight-semibold">OUR CULTURE</div>
                    </div>
                  </div>
                  <h2 data-reveal="true" style={{ fontSize: "2.25rem", fontWeight: 700, lineHeight: 1.2, color: "#111111", margin: 0 }}>
                    Driven by Innovation,<br /> Rooted in Family Values.
                  </h2>
                  <p data-reveal="true" style={{ color: "rgba(17, 17, 17, 0.75)", fontSize: "1.1rem", lineHeight: 1.7, margin: 0 }}>
                    As a 100% debt-free company with over 48 years of history, we provide unparalleled stability. Our culture emphasizes ethical practices, diversity, and continuous learning, ensuring everyone has the opportunity to thrive and lead.
                  </p>
                </div>

                {/* Right Grid Highlights */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                  {[
                    { title: "Diversity", value: "Top Employer for Women" },
                    { title: "Stability", value: "100% Debt-Free" },
                    { title: "Global", value: "Teams across 6 Continents" },
                    { title: "Expertise", value: "48+ Years of Leadership" }
                  ].map((stat, i) => (
                    <div key={i} style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid rgba(0, 0, 0, 0.08)",
                      borderRadius: "16px",
                      padding: "1.5rem",
                      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03)"
                    }}>
                      <div style={{ color: "#C6203F", fontSize: "0.85rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "0.5rem" }}>
                        {stat.title}
                      </div>
                      <div style={{ fontSize: "1.1rem", fontWeight: 600, color: "#111111", lineHeight: 1.4 }}>
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section style={{ padding: "6rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ marginBottom: "4rem", textAlign: "center" }}>
                <h2 data-reveal="true" style={{ fontSize: "2.5rem", fontWeight: 700, color: "#111111", marginBottom: "1rem" }}>
                  Why Join Indication Instruments?
                </h2>
                <p data-reveal="true" style={{ fontSize: "1.1rem", color: "rgba(17, 17, 17, 0.7)", maxWidth: "600px", margin: "0 auto" }}>
                  We believe that taking care of our team is the first step to engineering excellence.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem" }}>
                {perks.map((perk, idx) => (
                  <div key={idx} style={{
                    background: "linear-gradient(180deg, #ffffff 0%, #fffcfd 100%)",
                    border: "1px solid rgba(198, 32, 63, 0.1)",
                    borderRadius: "24px",
                    padding: "2.5rem",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.03)"
                  }}>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem", color: "#111111" }}>
                      {perk.title}
                    </h3>
                    <p style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>
                      {perk.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* OPEN POSITIONS SECTION */}
        <section id="open-positions" style={{ padding: "6rem 0", position: "relative", backgroundColor: "#ffffff", overflow: "hidden" }}>
          <div className="padding-global relative z-10">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ marginBottom: "4rem", textAlign: "center" }}>
                <h2 data-reveal="true" style={{ fontSize: "2.5rem", fontWeight: 700, color: "#111111", marginBottom: "1rem" }}>
                  Open Positions
                </h2>
                <p data-reveal="true" style={{ fontSize: "1.1rem", color: "rgba(17, 17, 17, 0.7)", maxWidth: "600px", margin: "0 auto" }}>
                  Find your place among our innovative teams globally.
                </p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2rem" }}>
                {jobs.length === 0 && (
                  <p style={{ gridColumn: "1 / -1", textAlign: "center", color: "rgba(17, 17, 17, 0.7)" }}>
                    There are no open positions right now. Please check back soon.
                  </p>
                )}
                {jobs.map((job) => (
                  <div key={job.id} style={{
                    backgroundColor: "#ffffff",
                    color: "#111111",
                    borderRadius: "16px",
                    padding: "2rem",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03)",
                    display: "flex",
                    flexDirection: "column",
                    transition: "transform 0.2s, box-shadow 0.2s"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", marginBottom: "0.5rem" }}>
                      <div style={{ color: "#C6203F", fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px" }}>
                        {job.department}
                      </div>
                      {job.featured && (
                        <span style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.6px", textTransform: "uppercase", color: "#C6203F", backgroundColor: "rgba(198, 32, 63, 0.08)", padding: "0.25rem 0.5rem", borderRadius: "999px" }}>
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "1.5rem", lineHeight: 1.3 }}>
                      {job.title}
                    </h3>

                    <div style={{ marginTop: "auto" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem", fontSize: "0.9rem", color: "rgba(17, 17, 17, 0.7)" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        {job.location}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "0.9rem", color: "rgba(17, 17, 17, 0.7)" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                        {formatEmploymentType(job.employment_type)}
                        {job.experience_min_years ? ` · ${job.experience_min_years}` : ""}
                      </div>

                      <a href={`/careers/${job.slug}`} style={{
                        display: "block",
                        textAlign: "center",
                        backgroundColor: "#111111",
                        color: "#ffffff",
                        padding: "0.75rem 1rem",
                        borderRadius: "8px",
                        fontWeight: 600,
                        textDecoration: "none",
                        transition: "opacity 0.2s"
                      }}>
                        View Details
                      </a>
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
