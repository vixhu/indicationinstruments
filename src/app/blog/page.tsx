"use client";

import React, { useState, useMemo } from 'react';

type BlogPost = {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  authorName: string;
  authorPicture: string;
  authorRole: string;
  slug: string;
};

const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'What Is Lab Automation? The Complete 2026 Overview',
    category: 'Overview',
    date: '2026-01-15',
    imageUrl: '/assets/What%20is%20Lab%20Automation%20Blog.webp',
    authorName: 'Roya Amini-Naieni',
    authorPicture: '/assets/roya.webp',
    authorRole: 'CEO & Co-founder',
    slug: 'what-is-lab-automation'
  },
  {
    id: '2',
    title: 'Indication in 2025: Introducing the Next Generation of Lab Automation',
    category: 'Announcement',
    date: '2025-12-17',
    imageUrl: '/assets/68fa3e2c4d1024787c099075/695d80ce10118359afc32b7a_Indication%20in%202025%20Building%20the%20Next%20Generation%20of%20Modern%20Lab%20Automation%20(2)%20(1).webp',
    authorName: 'Roya Amini-Naieni',
    authorPicture: '/assets/roya.webp',
    authorRole: 'CEO & Co-founder',
    slug: 'indication-in-2025-introducing-the-next-generation-of-lab-automation'
  },
  {
    id: '3',
    title: 'Introducing indicationbot One and Indication OS',
    category: 'Announcement',
    date: '2025-10-07',
    imageUrl: '/assets/blog%20thumbnail.webp',
    authorName: 'Roya Amini-Naieni',
    authorPicture: '/assets/roya.webp',
    authorRole: 'CEO & Co-founder',
    slug: 'indicationbot-one-announcement'
  },
  {
    id: '4',
    title: 'Self-Driving Labs: 11 Benefits for Biology Research',
    category: 'Overview',
    date: '2026-03-14',
    imageUrl: '/assets/Self-Driving%20Lab%20Benefits.webp',
    authorName: 'Roya Amini-Naieni',
    authorPicture: '/assets/roya.webp',
    authorRole: 'CEO & Co-founder',
    slug: 'self-driving-labs-benefits'
  },
  {
    id: '5',
    title: 'Manual vs. Automated vs. Self-Driving Labs: The Key Differences Explained',
    category: 'Overview',
    date: '2026-03-03',
    imageUrl: '/assets/Manual%20vs.%20Automated%20vs.%20Self-Driving%20Labs.webp',
    authorName: 'Roya Amini-Naieni',
    authorPicture: '/assets/roya.webp',
    authorRole: 'CEO & Co-founder',
    slug: 'manual-vs-automated-vs-self-driving-labs'
  },
  {
    id: '6',
    title: 'Practical Steps Towards a Self-Driving Lab',
    category: 'Overview',
    date: '2026-01-21',
    imageUrl: '/assets/Practical%20Steps%20Towards%20a%20Self-Driving%20Lab.webp',
    authorName: 'Roya Amini-Naieni',
    authorPicture: '/assets/roya.webp',
    authorRole: 'CEO & Co-founder',
    slug: 'practical-steps-towards-a-self-driving-lab'
  },
  {
    id: '7',
    title: 'Press Release: Indication Raises $8M to Deliver Whole Lab Automation for Biologists',
    category: 'News',
    date: '2025-05-06',
    imageUrl: '/assets/68fa3e2c4d1024787c099075/6908b0cb97e160e74b4a747a_681a335feda4b00bc2ea7301_indication%2520yt%2520thumbnail(1).webp',
    authorName: 'Roya Amini-Naieni',
    authorPicture: '/assets/roya.webp',
    authorRole: 'CEO & Co-founder',
    slug: 'indication-announces-8m-seed-round-to-reimagine-lab-automation'
  },
  {
    id: '8',
    title: 'Indication Announces $8M Seed Round to Reimagine Lab Automation',
    category: 'Announcement',
    date: '2025-05-06',
    imageUrl: '/assets/indication%20yt%20thumbnail(1).webp',
    authorName: 'Roya Amini-Naieni',
    authorPicture: '/assets/roya.webp',
    authorRole: 'CEO & Co-founder',
    slug: 'indication-8m-seed-round'
  }
];

