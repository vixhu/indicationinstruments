import React from "react";
import { Metadata } from "next";
import CustomSelect from "@/components/ui/CustomSelect";

export const metadata: Metadata = {
  title: "Contact Us | Indication Instruments",
  description: "Get in touch with Indication Instruments. Every great project starts with a conversation.",
};

export default function ContactPage() {
  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .contact-form-input {
          width: 100%;
          padding: 14px 18px;
          border-radius: 10px;
          border: 1px solid rgba(0,0,0,0.08);
          font-size: 0.95rem;
          outline: none;
          transition: all 0.3s ease;
          background-color: #fcfcfc;
          font-family: inherit;
        }
        .contact-form-input:hover {
          border-color: rgba(0,0,0,0.15);
        }
        .contact-form-input:focus {
          border-color: #C6203F;
          background-color: #ffffff;
          box-shadow: 0 0 0 4px rgba(198, 32, 63, 0.1);
        }
        .contact-form-submit {
          margin-top: 1.5rem;
          padding: 16px 32px;
          background-color: #C6203F;
          color: #ffffff;
          font-weight: 600;
          letter-spacing: 0.5px;
          font-size: 1.05rem;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 4px 14px rgba(198, 32, 63, 0.3);
        }
        .contact-form-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(198, 32, 63, 0.4);
          background-color: #a81b35;
        }
        .contact-form-submit:active {
          transform: translateY(0);
          box-shadow: 0 2px 8px rgba(198, 32, 63, 0.3);
        }
      `}} />
      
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
            paddingTop: "clamp(2rem, 8vw, 6rem)",
            paddingBottom: "4rem",
            borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
            backgroundColor: "#ffffff"
          }}
        >
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none', alignSelf: 'flex-start', padding: '6px 12px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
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
                  <div className="t-label-1-rg text-weight-semibold" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>CONTACT US</div>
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
                  Let's start a <span style={{ color: "#C6203F" }}>Conversation.</span>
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
                  Whether you have a general inquiry, need technical support, or want to explore our OEM capabilities, our team is ready to help.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN CONTACT CONTENT */}
        <section style={{ padding: "5rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#ffffff" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "4rem", alignItems: "flex-start" }}>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
                  
                  {/* HQ Info */}
                  <div className="offices-support" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <h2 data-reveal="true" style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem", color: "#111111" }}>
                      Company Details
                    </h2>
                    <p data-reveal="true" style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "1.05rem", lineHeight: 1.6, margin: 0, marginBottom: "1.5rem" }}>
                      Get in touch with our headquarters or contact us directly.
                    </p>
                    
                    <a data-reveal="true" href="https://maps.google.com/?q=Plot%20No.%2019%2C%20Sector%206%2C%20Faridabad-121006%20(INDIA)" target="_blank" rel="noopener noreferrer" className="card-support w-inline-block" style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', textDecoration: 'none', color: 'inherit', textAlign: 'left', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '0', backgroundColor: '#fff', maxWidth: '480px', overflow: 'hidden' }}>
                      <div className="image-wrap-author-contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', width: '80px', flexShrink: 0 }}>
                        <img src="/assets/icons/icons8-company-96.png" width="44" height="44" alt="Company Icon" />
                      </div>
                      <div className="content-support-card" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center', backgroundColor: '#f7f7f7', flexGrow: 1 }}>
                        <div className="support-card-bottom-tile" style={{ gap: '2px' }}>
                          <div className="text-large text-body-bold">Headquarters</div>
                          <div className="text-small body-medium">Plot No. 19, Sector 6, Faridabad-121006 (INDIA)</div>
                        </div>
                      </div>
                    </a>
                    
                    <a data-reveal="true" href="tel:+91 129 4195300" className="card-support w-inline-block" style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', textDecoration: 'none', color: 'inherit', textAlign: 'left', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '0', backgroundColor: '#fff', maxWidth: '480px', overflow: 'hidden' }}>
                      <div className="image-wrap-author-contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', width: '80px', flexShrink: 0 }}>
                        <img src="/assets/icons/icons8-technical-support-94.png" width="44" height="44" alt="Phone Icon" />
                      </div>
                      <div className="content-support-card" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center', backgroundColor: '#f7f7f7', flexGrow: 1 }}>
                        <div className="support-card-bottom-tile" style={{ gap: '2px' }}>
                          <div className="text-large text-body-bold">Call Us</div>
                          <div className="text-small body-medium">+91 129 4195300</div>
                        </div>
                      </div>
                    </a>

                    <a data-reveal="true" href="https://wa.me/918810607901" target="_blank" rel="noopener noreferrer" className="card-support w-inline-block" style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', textDecoration: 'none', color: 'inherit', textAlign: 'left', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '0', backgroundColor: '#fff', maxWidth: '480px', overflow: 'hidden' }}>
                      <div className="image-wrap-author-contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', width: '80px', flexShrink: 0 }}>
                        <img src="/assets/icons/icons8-whatsapp-logo-94.png" width="44" height="44" alt="WhatsApp Icon" />
                      </div>
                      <div className="content-support-card" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center', backgroundColor: '#f7f7f7', flexGrow: 1 }}>
                        <div className="support-card-bottom-tile" style={{ gap: '2px' }}>
                          <div className="text-large text-body-bold">Message Us</div>
                          <div className="text-small body-medium">+91 8810607901</div>
                        </div>
                      </div>
                    </a>
                  </div>

                </div>

                {/* Right Side: Contact Form */}
                <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                  <div>
                    <h2 data-reveal="true" style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem", color: "#111111" }}>
                      Send a Message
                    </h2>
                    <p data-reveal="true" style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "1.05rem", lineHeight: 1.6, margin: 0 }}>
                      Fill out the form below and the relevant department will get back to you shortly.
                    </p>
                  </div>

                  <form data-reveal="true" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', backgroundColor: '#ffffff', padding: '3rem', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 20px 40px rgba(0,0,0,0.06)' }}>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: '1px' }}>Full Name *</label>
                      <input type="text" required placeholder="Akash" className="contact-form-input" />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: '1px' }}>Email *</label>
                        <input type="email" required placeholder="akash@example.com" className="contact-form-input" />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: '1px' }}>Phone</label>
                        <input type="tel" placeholder="+91 9876543210" className="contact-form-input" />
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: '1px' }}>Inquiry Type *</label>
                      <CustomSelect 
                        name="inquiry_type"
                        required={true}
                        placeholder="Select Inquiry Type"
                        options={["General Inquiry", "Sales", "Purchase", "HR / Careers", "Technical Support", "Other"]}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: '1px' }}>Message *</label>
                      <textarea required rows={5} placeholder="Tell us about your project or inquiry..." className="contact-form-input" style={{ resize: 'vertical' }}></textarea>
                    </div>

                    <button type="submit" className="contact-form-submit">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DEPARTMENTS & MAP SECTION */}
        <section style={{ padding: "5rem 0", backgroundColor: "#fbfcfd", borderBottom: "1px solid rgba(0, 0, 0, 0.08)" }}>
          <div className="padding-global">
            <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
              
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "4rem", alignItems: "flex-start" }}>
                
                {/* Left Side: Departments */}
                <div>
                  <div style={{ marginBottom: "3rem", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.5rem" }}>

                    <h2 data-reveal="true" style={{ fontSize: "2.25rem", fontWeight: 700, marginTop: "0.5rem", color: "#111111" }}>
                      Reach Out To Us Directly
                    </h2>
                    <p data-reveal="true" style={{ color: "rgba(17, 17, 17, 0.7)", fontSize: "1.05rem", lineHeight: 1.6, margin: 0 }}>
                      For specific inquiries, please contact the relevant department using the direct emails below.
                    </p>
                  </div>

                  <div className="offices-support" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {/* General */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ paddingBottom: '8px', borderBottom: '1px solid var(--_🎨-color--tokens---border--subtle)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0, color: 'var(--_🎨-color--tokens---text-heading--base)' }}>General</h3>
                      </div>
                      <a href="mailto:info@indicationinstruments.com" className="card-support w-inline-block" style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', textDecoration: 'none', color: 'inherit', textAlign: 'left', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '0', backgroundColor: '#fff', maxWidth: '480px', overflow: 'hidden' }}>
                        <div className="image-wrap-author-contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', width: '80px', flexShrink: 0 }}>
                          <img src="/assets/icons/icons8-email-94.png" width="44" height="44" alt="Email Icon" />
                        </div>
                        <div className="content-support-card" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center', backgroundColor: '#f7f7f7', flexGrow: 1 }}>
                          <div className="support-card-bottom-tile" style={{ gap: '2px' }}>
                            <div className="text-large text-body-bold">General Inquiries</div>
                            <div className="text-small body-medium" style={{ wordBreak: 'break-all' }}>info@indicationinstruments.com</div>
                          </div>
                        </div>
                      </a>
                    </div>

                    {/* HR */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ paddingBottom: '8px', borderBottom: '1px solid var(--_🎨-color--tokens---border--subtle)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0, color: 'var(--_🎨-color--tokens---text-heading--base)' }}>HR</h3>
                      </div>
                      <a href="mailto:hr.india@veethree.com" className="card-support w-inline-block" style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', textDecoration: 'none', color: 'inherit', textAlign: 'left', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '0', backgroundColor: '#fff', maxWidth: '480px', overflow: 'hidden' }}>
                        <div className="image-wrap-author-contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', width: '80px', flexShrink: 0 }}>
                          <img src="/assets/icons/icons8-email-94.png" width="44" height="44" alt="Email Icon" />
                        </div>
                        <div className="content-support-card" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center', backgroundColor: '#f7f7f7', flexGrow: 1 }}>
                          <div className="support-card-bottom-tile" style={{ gap: '2px' }}>
                            <div className="text-large text-body-bold">Human Resources</div>
                            <div className="text-small body-medium" style={{ wordBreak: 'break-all' }}>hr.india@veethree.com</div>
                          </div>
                        </div>
                      </a>
                    </div>

                    {/* Purchase */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ paddingBottom: '8px', borderBottom: '1px solid var(--_🎨-color--tokens---border--subtle)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0, color: 'var(--_🎨-color--tokens---text-heading--base)' }}>Purchase</h3>
                      </div>
                      <a href="mailto:purchase.india@veethree.com" className="card-support w-inline-block" style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', textDecoration: 'none', color: 'inherit', textAlign: 'left', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '0', backgroundColor: '#fff', maxWidth: '480px', overflow: 'hidden' }}>
                        <div className="image-wrap-author-contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', width: '80px', flexShrink: 0 }}>
                          <img src="/assets/icons/icons8-email-94.png" width="44" height="44" alt="Email Icon" />
                        </div>
                        <div className="content-support-card" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center', backgroundColor: '#f7f7f7', flexGrow: 1 }}>
                          <div className="support-card-bottom-tile" style={{ gap: '2px' }}>
                            <div className="text-large text-body-bold">Domestic Purchase</div>
                            <div className="text-small body-medium" style={{ wordBreak: 'break-all' }}>purchase.india@veethree.com</div>
                          </div>
                        </div>
                      </a>
                      <a href="mailto:import.india@veethree.com" className="card-support w-inline-block" style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', textDecoration: 'none', color: 'inherit', textAlign: 'left', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '0', backgroundColor: '#fff', maxWidth: '480px', overflow: 'hidden' }}>
                        <div className="image-wrap-author-contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', width: '80px', flexShrink: 0 }}>
                          <img src="/assets/icons/icons8-email-94.png" width="44" height="44" alt="Email Icon" />
                        </div>
                        <div className="content-support-card" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center', backgroundColor: '#f7f7f7', flexGrow: 1 }}>
                          <div className="support-card-bottom-tile" style={{ gap: '2px' }}>
                            <div className="text-large text-body-bold">International Purchase</div>
                            <div className="text-small body-medium" style={{ wordBreak: 'break-all' }}>import.india@veethree.com</div>
                          </div>
                        </div>
                      </a>
                    </div>

                    {/* Sales */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ paddingBottom: '8px', borderBottom: '1px solid var(--_🎨-color--tokens---border--subtle)' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0, color: 'var(--_🎨-color--tokens---text-heading--base)' }}>Sales</h3>
                      </div>
                      <a href="mailto:international.sales@veethree.com" className="card-support w-inline-block" style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', textDecoration: 'none', color: 'inherit', textAlign: 'left', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '0', backgroundColor: '#fff', maxWidth: '480px', overflow: 'hidden' }}>
                        <div className="image-wrap-author-contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', width: '80px', flexShrink: 0 }}>
                          <img src="/assets/icons/icons8-email-94.png" width="44" height="44" alt="Email Icon" />
                        </div>
                        <div className="content-support-card" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center', backgroundColor: '#f7f7f7', flexGrow: 1 }}>
                          <div className="support-card-bottom-tile" style={{ gap: '2px' }}>
                            <div className="text-large text-body-bold">International Sales</div>
                            <div className="text-small body-medium" style={{ wordBreak: 'break-all' }}>international.sales@veethree.com</div>
                          </div>
                        </div>
                      </a>
                      <a href="mailto:india.sales@veethree.com" className="card-support w-inline-block" style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', textDecoration: 'none', color: 'inherit', textAlign: 'left', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '0', backgroundColor: '#fff', maxWidth: '480px', overflow: 'hidden' }}>
                        <div className="image-wrap-author-contact" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', width: '80px', flexShrink: 0 }}>
                          <img src="/assets/icons/icons8-email-94.png" width="44" height="44" alt="Email Icon" />
                        </div>
                        <div className="content-support-card" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center', backgroundColor: '#f7f7f7', flexGrow: 1 }}>
                          <div className="support-card-bottom-tile" style={{ gap: '2px' }}>
                            <div className="text-large text-body-bold">Domestic Sales</div>
                            <div className="text-small body-medium" style={{ wordBreak: 'break-all' }}>india.sales@veethree.com</div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Side: Map */}
                <div style={{ height: "100%", minHeight: "400px" }}>
                  <div className="contact-map-wrap" style={{ minHeight: "400px", height: "100%", borderRadius: "12px", overflow: "hidden", position: "sticky", top: "100px" }}>
                    <div className="image-map" style={{ height: "100%", width: "100%" }}>
                      <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3584.023616036879!2d77.31855139999999!3d28.362469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cdc776aaaaaab%3A0x74564360be13c7c4!2sIndication%20Instruments%20Limited!5e1!3m2!1sen!2sin!4v1782181268467!5m2!1sen!2sin" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0, minHeight: "600px" }} 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
