"use client";

import React, { useState } from "react";

interface ApplicationFormProps {
  roleName: string;
  formId?: number | null;
}

export default function ApplicationForm({ roleName, formId }: ApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const form = e.currentTarget;
    const payload = new FormData(form);
    payload.set("role_name", roleName);
    if (formId) payload.set("form_id", String(formId));

    try {
      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: payload,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const message =
          typeof data?.message === "string"
            ? data.message
            : Array.isArray(data?.detail)
              ? data.detail.map((d: { msg?: string }) => d.msg).filter(Boolean).join(" ")
              : "Could not submit application. Please try again.";
        setError(message);
        return;
      }
      setIsSuccess(true);
      form.reset();
    } catch {
      setError("Could not submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="apply"
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        padding: "2rem",
        width: "100%",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
      }}
    >
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 700, margin: 0, color: "#374151" }}>
          Application Form
        </h2>
      </div>

      {isSuccess ? (
        <div
          style={{
            backgroundColor: "#e6f4ea",
            color: "#137333",
            padding: "2rem",
            borderRadius: "8px",
            textAlign: "center",
            fontWeight: 600,
          }}
        >
          <svg
            style={{ display: "inline-block", marginBottom: "1rem" }}
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <p style={{ fontSize: "1.1rem", margin: 0 }}>Application Submitted Successfully!</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontWeight: 600,
                marginBottom: "0.5rem",
                color: "#9ca3af",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              YOUR NAME *
            </label>
            <input
              name="full_name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "6px",
                border: "1px solid #e5e7eb",
                backgroundColor: "#f3f4f6",
                fontSize: "0.95rem",
                outline: "none",
                color: "#374151",
              }}
              placeholder="Arun"
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontWeight: 600,
                marginBottom: "0.5rem",
                color: "#9ca3af",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              YOUR EMAIL *
            </label>
            <input
              name="email"
              type="email"
              required
              maxLength={100}
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "6px",
                border: "1px solid #e5e7eb",
                backgroundColor: "#f3f4f6",
                fontSize: "0.95rem",
                outline: "none",
                color: "#374151",
              }}
              placeholder="arun@example.com"
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontWeight: 600,
                marginBottom: "0.5rem",
                color: "#9ca3af",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              PHONE
            </label>
            <input
              name="phone"
              type="tel"
              maxLength={15}
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "6px",
                border: "1px solid #e5e7eb",
                backgroundColor: "#f3f4f6",
                fontSize: "0.95rem",
                outline: "none",
                color: "#374151",
              }}
              placeholder="+91 98765 43210"
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontWeight: 600,
                marginBottom: "0.5rem",
                color: "#9ca3af",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              LOCATION
            </label>
            <input
              name="location"
              type="text"
              maxLength={50}
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "6px",
                border: "1px solid #e5e7eb",
                backgroundColor: "#f3f4f6",
                fontSize: "0.95rem",
                outline: "none",
                color: "#374151",
              }}
              placeholder="Bangalore, Karnataka"
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                fontSize: "0.7rem",
                fontWeight: 600,
                marginBottom: "0.5rem",
                color: "#9ca3af",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              RESUME (PDF, MAX 5MB) *
            </label>
            <input
              name="resume"
              type="file"
              required
              accept=".pdf,application/pdf"
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: "6px",
                border: "1px solid #e5e7eb",
                backgroundColor: "#f3f4f6",
                fontSize: "0.95rem",
                color: "#374151",
              }}
            />
          </div>

          {error && (
            <p style={{ margin: 0, color: "#C6203F", fontSize: "0.9rem", fontWeight: 600 }}>{error}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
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
              transition: "opacity 0.2s",
            }}
          >
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      )}
    </div>
  );
}