const CATEGORIES = ["All", "News", "Software", "Hardware", "How-To", "Case Study", "Partner", "Product", "Announcement", "Overview"];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const sortedAndFilteredBlogs = useMemo(() => {
    let filtered = BLOG_POSTS;
    if (activeCategory !== "All") {
      filtered = filtered.filter(post => post.category === activeCategory);
    }
    // Sort by latest date (descending)
    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [activeCategory]);

  return (
    <div style={{ backgroundColor: "#ffffff", color: "#111111", minHeight: "100vh" }}>
      {/* HEADER SECTION */}
      <section style={{ padding: "8rem 0 4rem 0", borderBottom: "1px solid rgba(0, 0, 0, 0.08)", backgroundColor: "#fbfcfd" }}>
        <div className="padding-global">
          <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
              <div className="label is-black" style={{ backgroundColor: '#C6203F', color: '#fff', border: 'none', display: 'inline-flex', marginBottom: '1.5rem', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '99px' }}>
                <div className="icon-embed-custom w-embed" style={{ width: '8px', height: '8px', display: 'flex' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 4 4" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true" role="img">
                    <circle cx={2} cy={2} r={2} fill="currentColor" />
                  </svg>
                </div>
                <div className="t-label-1-rg text-weight-semibold" style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>UPDATES</div>
              </div>

              <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "1.5rem" }}>
                Lab Automation <span style={{ color: "#C6203F" }}>Blog</span>
              </h1>
              <p style={{ fontSize: "1.25rem", color: "rgba(17, 17, 17, 0.75)", lineHeight: 1.6 }}>
                Insights, product updates, and perspectives on the frontier of self-driving laboratories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOGS CONTENT */}
      <section style={{ padding: "4rem 0 8rem 0" }}>
        <div className="padding-global">
          <div className="container-large" style={{ maxWidth: "1200px", margin: "0 auto" }}>
            
            {/* Categories Filter */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center", marginBottom: "4rem" }}>
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  style={{
                    padding: "0.5rem 1.25rem",
                    borderRadius: "999px",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    border: activeCategory === category ? "1px solid #111111" : "1px solid rgba(0, 0, 0, 0.1)",
                    backgroundColor: activeCategory === category ? "#111111" : "#ffffff",
                    color: activeCategory === category ? "#ffffff" : "#111111",
                    boxShadow: activeCategory === category ? "0 4px 12px rgba(0,0,0,0.1)" : "none"
                  }}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Blog Grid */}
            {sortedAndFilteredBlogs.length > 0 ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "3rem 2rem" }}>
                {sortedAndFilteredBlogs.map((post) => (
                  <a key={post.id} href={`/blog/${post.slug}`} style={{ 
                    textDecoration: "none", 
                    color: "inherit", 
                    display: "flex", 
                    flexDirection: "column", 
                    height: "100%",
                    transition: "transform 0.2s",
                    transform: "translateY(0)"
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    
                    <div style={{ borderRadius: "16px", overflow: "hidden", aspectRatio: "16/10", position: "relative", marginBottom: "1.5rem", border: "1px solid rgba(0,0,0,0.05)" }}>
                      <img 
                        src={post.imageUrl} 
                        alt={post.title} 
                        style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                      />
                    </div>
                    
                    <div style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                        <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#C6203F", textTransform: "uppercase", letterSpacing: "1px" }}>
                          {post.category}
                        </span>
                        <span style={{ fontSize: "0.85rem", color: "rgba(17,17,17,0.5)" }}>
                          {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                        </span>
                      </div>
                      
                      <h3 style={{ fontSize: "1.4rem", fontWeight: 700, lineHeight: 1.3, marginBottom: "1.5rem" }}>
                        {post.title}
                      </h3>
                      
                      {/* Author Details */}
                      <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "1rem", borderTop: "1px solid rgba(0,0,0,0.08)", paddingTop: "1.5rem" }}>
                        <img 
                          src={post.authorPicture} 
                          alt={post.authorName} 
                          style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover" }} 
                        />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{post.authorName}</div>
                          <div style={{ color: "rgba(17,17,17,0.6)", fontSize: "0.85rem" }}>{post.authorRole}</div>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "6rem 0", color: "rgba(17, 17, 17, 0.5)", border: "1px dashed rgba(0,0,0,0.1)", borderRadius: "16px" }}>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.5rem" }}>No posts found</h3>
                <p>Check back later for more updates in this category.</p>
              </div>
            )}

          </div>
        </div>
      </section>
    </div>
  );
}
