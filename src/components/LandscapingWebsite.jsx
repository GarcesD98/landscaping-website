import { useState, useEffect, useRef } from "react";

export default function LandscapingWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const sectionsRef = useRef([]);
useEffect(() => {
  const handleResize = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);

useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.2 }
  );

  sectionsRef.current.forEach((section) => {
    if (section) observer.observe(section);
  });
  return () => observer.disconnect();
}, []);
  const testimonials = [
    {
      name: "Michael R.",
      project: "Backyard Renovation",
      result: "Added a custom patio + firepit area",
      text: "They completely transformed our backyard into a space we actually used every weekend",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5
    },
    {
      name: "Sarah L.",
      project: "Front Yard Redesign",
      result: "Boosted curb appeal with modern landscaping",
      text: "Professional, creative, and finished ahead of schedule. Our home looks brand new.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5
    },
    {
      name: "James K.",
      project: "Outdoor Living Upgrade",
      result: "Installed lighting + stone pathways",
      text: "Best landscaping company we've worked with. The craftsmanship was outstanding.",
      image: "https://randomuser.me/api/portraits/men/76.jpg",
      rating: 5
    }
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: "1.6", scrollBehavior: "smooth" }}>

      {/* NAVBAR (OUTSIDE container) */}
      <div style={{
         maxWidth: "1200px",
         margin: "0 auto",
         display: "flex",
         flexDirection: "column",
         gap: "60px"
        }}>

      {/* NAVBAR */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 20px",
        paddingRight: "40px",
        position: "fixed",
        width: "calc(100% - 40px)",
        boxSizing: "border-box",
        top: 0,
        left: 0,
        backgroundColor: "rgba(0,0,0,0.7)",
        color: "white",
        zIndex: 1000
      }}>
        <h2 style={{ margin: 0 }}>GreenScape</h2>

        <div style={{ display: !isMobile ? "flex" : "none", gap: "20px" }}>
          <a href="#home" style={{ color: "white" }}>Home</a>
          <a href="#services" style={{ color: "white" }}>Services</a>
          <a href="#gallery" style={{ color: "white" }}>Gallery</a>
          <a href="#contact" style={{ color: "white" }}>Contact</a>
        </div>

        <div
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: isMobile ? "block" : "none",
            fontSize: "24px",
            cursor: "pointer"
          }}
        >
          ☰
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && isMobile && (
        <div style={{
          position: "fixed",
          top: "70px",
          width: "100%",
          backgroundColor: "black",
          color: "white",
          textAlign: "center",
          padding: "20px"
        }}>
          <p><a href="#home" onClick={() => setMenuOpen(false)} style={{ color: "white" }}>Home</a></p>
          <p><a href="#services" onClick={() => setMenuOpen(false)} style={{ color: "white" }}>Services</a></p>
          <p><a href="#gallery" onClick={() => setMenuOpen(false)} style={{ color: "white" }}>Gallery</a></p>
          <p><a href="#contact" onClick={() => setMenuOpen(false)} style={{ color: "white" }}>Contact</a></p>
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{
        marginTop: "80px",
        padding: "0 20px",
        background: "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6') center/cover no-repeat",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        <div style={{
          backgroundColor: "rgba(0,0,0,0.6)",
          padding: "30px",
          borderRadius: "12px",
          textAlign: "center",
          color: "white"
        }}>
          <h1>Transform Your Outdoor Space</h1>
          <p>Premium landscaping services for homes and businesses</p>
        <a href="#contact">
          <button 
           style={{
            padding: "18px 38px",
            backgroundColor: "#22c55e",
            border: "none",
            color: "white",
            borderRadius: "10px",
            fontSize: "18px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 8px 20px rgba(34,197,94,0.35)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.06)";
            e.currentTarget.style.boxShadow = "0 12px 28px rgba(34,197,94,0.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(34,197,94,0.35)";
          }}
        >
            Get a Free Quote 🚀
          </button>
          </a>
          <p
          style={{
            marginTop: "20px",
            fontSize: "16px",
            fontWeight: "600",
            color: "#d1fae5"
          }}
          >
            🟢 Trusted by 100+ Happy Clients Across Southern California
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{
         padding: "80px 20px",
          textAlign: "center",
           marginBottom: "40px"
          }}>
        <h2 style={{ marginBottom: "30px", fontSize: "32px" }}>
          Our Services
          </h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "stretch",
          gap: "25px",
          flexWrap: "wrap"
        }}>
          {[
            { icon: "🌿", title: "Lawn Care", desc: "Keep your lawn green year-round." },
            { icon: "🧱", title: "Landscape Design", desc: "Custom outdoor designs." },
            { icon: "🛠️", title: "Maintenance", desc: "Reliable upkeep." }
          ].map((service, index) => (
            <div 
            key={index} 
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "16px",
              width: "230px",
              minHeight: "210px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              flexShrink: 0,
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px) scale(1.03)";
              e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
            }}
            >
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "40px", marginBottom: "15px" }}>
                  {service.icon}
                  </div>

                <h3 style={{ marginBottom: "10px" }}>
                  {service.title}
                </h3>

                <p style={{ color: "#555" }}>
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* PRICING */}
      <section
      style={{
        padding: "80px 20px",
        background: "#f9fafb",
        textAlign: "center"
      }}
      >
        <h2 style={{
          fontSize: "32px",
          marginBottom: "15px",
          color: "black"
        }}
        >
          Simple Pricing
        </h2>

        <p style={{ color: "#555", marginBottom: "50px" }}>
          Affordable landscaping solutions tailored to your property
        </p>

        <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
        }}
        >
          {[
            {
              name: "Basic Care",
              price: "99/mo",
              features: ["Lawn mowing", "Edging", "Cleanup"]
            },
            {
              name: "Premium",
              price: "249/mo",
              features: ["Everything in basic", "Garden Care", "Monthly maintenance"]
            },
            {
              name: "Custom Design",
              price: "Custom Quote",
              features: ["Landscape design", "Patios", "Lighting Installation"]
            }
          ].map((plan, index) => (
            <div
            key={index}
            style={{
              width: "300px",
              background: "white",
              padding: "30px",
              borderRadius: "16px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
            }}
            >
              <h3>{plan.name}</h3>
              <h2 style={{ color: "#22c55e" }}>{plan.price}</h2>

              <div style={{ margin: "20px 0" }}>
                {plan.features.map((feature, i) => (
                 <p key={i}>✔ {feature}</p>
                ))}
              </div>

              <a href="#contact">
               <button 
                 style={{
                   padding: "14px 24px",
                   backgroundColor: "#22c55e",
                   border: "none",
                   color: "white",
                   borderRadius: "8px",
                   cursor: "pointer",
                   width: "100%",
                   transition: "0.3s"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
              }}
              >
                {plan.name === "Custom Design" ? "Request Quote" : "Book Now"}
              </button>
              </a>
              </div>
          ))}
        </div>
      </section>
        {/* GALLERY */}
      <section
      id="gallery"
      style={{
        padding: "80px 20px",
        background: "#ffffff",
        textAlign: "center"
      }}
      >
        <h2 style={{ fontSize: "32px",
           marginBottom: "15px",
            color: "black",
             fontWeight: "700",
             opacity: 1 }}>
          Project Gallery
        </h2>

        <p style={{ color: "black",
           marginBottom: "40px",
            fontSize: "17px",
            opacity: 1 }}>
          Explore some of our completed landscaping transformations
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
            maxWidth: "1200px",
            margin: "0 auto"
          }}
          >
            {[
  {
    image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6",
    title: "Stone Walkway Installation"
  },
  {
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae",
    title: "Custom Garden Layout"
  },
  {
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6",
    title: "Outdoor Living Upgrade"
  },
  {
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156",
    title: "Modern Patio Build"
  },
  {
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00",
    title: "Luxury Garden Design"
  },
  {
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
    title: "Modern Backyard Renovation"
  }
].map((project, index) => (
  <div
    key={index}
    style={{
      overflow: "hidden",
      borderRadius: "16px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      cursor: "pointer",
      transition: "all 0.3s ease"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.querySelector("img").style.transform = "scale(1.05)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.querySelector("img").style.transform = "scale(1)";
    }}
  >
    <img
      src={project.image}
      alt={`Project ${index + 1}`}
      style={{
        width: "100%",
        height: "250px",
        objectFit: "cover",
        transition: "transform 0.4s ease"
      }}
    />
    <div
      style={{
        padding: "15px",
        background: "#fff",
        fontWeight: "600",
        textAlign: "center"
      }}
    >
      {project.title}
    </div>
  </div>
))}
          </div>
      </section>
      {/* TESTIMONIALS */}
      <section style={{ 
        padding: "80px 20px",
         background: "#eef2f7",
         textAlign: "center",
         marginBottom: "40px"
        }}>
        <h2 style={{
          marginBottom: "30px",
          fontSize: "32px",
          color: "#111" 
           }}>
          What Our Clients Say
          </h2>

        <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        {testimonials.map((client, i) => (
  <div
    key={i}
    style={{
      width: "320px",
      minHeight: "260px",
      background: "#fff",
      padding: "20px",
      borderRadius: "16px",
      boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
      transition: "all 0.3s ease",
      cursor: "pointer"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-8px)";
      e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.08)";
    }}
  >
    <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
      <img
        src={client.image}
        alt={client.name}
        style={{
          width: "45px",
          height: "45px",
          borderRadius: "50%",
          marginRight: "10px"
        }}
      />
      <div>
        <strong>{client.name}</strong>
        <div>{"★".repeat(client.rating)}</div>
      </div>
    </div>

    <p style={{ fontStyle: "italic", marginBottom: "15px" }}>
      "{client.text}"
    </p>

    <div
      style={{
        background: "#f3f4f6",
        padding: "12px",
        borderRadius: "10px",
        fontSize: "14px"
      }}
    >
      <strong>{client.project}</strong>
      <p style={{ margin: "5px 0 0", color: "#555" }}>
        {client.result}
      </p>
    </div>
  </div>
))}
        </div>
      </section>
      {/* CONTACT */}
    <section id="contact" style={{ padding: "80px 20px", textAlign: "center", marginBottom: "40px" }}>
      <h2 style={{ marginBottom: "15px", fontSize: "32px" }}>
        Get Your Free Quote Today
        </h2>
      <p>Contact us to bring your vision to life.</p>

      <form
      action="mailto:info@greenscape.com"
      method="POST"
      encType="text/plain"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        maxWidth: "400px",
        margin: "20px auto"
      }}
      >
      <input
      type="text"
      name="name"
      placeholder="Your Name"
      required
      style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
      />

      <input
      type="email"
      name="email"
      placeholder="Your Email"
      required
      style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
      />

      <textarea
      name="message"
      placeholder="Your Message"
      rows="4"
      required
      style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
      />

      <button
      type="submit"
      style={{ 
        padding: "16px 28px",
        backgroundColor: "#22c55e",
        border: "none",
        color: "white",
        borderRadius: "10px",
        fontSize: "16px",
        fontWeight: "600",
        cursor: "pointer"
      }}
      >
        Send Message
      </button>
      </form>
    </section>

    </div> {/* container */}
    </div>
  );
}