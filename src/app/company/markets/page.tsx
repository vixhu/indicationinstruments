import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import BackgroundRippleEffect from "@/components/ui/background-ripple-effect";

export const metadata: Metadata = {
  title: "Our Markets | Indication Instruments",
  description:
    "Indication Instruments develops advanced displays, instrument clusters, sensors, gauges, and electronic solutions for OEMs across diverse industries.",
};

const marketData = [
  {
    id: "automotive",
    index: "01",
    title: "Automotive",
    description:
      "Providing innovative instrumentation and sensing solutions for modern road vehicles, helping manufacturers improve safety, performance, and driver experience.",
    items: [
      {
        name: "Bus",
        image:
          "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Truck",
        image:
          "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Three Wheeler",
        image:
          "https://images.unsplash.com/photo-1626149637281-4e227308da18?w=500&h=400&fit=crop&auto=format",
      },
    ],
  },
  {
    id: "off-road",
    index: "02",
    title: "Off Road",
    description:
      "Engineered for harsh operating environments, our rugged products deliver reliable performance for heavy-duty off-highway equipment used in agriculture, construction, mining, and marine applications.",
    items: [
      {
        name: "Farm Tractor",
        image:
          "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Construction",
        image:
          "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Forklift",
        image:
          "https://images.unsplash.com/photo-1697163253622-91902b24a271?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Marine",
        image:
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=400&fit=crop&auto=format",
      },
    ],
  },
  {
    id: "speciality",
    index: "03",
    title: "Speciality",
    description:
      "Supporting specialized vehicles and emerging technologies with robust electronic solutions designed for unique operational requirements.",
    items: [
      {
        name: "EV",
        image:
          "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Hydrogen",
        image:
          "https://images.unsplash.com/photo-1487875961445-47a00398c267?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Aircraft",
        image:
          "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Defence",
        image:
          "https://images.unsplash.com/photo-1714381634802-5951069bd792?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Lawn Mower",
        image:
          "https://images.unsplash.com/photo-1629335493470-f22db7852d39?w=500&h=400&fit=crop&auto=format",
      },
    ],
  },
  {
    id: "non-mobility",
    index: "04",
    title: "Non Mobility",
    description:
      "Delivering dependable monitoring and control solutions for stationary industrial equipment where accuracy, durability, and continuous operation are essential.",
    items: [
      {
        name: "Compressor",
        image:
          "https://images.unsplash.com/photo-1655165312002-9d781ad4046e?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Genset",
        image:
          "https://images.unsplash.com/photo-1509390144018-eeaf65052242?w=500&h=400&fit=crop&auto=format",
      },
      {
        name: "Welding",
        image:
          "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500&h=400&fit=crop&auto=format",
      },
    ],
  },
];

const productOfferings = [
  {
    title: "Digital Displays",
    description:
      "Advanced, customizable digital displays designed for intuitive operation and an enhanced user experience.",
    link: "https://indication-instruments.vercel.app/digital-displays",
    image: "/assets/product%20categories/instrumentcluster.jpg",
  },
  {
    title: "Instrument Clusters",
    description:
      "Integrated instrument clusters for seamless data visualization and vehicle control.",
    link: "https://indication-instruments.vercel.app/instrument-clusters",
    image: "/assets/product%20categories/instrumentcluster.jpg",
  },
  {
    title: "Sensors & Switches",
    description:
      "High-precision sensors that deliver accurate and reliable monitoring across diverse applications.",
    link: "https://indication-instruments.vercel.app/sensors-switches",
    image: "/assets/product%20categories/sensor.png",
  },
  {
    title: "Gauges",
    description:
      "Durable and dependable gauges for monitoring critical parameters in demanding environments.",
    link: "https://indication-instruments.vercel.app/gauges",
    image: "/assets/product%20categories/gauges.webp",
  },
];

function TechnicalCorners() {
  return (
    <div className="corners is-number pointer-events-none" style={{ position: "absolute", inset: 0 }}>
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

function SectionWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="padding-global">
      <div
        className="container-large"
        style={{ maxWidth: "1280px", margin: "0 auto" }}
      >
        {children}
      </div>
    </div>
  );
}

