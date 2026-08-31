import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  fetchCareerBySlug,
  formatEmploymentType,
  formatSalary,
  getJobDescriptionHtml,
} from "@/lib/careers";
import ApplicationForm from "./ApplicationForm";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await fetchCareerBySlug(slug);
  if (!result?.data) {
    return { title: "Role Not Found | Indication Instruments" };
  }
  const job = result.data;
  const title = result.seo?.meta_title || `${job.title} | Careers`;
  const description =
    result.seo?.meta_description ||
    `Apply for ${job.title} at Indication Instruments. ${job.location}.`;
  return { title, description };
}

export default async function JobDetailsPage({ params }: Props) {
  const { slug } = await params;
  const result = await fetchCareerBySlug(slug);
  if (!result?.data) notFound();

  const job = result.data;
  const descriptionHtml = getJobDescriptionHtml(job);

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111", minHeight: "100vh" }}>
      <style>{`
        @media screen and (max-width: 991px) {
          .careers-hero-section {
            padding-top: 2.5rem !important;
          }
          .careers-hero-title {
            font-size: 2.25rem !important;
          }
        }
        @media (min-width: 992px) {
          .job-details-grid {
            display: grid;
            grid-template-columns: 1fr 400px;
            gap: 8rem;
            align-items: start;
          }
          .sticky-form {
            position: sticky;
            top: 6.5rem;
            margin-top: 0;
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

        .job-description-html h2 {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0 0 1.5rem;
        }
        .job-description-html h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0 0 1rem;
        }
        .job-description-html p {
          font-size: 1.05rem;
          line-height: 1.8;
          color: rgba(17, 17, 17, 0.7);
          margin-bottom: 1rem;
        }
        .job-description-html p:has(br:only-child),
        .job-description-html p:empty {
          display: none;
        }
        .job-description-html ul {
          padding-left: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 2.5rem;
          list-style-type: disc;
        }
        .job-description-html li {
          font-size: 1.05rem;
          line-height: 1.6;
          color: rgba(17, 17, 17, 0.7);
        }
        .job-description-html li.ql-indent-1 {
          margin-left: 1.5rem;
          list-style-type: circle;
        }
      `}</style>

      <section
        className="careers-hero-section"
        style={{
          position: "relative",
          paddingTop: "6.5rem",
          paddingBottom: "2.5rem",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "relative", zIndex: 10, width: "100%" }}>
          <div className="padding-global">
            <div
              className="container-large"
              style={{ maxWidth: "1280px", margin: "0 auto" }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "1.5rem",
                  maxWidth: "900px",
                }}
              >
                <div
                  className="label is-black"
                  style={{
                    backgroundColor: "#C6203F",
                    color: "#ffffff",
                    border: "none",
                    alignSelf: "flex-start",
                  }}
                >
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
                  <div className="t-label-1-rg text-weight-semibold" style={{ textTransform: "uppercase" }}>
                    {job.department}
                  </div>
                </div>

                <h1
                  data-reveal="true"
                  className="careers-hero-title t-heading-1-md"
                  style={{ margin: 0 }}
                >
                  {job.title}
                </h1>
                <p style={{ margin: 0, color: "rgba(17, 17, 17, 0.65)", fontSize: "1rem" }}>
                  {job.location}
                  {job.employment_type ? ` · ${formatEmploymentType(job.employment_type)}` : ""}
                  {job.experience_min_years ? ` · ${job.experience_min_years}` : ""}
                  {formatSalary(job) ? ` · ${formatSalary(job)}` : ""}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="relative z-10" style={{ padding: "4rem 0 8rem", backgroundColor: "#fbfcfd" }}>
        <div className="padding-global">
          <div className="container-large" style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div className="job-details-grid">
              <div
                className="job-description-html"
                dangerouslySetInnerHTML={{ __html: descriptionHtml }}
              />

              <div className="sticky-form">
                <ApplicationForm roleName={job.title} formId={job.form_id} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
