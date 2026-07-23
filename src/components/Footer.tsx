import React from 'react';

export default function Footer() {
  return (
    <footer data-theme="light" className="footer-section">
          <style dangerouslySetInnerHTML={{ __html: `
            .footer-bottom {
              display: flex !important;
              flex-direction: column !important;
              align-items: flex-start !important;
              gap: 2rem !important;
            }
            @media (max-width: 991px) {
              .footer-top {
                display: flex !important;
                flex-direction: column !important;
                gap: 3rem !important;
              }
              .footer-top-brand {
                display: contents !important;
              }
              .navbar14_logo { order: 1 !important; }
              .footer-top-brand > .t-heading-5-md { order: 2 !important; }
              .footer-top-navigation { order: 3 !important; }
              .footer-contact-details { order: 4 !important; margin-top: 0 !important; }
              .footer-top-newsletter { order: 5 !important; }

              .footer-bottom {
                align-items: center !important;
              }
              .footer-bottom-left {
                display: flex !important;
                flex-wrap: wrap !important;
                gap: 0.75rem !important;
                justify-content: center !important;
              }
              .btn-youtube { order: 1 !important; }
              .btn-terms { order: 2 !important; }
              .btn-csr { order: 3 !important; }
              .mobile-flex-break { order: 4 !important; display: block !important; }
              .btn-linkedin { order: 5 !important; }
              .btn-privacy { order: 6 !important; }
              .btn-cookie { order: 7 !important; }
              .is-date {
                display: flex !important;
                flex-direction: column !important;
                align-items: center !important;
                gap: 0.5rem !important;
                text-align: center !important;
              }
            }
          `}} />
          <div className="footer-top">
            <div
              id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb3923ce-bb3923cc"
              className="footer-top-brand"
            >
              <img
                src="/assets/indication/logo.png"
                alt="Indication Instruments Logo"
                className="navbar14_logo"
                style={{
                  backgroundColor: "white",
                  padding: "6px",
                  borderRadius: "6px",
                  maxHeight: "80px",
                  width: "auto",
                  objectFit: "contain",
                }}
              />
              <div className="t-heading-5-md">
                Engineering the Intelligence <br />
                Behind Every Journey.
              </div>
              <div
                className="footer-contact-details"
                style={{
                  marginTop: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <a
                  href="tel:+911294195300"
                  style={{
                    backgroundColor: "#111",
                    padding: "12px 16px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    display: "inline-block",
                    width: "fit-content",
                    fontSize: "14px",
                  }}
                >
                  +91 129 4195300
                </a>
                <a
                  href="mailto:contact@indicationinstruments.com"
                  style={{
                    backgroundColor: "#111",
                    padding: "12px 16px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    display: "inline-block",
                    width: "fit-content",
                    fontSize: "14px",
                  }}
                >
                  contact@indicationinstruments.com
                </a>
                <a
                  href="https://maps.google.com/?q=Plot+No.+19,+Sector+6,+Faridabad+121006,+Haryana+India"
                  target="_blank"
                  style={{
                    backgroundColor: "#111",
                    padding: "12px 16px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    display: "inline-block",
                    width: "fit-content",
                    fontSize: "14px",
                  }}
                >
                  Plot No. 19, Sector 6, Faridabad 121006, Haryana · India
                </a>
              </div>
            </div>
            <div
              id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb3923d4-bb3923cc"
              className="footer-top-navigation"
            >
              <div className="footer-top-navigation-column">
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Digital Displays
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Instrument Clusters
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Gauges
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Sensors & Switches
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
              </div>
              <div className="footer-top-navigation-column">
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Company Profile
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Blog
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Market
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Technology
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
                <a href="#" className="btn-icon-link w-inline-block">
                  <div className="btn-icon-content _w-auto is-footer">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text lowercase"
                      >
                        Career
                      </span>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg _w-full is-footer"
                    />
                  </div>
                </a>
              </div>
              <div
                id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb3923ef-bb3923cc"
                className="footer-top-navigation-column span-2"
              >
                <a href="#" className="btn-icon-link _w-full w-inline-block">
                  <div className="btn-icon-content">
                    <div className="btn-icon-content__mask">
                      <span
                        data-button-anim-target
                        className="btn-icon-content__text"
                      >
                        Talk to our Team
                      </span>
                    </div>
                    <div data-icon-size="normal" className="btn-icon-icon">
                      <div
                        data-button-anim-target
                        className="btn-icon-icon__bg"
                      />
                      <div className="btn-icon-icon__wrap">
                        <div className="btn-icon-icon__list">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="100%"
                            viewBox="0 0 10 8"
                            fill="none"
                            data-button-anim-target
                            className="btn-icon-icon__arrow"
                          >
                            <path
                              d="M7.62096 4.84513L0 4.84513L0 3.15487L7.62096 3.15487L5.72173 0.875L7.56099 0.875L10 3.70519V4.29481L7.56099 7.125H5.72173L7.62096 4.84513Z"
                              fill="currentColor"
                            />
                          </svg>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="100%"
                            viewBox="0 0 10 8"
                            fill="none"
                            data-button-anim-target
                            className="btn-icon-icon__arrow"
                          >
                            <path
                              d="M7.62096 4.84513L0 4.84513L0 3.15487L7.62096 3.15487L5.72173 0.875L7.56099 0.875L10 3.70519V4.29481L7.56099 7.125H5.72173L7.62096 4.84513Z"
                              fill="currentColor"
                            />
                          </svg>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="100%"
                            viewBox="0 0 10 8"
                            fill="none"
                            data-button-anim-target
                            className="btn-icon-icon__arrow"
                          >
                            <path
                              d="M7.62096 4.84513L0 4.84513L0 3.15487L7.62096 3.15487L5.72173 0.875L7.56099 0.875L10 3.70519V4.29481L7.56099 7.125H5.72173L7.62096 4.84513Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div
                      data-button-anim-target
                      className="btn-icon-content__bg"
                    />
                  </div>
                </a>
              </div>
            </div>
            <div
              id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb392400-bb3923cc"
              className="footer-top-newsletter"
            >
              <div className="form-block w-form">
                <form
                  id="email-form"
                  name="email-form"
                  data-name="Email Form"
                  method="get"
                  className="newsletter-form"
                  data-wf-page-id="690345facff0cc74e96f02ac"
                  data-wf-element-id="0a13feda-581c-2b2b-0a8e-8756bb392404"
                  data-turnstile-sitekey="0x4AAAAAAAQTptj2So4dx43e"
                >
                  <input
                    className="newsletter-form-input w-input"
                    maxLength={256}
                    name="email"
                    data-name="Email"
                    placeholder="Your work email"
                    type="email"
                    id="email"
                    required
                  />
                  <div className="newsletter-form-button-wrapper">
                    <input
                      type="submit"
                      data-wait="Please wait..."
                      aria-label="Newsletter"
                      className="newsletter-form-button w-button"
                      value=""
                      style={{ color: "transparent" }}
                    />
                    <button
                      data-w-id="7aebad65-dc75-a2d7-24ef-6c2875ff7861"
                      aria-label="Newsletter"
                      className="button-block-13 newsletter-button"
                    >
                      <div className="button-icon-wrap-13">
                        <div className="button-text-13-icon w-embed">
                          <svg
                            width={9}
                            height={6}
                            viewBox="0 0 9 6"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M7.00915 3.38784L0 3.38784L0 1.94549L7.00915 1.94549L5.50853 0L6.96177 0L8.88889 2.41509V2.91824L6.96177 5.33333H5.50853L7.00915 3.38784Z"
                              fill="#0C0C0C"
                            />
                          </svg>
                        </div>
                        <div className="button-text-13-icon is-absolute w-embed">
                          <svg
                            width={9}
                            height={6}
                            viewBox="0 0 9 6"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M7.00915 3.38784L0 3.38784L0 1.94549L7.00915 1.94549L5.50853 0L6.96177 0L8.88889 2.41509V2.91824L6.96177 5.33333H5.50853L7.00915 3.38784Z"
                              fill="#0C0C0C"
                            />
                          </svg>
                        </div>
                      </div>
                    </button>
                  </div>
                </form>
                <p className="t-paragraph-5-rg opacity-40">
                  By providing this information, you agree to be kept informed
                  about Indication products and services.
                </p>
                <div className="w-embed w-script" />
                <div className="success-message w-form-done">
                  <div>Thank you! Your submission has been received!</div>
                </div>
                <div className="error-text hide w-form-fail">
                  <div>
                    Oops! Something went wrong while submitting the form.
                  </div>
                </div>
              </div>
              <div className="t-paragraph-2-rg">
                Get the latest research insights, product updates, and
                application tips.
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div
              id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb392413-bb3923cc"
              className="footer-bottom-left"
            >
              <a
                aria-label="Linkedin"
                href="https://www.linkedin.com/company/indication/"
                target="_blank"
                className="footer-link bottom is-social w-inline-block btn-linkedin"
              >
                <div className="icon-embed-xsmall w-embed">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="100%"
                    height="100%"
                    viewBox="0 0 24 24"
                    fill="none"
                    preserveAspectRatio="xMidYMid meet"
                    aria-hidden="true"
                    role="img"
                  >
                    <path
                      d="M18.8571 4H5.13929C4.51071 4 4 4.51786 4 5.15357V18.8464C4 19.4821 4.51071 20 5.13929 20H18.8571C19.4857 20 20 19.4821 20 18.8464V5.15357C20 4.51786 19.4857 4 18.8571 4ZM8.83571 17.7143H6.46429V10.0786H8.83929V17.7143H8.83571ZM7.65 9.03571C6.88929 9.03571 6.275 8.41786 6.275 7.66071C6.275 6.90357 6.88929 6.28571 7.65 6.28571C8.40714 6.28571 9.025 6.90357 9.025 7.66071C9.025 8.42143 8.41071 9.03571 7.65 9.03571ZM17.725 17.7143H15.3536V14C15.3536 13.1143 15.3357 11.975 14.1214 11.975C12.8857 11.975 12.6964 12.9393 12.6964 13.9357V17.7143H10.325V10.0786H12.6V11.1214H12.6321C12.95 10.5214 13.725 9.88929 14.8786 9.88929C17.2786 9.88929 17.725 11.4714 17.725 13.5286V17.7143Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              </a>
              <a
                aria-label="YouTube"
                href="https://www.youtube.com/@indication"
                target="_blank"
                className="footer-link bottom is-social w-inline-block btn-youtube"
              >
                <div className="icon-embed-xsmall w-embed">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="100%"
                    height="100%"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    preserveAspectRatio="xMidYMid meet"
                    aria-hidden="true"
                    role="img"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </div>
              </a>
              <div style={{ flexBasis: "100%", height: 0, display: "none" }} className="mobile-flex-break"></div>
              <a
                href="/privacy"
                className="btn-icon-link _w-auto w-inline-block btn-privacy"
              >
                <div className="btn-icon-content _w-auto is-footer">
                  <div className="btn-icon-content__mask">
                    <span
                      data-button-anim-target
                      className="btn-icon-content__text lowercase bottom"
                    >
                      Privacy Policy
                    </span>
                  </div>
                  <div
                    data-button-anim-target
                    className="btn-icon-content__bg _w-full is-footer"
                  />
                </div>
              </a>
              <a href="/terms" className="btn-icon-link _w-auto w-inline-block btn-terms">
                <div className="btn-icon-content _w-auto is-footer">
                  <div className="btn-icon-content__mask">
                    <span
                      data-button-anim-target
                      className="btn-icon-content__text lowercase bottom"
                    >
                      Terms of Service
                    </span>
                  </div>
                  <div
                    data-button-anim-target
                    className="btn-icon-content__bg _w-full is-footer"
                  />
                </div>
              </a>
              <a
                href="/csr-policy"
                className="btn-icon-link _w-auto w-inline-block btn-csr"
              >
                <div className="btn-icon-content _w-auto is-footer">
                  <div className="btn-icon-content__mask">
                    <span
                      data-button-anim-target
                      className="btn-icon-content__text lowercase bottom"
                    >
                      CSR Policy
                    </span>
                  </div>
                  <div
                    data-button-anim-target
                    className="btn-icon-content__bg _w-full is-footer"
                  />
                </div>
              </a>
              <a
                href="/cookie-policy"
                className="btn-icon-link _w-auto w-inline-block btn-cookie"
              >
                <div className="btn-icon-content _w-auto is-footer">
                  <div className="btn-icon-content__mask">
                    <span
                      data-button-anim-target
                      className="btn-icon-content__text lowercase bottom"
                    >
                      Cookie Policy
                    </span>
                  </div>
                  <div
                    data-button-anim-target
                    className="btn-icon-content__bg _w-full is-footer"
                  />
                </div>
              </a>
            </div>
            <div
              id="w-node-_0a13feda-581c-2b2b-0a8e-8756bb39241e-bb3923cc"
              className="footer-bottom-right"
            >
              <div className="is-date" style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: "0.5rem", paddingBottom: "2rem" }}>
                <div className="opacity-40 t-paragraph-4-rg">
                  © <span className="copyright-year">2026</span> Indication. All
                  Rights Reserved.
                </div>
                <div className="opacity-40 t-paragraph-4-rg">
                  Developed and maintained by{" "}
                  <a
                    href="https://vichu.xyz/"
                    target="_blank"
                    className="basic-link"
                  >
                    X
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
  );
}
