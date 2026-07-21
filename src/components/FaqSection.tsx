"use client";

import React, { useState } from "react";

const faqData = {
  products: [
    {
      question: "What are the types of instruments offered by Indication Instruments?",
      answer: "Indication Instruments provides a wide range of products, including digital displays, instrument clusters, gauges, sensors, and switches designed for various industrial and automotive applications."
    },
    {
      question: "Is Indication Instruments making instruments cluster for commercial vehicles?",
      answer: "Yes, indication instruments are making instruments cluster for various commercial vehicles, i.e., buses and trucks. Apart from these indication instruments, Istron is also making products for different industries, i.e., tractors, gensets, compressors, earth movers, backhoe loaders, cranes, ATVs, UTVs, marine, etc."
    },
    {
      question: "Is Indication Instruments making customized products?",
      answer: "Yes, Indication Instruments is making many customized products for different OEMs across the world for their different applications to meet specific customer requirements."
    },
    {
      question: "What certifications do your products hold?",
      answer: "Indication Instruments' products hold various certifications relevant to automotive and industrial applications, such as IP ratings for water and dust resistance (like IP69), EMC compliance for electromagnetic compatibility, and industry-specific standards depending on the application."
    }
  ],
  company: [
    {
      question: "What is the difference between Veethree and Indication Instruments?",
      answer: "They are the same company. Indication Instruments Ltd. is the registered company name; Veethree is our brand."
    },
    {
      question: "Which industries do you serve?",
      answer: "Indication Instruments serves across various industries, including automotive, agriculture, construction machinery, and industrial equipment. They provide customized electronic displays, instrument clusters, and control systems designed to meet the specific needs of these sectors."
    }
  ],
  orders: [
    {
      question: "Is there any warranty on Indication Instruments products?",
      answer: "Indication Instruments typically provides warranties on their products. The duration and terms of the warranty can vary based on the type of product and its application. It's best to contact our customer service directly for detailed information regarding the warranty policies."
    },
    {
      question: "Who should I contact for product malfunctioning?",
      answer: "For product troubleshooting, you should contact Indication Instruments' customer support or technical service team. They can provide guidance on resolving issues or assist with warranty claims. You can find contact details on our website."
    },
    {
      question: "How to place an order?",
      answer: "To place the order, please contact our sales team via phone or email. Contact details are available on our website."
    }
  ]
};

