import { useState } from "react";

export default function LandscapingWebsite() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <div style={{ 
            fontFamily: "Arial, sans-serif", 
            lineHeight: "1.6",
            scrollBehavior: "smooth"
             }}>

        {/* NAVBAR */}
        <nav style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 20px",
          position: "fixed",
          width: "100%",
          top: "0",
          left: "0",
          backgroundColor: "rgba(0,0,0,0.7)",
          color: "white",
          zIndex: "1000",
          boxSizing: "border-box"
          }}>
       <h2 style={{ margin: 0 }}>GreenScape</h2>

        {/* Desktop Links */}
          <div style={{
            display: window.innerWidth > 768 ? "flex" : "none",
            gap: "20px"
          }}>
            <a href="#home" style={{ color: "white", textDecoration: "none" }}>Home</a>
            <a href="#services" style={{ color: "white", textDecoration: "none" }}>Services</a>
            <a href="#contact" style={{ color: "white", textDecoration: "none" }}>Contact</a>
         </div>

        {/* Hamburger */}
        <div
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
          display: window.innerWidth <= 768 ? "block" : "none",
          fontSize: "24px",
          cursor: "pointer"
          }}
        >
    ☰
        </div>
     </nav>

     {/* MOBILE MENU */}
    {menuOpen && (
   <div style={{
    position: "fixed",
    top: "70px",
    left: "0",
    width: "100%",
    backgroundColor: "black",
    color: "white",
    textAlign: "center",
    padding: "20px",
    zIndex: "999"
    }}>
    <p><a href="#home" onClick={() => setMenuOpen(false)} style={{ color: "white" }}>Home</a></p>
    <p><a href="#services" onClick={() => setMenuOpen(false)} style={{ color: "white" }}>Services</a></p>
    <p><a href="#contact" onClick={() => setMenuOpen(false)} style={{ color: "white" }}>Contact</a></p>
  </div>
    )}
        
        {/* HERO */}
        <section id="home"
          style={{
            marginTop: "80px", 
            background: "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6') center/cover no-repeat",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px"
          }}
        >
          <div style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            padding: "30px",
            borderRadius: "12px",
            textAlign: "center",
            color: "white",
            maxWidth: "600px",
            width: "100%"
          }}>
            <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", marginBottom: "15px" }}>
              Transform Your Outdoor Space
            </h1>
  
            <p style={{ fontSize: "clamp(16px, 3vw, 18px)", marginBottom: "25px" }}>
              Premium landscaping services for homes and businesses
            </p>
  
            <button style={{
              padding: "12px 24px",
              fontSize: "16px",
              backgroundColor: "#22c55e",
              border: "none",
              color: "white",
              borderRadius: "6px",
              cursor: "pointer",
              width: "100%",
              maxWidth: "250px"
            }}>
              Get a Free Quote
            </button>
          </div>
        </section>
  
        {/* SERVICES */}
        <section id="services" style={{ padding: "60px 20px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(26px, 4vw, 34px)", marginBottom: "40px" }}>
            Our Services
          </h2>
  
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap"
          }}>
  
            {[ 
              { title: "Lawn Care", desc: "Keep your lawn green and healthy year-round." },
              { title: "Landscape Design", desc: "Custom outdoor designs that elevate your property." },
              { title: "Maintenance", desc: "Reliable upkeep to keep your space looking perfect." }
            ].map((service, index) => (
              <div key={index} style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "10px",
                width: "100%",
                maxWidth: "320px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
              }}>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
  
          </div>
        </section>
  
        {/* TESTIMONIALS */}
        <section style={{ padding: "60px 20px", background: "#f8f8f8", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(26px, 4vw, 34px)", marginBottom: "40px" }}>
            What Our Clients Say
          </h2>
  
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap"
          }}>
  
            {[
              "They completely transformed my backyard!",
              "Professional and reliable every time.",
              "Best landscaping company we've worked with."
            ].map((text, i) => (
              <div key={i} style={{
                width: "100%",
                maxWidth: "320px",
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
              }}>
                <p>"{text}"</p>
              </div>
            ))}
  
          </div>
        </section>
  
        {/* CONTACT */}
        <section id="contact" style={{ padding: "60px 20px", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(26px, 4vw, 34px)", marginBottom: "15px" }}>
            Get Your Free Quote Today
          </h2>
  
          <p style={{ marginBottom: "25px" }}>
            Contact us to bring your vision to life.
          </p>
  
          <button style={{
            padding: "12px 24px",
            fontSize: "16px",
            backgroundColor: "#22c55e",
            border: "none",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer",
            width: "100%",
            maxWidth: "250px"
          }}>
            Contact Us
          </button>
  
          <div style={{ marginTop: "25px" }}>
            <p><strong>Phone:</strong> (970) 667-6040</p>
            <p><strong>Email:</strong> info@greenscape.com</p>
          </div>
        </section>
  
      </div>
    );
  }