export default function MarketsPage() {
  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111" }}>
      <style>{`
        @media screen and (max-width: 991px) {
          .markets-hero-section {
            padding-top: 1rem !important;
          }
          .market-quote-box {
            padding: 2.5rem 1.5rem !important;
          }
        }
      `}</style>
      
      {/* 1. Hero Section on White Background */}
      <section
        className="markets-hero-section"
        style={{
          position: "relative",
          paddingTop: "6.5rem",
          paddingBottom: "4.5rem",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
          overflow: "hidden",
        }}
      >
        {/* Interactive Background Ripple Effect */}
        <BackgroundRippleEffect />

        {/* Subtle Ambient Radial Glow */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "750px",
            height: "450px",
            background:
              "radial-gradient(ellipse at center, rgba(198, 32, 63, 0.05) 0%, transparent 65%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div style={{ position: "relative", zIndex: 10, width: "100%" }}>
          <SectionWrap>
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
                <div className="t-label-1-rg text-weight-semibold">
                  OUR MARKETS
                </div>
              </div>

              <h1
                data-reveal="true"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  color: "#111111",
                  margin: 0,
                }}
              >
                Built for the industries that <br />
                <span style={{ color: "#C6203F" }}>keep the world moving.</span>
              </h1>

              <p
                data-reveal="true"
                style={{
                  fontSize: "clamp(1.1rem, 1.35vw, 1.25rem)",
                  lineHeight: 1.65,
                  color: "rgba(17, 17, 17, 0.75)",
                  margin: 0,
                  maxWidth: "820px",
                  fontWeight: 400,
                }}
              >
                Indication Instruments develops advanced displays, instrument
                clusters, sensors, gauges, and electronic solutions for OEMs
                across diverse industries. Our products are engineered to perform
                reliably in demanding operating environments while meeting the
                evolving needs of mobility and industrial applications.
              </p>

              {/* Quick Navigation Filter Pills */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  marginTop: "1rem",
                }}
              >
                {marketData.map((m) => (
                  <a
                    key={m.id}
                    href={`#${m.id}`}
                    style={{
                      padding: "0.55rem 1.15rem",
                      background: "#ffffff",
                      border: "1px solid rgba(0, 0, 0, 0.12)",
                      borderRadius: "6px",
                      color: "#111111",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      textDecoration: "none",
                      letterSpacing: "0.02em",
                      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.03)",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <span
                      style={{
                        color: "#C6203F",
                        marginRight: "0.4rem",
                        fontFamily: "var(--font-sans, sans-serif)",
                      }}
                    >
                      {m.index}
                    </span>
                    {m.title}
                  </a>
                ))}
                <a
                  href="#offerings"
                  style={{
                    padding: "0.55rem 1.15rem",
                    background: "#C6203F",
                    border: "1px solid #C6203F",
                    borderRadius: "6px",
                    color: "#ffffff",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    textDecoration: "none",
                    letterSpacing: "0.02em",
                    boxShadow: "0 4px 12px rgba(198, 32, 63, 0.25)",
                  }}
                >
                  Product Offerings &rarr;
                </a>
              </div>
            </div>
          </SectionWrap>
        </div>
      </section>

      {/* 2. Main Market Sectors on Clean Light Backgrounds */}
      <main className="relative z-10">
        {marketData.map((market, index) => {
          const isAlternate = index % 2 === 1;
          const bgStyle = isAlternate ? "#fbfcfd" : "#ffffff";

          return (
            <section
              key={market.id}
              id={market.id}
              style={{
                padding: "5.5rem 0",
                borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
                backgroundColor: bgStyle,
                scrollMarginTop: "5rem",
                position: "relative",
              }}
            >
              <SectionWrap>
                {/* Sector Header Block */}
                <div
                  style={{
                    marginBottom: "2.75rem",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-sans, sans-serif)",
                      fontSize: "0.85rem",
                      color: "#C6203F",
                      letterSpacing: "0.14em",
                      fontWeight: 700,
                    }}
                  >
                    [ {market.index} ]
                  </div>
                  <h2
                    style={{
                      fontSize: "clamp(2rem, 3.2vw, 2.5rem)",
                      fontWeight: 800,
                      margin: 0,
                      color: "#111111",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {market.title}
                  </h2>

                  <p
                    style={{
                      color: "rgba(17, 17, 17, 0.72)",
                      fontSize: "1.05rem",
                      lineHeight: 1.65,
                      maxWidth: "780px",
                      margin: "0 auto",
                      textAlign: "center",
                    }}
                  >
                    {market.description}
                  </p>
                </div>

                {/* Grid of Vehicle / Application Cards (3x2 Layout for 5 items, Larger Images) */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))",
                    gap: "1.5rem",
                    width: "100%",
                  }}
                >
                  {market.items.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        position: "relative",
                        width: "100%",
                        maxWidth: "385px",
                        aspectRatio: "4/3",
                        borderRadius: 0,
                        overflow: "hidden",
                        border: "1px solid rgba(0, 0, 0, 0.1)",
                        backgroundColor: "#ffffff",
                        boxShadow: "0 6px 20px rgba(0, 0, 0, 0.05)",
                        isolation: "isolate",
                      }}
                      className="group"
                    >
                      {/* Image background with hover zoom */}
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.45s ease, opacity 0.3s ease",
                        }}
                        className="group-hover:scale-105"
                      />

                      {/* Gradient Overlay for optimal legibility */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(to top, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.15) 60%, transparent 100%)",
                          pointerEvents: "none",
                        }}
                      />

                      {/* Content Label */}
                      <div
                        style={{
                          position: "absolute",
                          bottom: "18px",
                          left: "18px",
                          right: "18px",
                          zIndex: 10,
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            color: "#ffffff",
                            fontSize: "1.15rem",
                            fontWeight: 700,
                            letterSpacing: "-0.01em",
                            textAlign: "center",
                          }}
                        >
                          {item.name}
                        </div>
                      </div>

                      {/* Technical Corner Brackets */}
                      <TechnicalCorners />

                      {/* Bottom highlight border line on hover */}
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          height: "2px",
                          backgroundColor: "#C6203F",
                          transform: "scaleX(0)",
                          transformOrigin: "left",
                          transition: "transform 0.35s ease",
                        }}
                        className="group-hover:scale-x-100"
                      />
                    </div>
                  ))}
                </div>
              </SectionWrap>
            </section>
          );
        })}

        {/* 3. Product Offerings Section with Light .l4a-spec-tile design */}
        <section
          id="offerings"
          style={{
            padding: "6rem 0",
            borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
            backgroundColor: "#ffffff",
            scrollMarginTop: "5rem",
            position: "relative",
          }}
        >
          <SectionWrap>
            <div
              style={{
                marginBottom: "3rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "0.75rem",
              }}
            >
              <h2
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                  fontWeight: 800,
                  margin: 0,
                  color: "#111111",
                  letterSpacing: "-0.02em",
                }}
              >
                Product Offerings
              </h2>
              <p
                style={{
                  color: "rgba(17, 17, 17, 0.68)",
                  fontSize: "1.08rem",
                  margin: 0,
                }}
              >
                Explore our specialized electronic hardware, displays, and sensor architectures.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(270px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {productOfferings.map((item) => (
                <Link
                  key={item.title}
                  href={item.link}
                  className="l4a-spec-tile is-light group"
                  style={{
                    textDecoration: "none",
                    background:
                      "linear-gradient(165deg, rgba(198, 32, 63, 0.06) 0%, rgba(255, 255, 255, 0.95) 50%)",
                    border: "1px solid rgba(12, 12, 12, 0.12)",
                    color: "#0c0c0c",
                    padding: "2rem 1.75rem",
                    minHeight: "15rem",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.04)",
                  }}
                >
                  {/* Scanline overlay */}
                  <div className="l4a-spec-tile__scan" />

                  <h3
                    className="l4a-spec-tile__heading"
                    style={{
                      fontSize: "1.35rem",
                      fontWeight: 700,
                      color: "#0c0c0c",
                      margin: "0 0 0.6rem 0",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    className="l4a-spec-tile__detail"
                    style={{
                      fontSize: "0.94rem",
                      lineHeight: 1.55,
                      color: "rgba(12, 12, 12, 0.68)",
                      margin: "0 0 2rem 0",
                      maxWidth: "100%",
                    }}
                  >
                    {item.description}
                  </p>

                  <div
                    style={{
                      marginTop: "auto",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#C6203F",
                      position: "relative",
                      zIndex: 1,
                    }}
                  >
                    <span>View Products</span>
                    <span className="group-hover:translate-x-1 transition-transform">
                      &rarr;
                    </span>
                  </div>

                  {/* Indicator Mark */}
                  <div className="l4a-spec-tile__mark" />
                </Link>
              ))}
            </div>
          </SectionWrap>
        </section>

        {/* 4. Closing Commitment Statement Banner */}
        <section
          style={{
            padding: "5.5rem 0",
            backgroundColor: "#fbfcfd",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <SectionWrap>
            <div
              className="market-quote-box"
              style={{
                position: "relative",
                background: "#ffffff",
                border: "1px solid rgba(198, 32, 63, 0.2)",
                borderRadius: "16px",
                padding: "4rem 2.5rem",
                overflow: "hidden",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.06)",
                textAlign: "center",
              }}
            >
              {/* Radial red glow backdrop */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "radial-gradient(circle at 50% 0%, rgba(198, 32, 63, 0.08) 0%, transparent 65%)",
                  pointerEvents: "none",
                }}
              />

              <TechnicalCorners />

              <blockquote
                style={{
                  position: "relative",
                  zIndex: 1,
                  fontSize: "clamp(1.2rem, 2.5vw, 1.7rem)",
                  fontWeight: 600,
                  lineHeight: 1.5,
                  maxWidth: "960px",
                  margin: "0 auto",
                  color: "#111111",
                  fontStyle: "normal",
                  letterSpacing: "-0.01em",
                }}
              >
                &ldquo;At Indication Instruments, we are committed to delivering
                innovative, reliable, and sustainable solutions that empower
                industries, enhance operational efficiency, and drive
                technological progress.&rdquo;
              </blockquote>
            </div>
          </SectionWrap>
        </section>
      </main>
    </div>
  );
}