export function FaqSection() {
  const [activeTab, setActiveTab] = useState<"products" | "company" | "orders">("products");
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  const handleTabSwitch = (tab: "products" | "company" | "orders") => {
    setActiveTab(tab);
    setOpenAccordion(null);
  };

  return (
    <section data-theme="light" className="faq-section" style={{ backgroundColor: "#ffffff", padding: "4rem 0" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 991px) {
          .faq_component {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}} />
      <div className="padding-global">
        <div className="container-large">
          <div className="faq_component" style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "4rem", alignItems: "start" }}>
            
            {/* LEFT COLUMN */}
            <div className="faq-heading" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", backgroundColor: "#C6203F", padding: "0.5rem 1rem", borderRadius: "0", alignSelf: "flex-start", color: "#000" }}>
                <div className="icon-embed-custom w-embed" style={{ width: "4px", height: "4px", display: "flex" }}><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                  <circle cx={2} cy={2} r={2} fill="currentColor" />
                </svg></div>
                <div className="t-label-1-rg text-weight-semibold">STILL HAVE QUESTIONS?</div>
              </div>
              <div className="faq-heading-wrapper">
                <h2 className="t-heading-2-md" style={{ color: "#111", lineHeight: "1.2" }}>Questions, answered with clarity.</h2>
              </div>
              <div style={{ marginTop: "1rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <a href="/lets-talk" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content is-medium is-black">
                    <div className="btn-icon-content__mask">
                      <span data-button-anim-target="true" className="btn-icon-content__text">Talk to our team</span>
                    </div>
                    <div data-icon-size="normal" className="btn-icon-icon is-medium">
                      <div data-button-anim-target="true" className="btn-icon-icon__bg is-medium" />
                      <div className="btn-icon-icon__wrap">
                        <div className="btn-icon-icon__list">
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 10 8" fill="none" data-button-anim-target="true" className="btn-icon-icon__arrow">
                            <path d="M7.62096 4.84513L0 4.84513L0 3.15487L7.62096 3.15487L5.72173 0.875L7.56099 0.875L10 3.70519V4.29481L7.56099 7.125H5.72173L7.62096 4.84513Z" fill="currentColor" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content is-medium is-black" style={{ backgroundColor: "#25D366" }}>
                    <div className="btn-icon-content__mask">
                      <span data-button-anim-target="true" className="btn-icon-content__text" style={{ color: "white" }}>WhatsApp</span>
                    </div>
                    <div data-icon-size="normal" className="btn-icon-icon is-medium">
                      <div data-button-anim-target="true" className="btn-icon-icon__bg is-medium" style={{ backgroundColor: "white" }} />
                      <div className="btn-icon-icon__wrap">
                        <div className="btn-icon-icon__list" style={{ color: "#25D366" }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="currentColor" data-button-anim-target="true" className="btn-icon-icon__arrow">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
            
            {/* RIGHT COLUMN */}
            <div className="faq-content" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              
              {/* TABS */}
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <div 
                  onClick={() => handleTabSwitch("products")}
                  className="t-label-1-rg text-weight-semibold" 
                  style={{ 
                    backgroundColor: activeTab === "products" ? "#111" : "transparent", 
                    color: activeTab === "products" ? "white" : "#666", 
                    padding: "0.5rem 1rem", 
                    borderRadius: "0", 
                    border: `1px solid ${activeTab === "products" ? "#111" : "#ddd"}`, 
                    cursor: "pointer",
                    transition: "0.2s"
                  }}
                >
                  Products (4)
                </div>
                <div 
                  onClick={() => handleTabSwitch("company")}
                  className="t-label-1-rg text-weight-semibold" 
                  style={{ 
                    backgroundColor: activeTab === "company" ? "#111" : "transparent", 
                    color: activeTab === "company" ? "white" : "#666", 
                    padding: "0.5rem 1rem", 
                    borderRadius: "0", 
                    border: `1px solid ${activeTab === "company" ? "#111" : "#ddd"}`, 
                    cursor: "pointer", 
                    transition: "0.2s"
                  }}
                >
                  Company (2)
                </div>
                <div 
                  onClick={() => handleTabSwitch("orders")}
                  className="t-label-1-rg text-weight-semibold" 
                  style={{ 
                    backgroundColor: activeTab === "orders" ? "#111" : "transparent", 
                    color: activeTab === "orders" ? "white" : "#666", 
                    padding: "0.5rem 1rem", 
                    borderRadius: "0", 
                    border: `1px solid ${activeTab === "orders" ? "#111" : "#ddd"}`, 
                    cursor: "pointer", 
                    transition: "0.2s" 
                  }}
                >
                  Orders &amp; Support (3)
                </div>
              </div>
              
              {/* ACCORDION ITEMS */}
              <div className="faq6_list-grid" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {faqData[activeTab].map((faq, idx) => {
                  const isOpen = openAccordion === idx;
                  
                  return (
                    <div 
                      key={idx}
                      className="faq6_list-grid w-dyn-item" 
                      style={{ 
                        backgroundColor: "#ffffff", 
                        border: "1px solid #eaeaea", 
                        borderRadius: "1rem", 
                        overflow: "hidden", 
                        transition: "box-shadow 0.2s ease, transform 0.2s ease",
                        boxShadow: isOpen ? "0 8px 24px rgba(0,0,0,0.06)" : "none",
                        transform: isOpen ? "translateY(-2px)" : "none"
                      }} 
                    >
                      <div className="faq6_accordion" style={{ backgroundColor: "transparent" }}>
                        <div 
                          className="faq6_question" 
                          onClick={() => toggleAccordion(idx)}
                          style={{ 
                            display: "flex", 
                            justifyContent: "space-between", 
                            alignItems: "center", 
                            padding: "1.25rem 1.5rem", 
                            cursor: "pointer" 
                          }}
                        >
                          <div className="t-paragraph-2-rg is-question" style={{ fontWeight: "600", color: "#111", margin: 0 }}>
                            {faq.question}
                          </div>
                          <div 
                            className="t-heading-4-md" 
                            style={{ 
                              marginLeft: "1rem", 
                              fontWeight: "300", 
                              color: "#666",
                              transform: isOpen ? "rotate(45deg)" : "none",
                              transition: "transform 0.3s ease"
                            }}
                          >
                            +
                          </div>
                        </div>
                        <div 
                          className="faq6_answer"
                          style={{
                            maxHeight: isOpen ? "500px" : "0", backgroundColor: "transparent",
                            opacity: isOpen ? 1 : 0,
                            overflow: "hidden",
                            transition: "max-height 0.3s ease, opacity 0.3s ease",
                          }}
                        >
                          <div style={{ padding: "0 1.5rem 1.25rem 1.5rem" }}>
                            <p className="t-paragraph-2-rg" style={{ color: "#666", margin: 0, lineHeight: "1.6" }}>
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
