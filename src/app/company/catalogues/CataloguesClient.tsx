"use client";

import React, { useState, useEffect } from "react";

const cataloguesData = [
  {
    id: "catalog-a",
    title: "Catalogue A (Technical)",
    description: "Catalogue A (Technical)",
    tag: "Technical",
    downloadUrl: "#",
  },
  {
    id: "catalog-b",
    title: "Catalogue B (OEM Replacement Parts)",
    description: "Catalogue B (OEM Replacement Parts)",
    tag: "Replacement Parts",
    downloadUrl: "#",
  },
  {
    id: "brochure",
    title: "Product Brochure (OEM)",
    description: "Product Brochure (OEM)",
    tag: "Brochure",
    downloadUrl: "#",
  },
];

function TechnicalCorners() {
  return (
    <div className="corners is-number pointer-events-none">
      <div className="corner is-top-left w-embed">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={10}
          height={10}
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10.5 1H3C1.89543 1 1 1.89543 1 3V10.5"
            stroke="currentColor"
          />
        </svg>
      </div>
      <div className="corner is-top-right w-embed">
        <svg
          width={11}
          height={11}
          viewBox="0 0 11 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.5 1H8C9.10457 1 10 1.89543 10 3V10.5"
            stroke="currentColor"
          />
        </svg>
      </div>
      <div className="corner is-bottom-left w-embed">
        <svg
          width={11}
          height={11}
          viewBox="0 0 11 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10.5 10H3C1.89543 10 1 9.10457 1 8V0.5"
            stroke="currentColor"
          />
        </svg>
      </div>
      <div className="corner is-bottom-right w-embed">
        <svg
          width={11}
          height={11}
          viewBox="0 0 11 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0.5 10H8C9.10457 10 10 9.10457 10 8V0.5"
            stroke="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}

export default function CataloguesClient() {
  const [selectedDoc, setSelectedDoc] = useState<{title: string} | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  const openModal = (e: React.MouseEvent, doc: any) => {
    e.preventDefault();
    setSelectedDoc(doc);
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <style>{`
        .catalogues-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.75rem;
          width: 100%;
        }
        @media (min-width: 768px) {
          .catalogues-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .catalogues-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
      
      <div className="catalogues-grid">
        {cataloguesData.map((doc) => (
          <div
            key={doc.id}
            style={{
              position: "relative",
              background: "#ffffff",
              border: "1px solid rgba(0, 0, 0, 0.12)",
              borderRadius: "12px",
              padding: "2.25rem 2rem",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.04)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "1.75rem",
              transition: "all 0.3s ease",
            }}
            className="group hover:border-[#C6203F]/40 hover:shadow-xl"
          >
            <TechnicalCorners />

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "10px",
                    backgroundColor: "rgba(198, 32, 63, 0.08)",
                    color: "#C6203F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <polyline points="14 2 14 8 20 8" />
                    <path d="M12 18v-6" />
                    <path d="m9 15 3 3 3-3" />
                  </svg>
                </div>

                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "#C6203F",
                    backgroundColor: "rgba(198, 32, 63, 0.08)",
                    padding: "0.3rem 0.75rem",
                    borderRadius: "20px",
                    fontFamily: "var(--font-sans, sans-serif)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {doc.tag}
                </span>
              </div>

              <div>
                <h3
                  style={{
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "#111111",
                    margin: "0 0 0.5rem 0",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {doc.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(17, 17, 17, 0.6)",
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {doc.description}
                </p>
              </div>
            </div>

            <a
              href={doc.downloadUrl}
              onClick={(e) => openModal(e, doc)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.6rem",
                width: "100%",
                padding: "0.85rem 1.5rem",
                backgroundColor: "#C6203F",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "0.92rem",
                borderRadius: "8px",
                textDecoration: "none",
                letterSpacing: "0.02em",
                boxShadow: "0 4px 15px rgba(198, 32, 63, 0.25)",
                transition: "all 0.25s ease",
              }}
              className="hover:bg-[#a81b35]"
            >
              <span>Request Catalogue</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        ))}
      </div>

      {isModalOpen && selectedDoc && (
        <div 
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            zIndex: 9999999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(4px)'
          }}
          onClick={closeModal}
        >
          <div 
            style={{
              backgroundColor: '#fff',
              padding: '2.5rem',
              borderRadius: '16px',
              maxWidth: '550px',
              width: '90%',
              position: 'relative',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1.25rem',
                background: 'transparent',
                border: 'none',
                fontSize: '2rem',
                cursor: 'pointer',
                color: '#888',
                lineHeight: 1
              }}
            >
              &times;
            </button>
            <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem', color: '#111', letterSpacing: '-0.02em' }}>
              Request Catalogue
            </h3>
            <p style={{ marginBottom: '1.5rem', color: '#666', fontSize: '0.95rem' }}>
              Complete fields below for {selectedDoc.title}.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Request submitted successfully!"); closeModal(); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem', color: '#333' }}>Name</label>
                <input required type="text" maxLength={100} placeholder="Nihad" style={{ width: '100%', padding: '0.85rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem', color: '#333' }}>Email Address</label>
                <input required type="email" maxLength={100} placeholder="nihad@example.com" style={{ width: '100%', padding: '0.85rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.9rem', color: '#333' }}>Phone Number</label>
                <input required type="tel" placeholder="9876543210" pattern="[0-9]{10,15}" maxLength={15} minLength={10} title="Please enter between 10 and 15 digits" style={{ width: '100%', padding: '0.85rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }} onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, ''); }} />
              </div>
              
              <div style={{ padding: '1rem', backgroundColor: '#f9f9f9', borderRadius: '8px', fontSize: '0.9rem', color: '#555', marginTop: '0.5rem', border: '1px solid #eee' }}>
                Requesting catalogue for <strong style={{ color: '#111' }}>{selectedDoc.title}</strong>.
              </div>

              <button 
                type="submit"
                style={{
                  padding: '1.1rem',
                  backgroundColor: '#C6203F',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 700,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  marginTop: '0.5rem',
                  transition: 'background-color 0.2s',
                  letterSpacing: '0.01em'
                }}
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
