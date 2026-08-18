"use client";

import React, { useState, useEffect, use } from "react";
import { jobsData, Job } from "../../../data/jobs";
import { useRouter } from "next/navigation";

export default function JobDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const router = useRouter();
  const unwrappedParams = use(params);
  const [job, setJob] = useState<Job | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const foundJob = jobsData.find((j) => j.slug === unwrappedParams.slug);
    if (foundJob) {
      setJob(foundJob);
    } else {
      router.push("/careers");
    }
  }, [unwrappedParams.slug, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (!job) {
    return <div style={{ padding: "10rem 0", textAlign: "center" }}>Loading...</div>;
  }

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111", minHeight: "100vh" }}>
      <section style={{ padding: "4rem 0 8rem 0" }}>
        <div className="padding-global">
          <div className="container-large" style={{ maxWidth: "1300px", margin: "0 auto" }}>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "4rem", alignItems: "start" }}>
              {/* Responsive layout: we'll use a media query trick or just standard grid layout */}
              <style>{`
                @media (min-width: 992px) {
                  .job-details-grid {
                    display: grid;
                    grid-template-columns: 1fr 400px;
                    gap: 8rem;
                    align-items: start;
                  }
                  .sticky-form {
                    position: sticky;
                    top: 2rem;
                    margin-top: 5rem;
                  }
                }
                
                input[type="file"]::file-selector-button {
                  background-color: #3b82f6;
                  color: white;
                  border: none;
                  padding: 0.5rem 1rem;
                  border-radius: 4px;
                  font-weight: 600;
                  font-size: 0.85rem;
                  margin-right: 1rem;
                  cursor: pointer;
                  transition: background-color 0.2s;
                }
                input[type="file"]::file-selector-button:hover {
                  background-color: #2563eb;
                }
              `}</style>
              
              <div className="job-details-grid">
                
                {/* Left Column: Job Info */}
                <div>
                  {/* Department Label */}
                  <div style={{ marginTop: "2.5rem", marginBottom: "1.5rem" }}>
                    <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none', display: 'inline-flex', alignItems: 'center' }}>
                      <div className="icon-embed-custom w-embed">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                          <circle cx={2} cy={2} r={2} fill="currentColor" />
                        </svg>
                      </div>
                      <div className="t-label-1-rg text-weight-semibold">
                        {job.department}
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h1 style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)", fontWeight: 700, lineHeight: 1.2, color: "#111111", marginBottom: "3rem" }}>
                    {job.title}
                  </h1>

                  {/* Optional "Career Description" header */}
                  <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem" }}>Career Description</h2>

                  {job.aboutCompany && (
                    <>
                      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem" }}>About the Company</h3>
                      <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "rgba(17, 17, 17, 0.7)", marginBottom: "2.5rem" }}>
                        {job.aboutCompany}
                      </p>
                    </>
                  )}

                  {job.jobSummary && (
                    <>
                      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem" }}>Job Summary</h3>
                      <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "rgba(17, 17, 17, 0.7)", marginBottom: "2.5rem" }}>
                        {job.jobSummary}
                      </p>
                    </>
                  )}

                  {!job.jobSummary && job.description && (
                    <>
                      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem" }}>About the Role</h3>
                      <p style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "rgba(17, 17, 17, 0.7)", marginBottom: "2.5rem" }}>
                        {job.description}
                      </p>
                    </>
                  )}

                  {job.responsibilities && job.responsibilities.length > 0 && (
                    <>
                      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem" }}>Key Responsibilities</h3>
                      <ul style={{ paddingLeft: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2.5rem", listStyleType: "disc" }}>
                        {job.responsibilities.map((req, idx) => (
                          <li key={idx} style={{ fontSize: "1.05rem", lineHeight: 1.6, color: "rgba(17, 17, 17, 0.7)" }}>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {job.qualifications && job.qualifications.length > 0 && (
                    <>
                      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem" }}>Essential Skills & Qualifications</h3>
                      <ul style={{ paddingLeft: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2.5rem", listStyleType: "disc" }}>
                        {job.qualifications.map((req, idx) => (
                          <li key={idx} style={{ fontSize: "1.05rem", lineHeight: 1.6, color: "rgba(17, 17, 17, 0.7)" }}>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {!job.qualifications && job.requirements && job.requirements.length > 0 && (
                    <>
                      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem" }}>Requirements</h3>
                      <ul style={{ paddingLeft: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2.5rem", listStyleType: "disc" }}>
                        {job.requirements.map((req, idx) => (
                          <li key={idx} style={{ fontSize: "1.05rem", lineHeight: 1.6, color: "rgba(17, 17, 17, 0.7)" }}>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {job.preferredSkills && job.preferredSkills.length > 0 && (
                    <>
                      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem" }}>Preferred Skills</h3>
                      <ul style={{ paddingLeft: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2.5rem", listStyleType: "disc" }}>
                        {job.preferredSkills.map((req, idx) => (
                          <li key={idx} style={{ fontSize: "1.05rem", lineHeight: 1.6, color: "rgba(17, 17, 17, 0.7)" }}>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {job.benefits && job.benefits.length > 0 && (
                    <>
                      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem" }}>Benefits</h3>
                      <ul style={{ paddingLeft: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2.5rem", listStyleType: "disc" }}>
                        {job.benefits.map((req, idx) => (
                          <li key={idx} style={{ fontSize: "1.05rem", lineHeight: 1.6, color: "rgba(17, 17, 17, 0.7)" }}>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>

                {/* Right Column: Application Form */}
                <div className="sticky-form">
                  <div id="apply" style={{ 
                    backgroundColor: "#ffffff", 
                    border: "1px solid #e5e7eb", 
                    borderRadius: "8px", 
                    padding: "2rem", 
                    width: "100%",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
                  }}>
                    <div style={{ marginBottom: "1.5rem" }}>
                      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, margin: 0, color: "#374151" }}>Application Form</h2>
                    </div>
                    
                    {isSuccess ? (
                      <div style={{ backgroundColor: "#e6f4ea", color: "#137333", padding: "2rem", borderRadius: "8px", textAlign: "center", fontWeight: 600 }}>
                        <svg style={{ display: "inline-block", marginBottom: "1rem" }} width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        <p style={{ fontSize: "1.1rem", margin: 0 }}>Application Submitted Successfully!</p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                        
                        <div>
                          <label style={{ display: "block", fontSize: "0.7rem", fontWeight: 600, marginBottom: "0.5rem", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" }}>YOUR NAME *</label>
                          <input type="text" required style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", border: "1px solid #e5e7eb", backgroundColor: "#f3f4f6", fontSize: "0.95rem", outline: "none", color: "#374151" }} placeholder="Arun" />
                        </div>
                        
                        <div>
                          <label style={{ display: "block", fontSize: "0.7rem", fontWeight: 600, marginBottom: "0.5rem", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" }}>YOUR EMAIL *</label>
                          <input type="email" required style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", border: "1px solid #e5e7eb", backgroundColor: "#f3f4f6", fontSize: "0.95rem", outline: "none", color: "#374151" }} placeholder="arun@example.com" />
                        </div>

                        <div>
                          <label style={{ display: "block", fontSize: "0.7rem", fontWeight: 600, marginBottom: "0.5rem", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" }}>PHONE</label>
                          <input type="tel" style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", border: "1px solid #e5e7eb", backgroundColor: "#f3f4f6", fontSize: "0.95rem", outline: "none", color: "#374151" }} placeholder="+91 98765 43210" />
                        </div>

                        <div>
                          <label style={{ display: "block", fontSize: "0.7rem", fontWeight: 600, marginBottom: "0.5rem", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" }}>LOCATION</label>
                          <input type="text" style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", border: "1px solid #e5e7eb", backgroundColor: "#f3f4f6", fontSize: "0.95rem", outline: "none", color: "#374151" }} placeholder="Bangalore, Karnataka" />
                        </div>

                        <div>
                          <label style={{ display: "block", fontSize: "0.7rem", fontWeight: 600, marginBottom: "0.5rem", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" }}>RESUME (PDF, MAX 5MB) *</label>
                          <input type="file" required accept=".pdf" style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #e5e7eb", backgroundColor: "#f3f4f6", fontSize: "0.95rem", color: "#374151" }} />
                        </div>

                        <button type="submit" disabled={isSubmitting} style={{
                          backgroundColor: "#3b82f6",
                          color: "#ffffff",
                          padding: "0.875rem",
                          borderRadius: "6px",
                          fontWeight: 600,
                          fontSize: "0.95rem",
                          border: "none",
                          cursor: isSubmitting ? "not-allowed" : "pointer",
                          marginTop: "0.5rem",
                          opacity: isSubmitting ? 0.7 : 1,
                          transition: "opacity 0.2s"
                        }}>
                          {isSubmitting ? "Submitting..." : "Submit Application"}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
