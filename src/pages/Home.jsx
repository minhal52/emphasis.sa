import { Link } from "react-router-dom";
import { FaHardHat, FaCheckCircle, FaIndustry, FaCogs } from "react-icons/fa";
export default function Home() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>EMPHASIS</h1>
            <h2>Quality That Matters</h2>

            <p>
              A trusted partner in industrial, infrastructure, and construction
              solutions across Saudi Arabia.
            </p>

            <div className="hero-buttons">
              <Link to="/contact" className="btn-primary">
                Contact Us
              </Link>
              <Link to="/services" className="btn-secondary">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BRIEF COMPANY INTRODUCTION ===== */}
      <section className="company-intro" id="about">
        <div className="intro-container">
          <div className="intro-text">
            <span className="intro-tag">WHO WE ARE</span>
            <h2>A Leading Industrial Construction Company in Saudi Arabia</h2>
            <p>
              EMPHASIS, established in 2013, is a trusted name in Saudi Arabia’s
              industrial construction sector, supporting national economic
              growth through strong partnerships with government and private
              entities. Known for our commitment to safety, sustainability, and
              quality, we deliver projects that meet the highest engineering and
              architectural standards.
            </p>
          </div>

          <div className="intro-image">
            <img src="/Logo transparent.png" alt="EMPHASIS Construction Site" />
          </div>
        </div>
      </section>

      {/* ===== KEY SERVICES OVERVIEW ===== */}
      <section className="services-overview" id="services">
        <span className="section-tag">OUR SERVICES</span>
        <h2 className="section-title">What We Do</h2>

        <div className="services-grid">
          <Link to="/services" className="service-card">
            <img src="/INDUSTRIAL CONSTRUCTION.jpeg" alt="Industrial Construction" />
            <h3>Industrial Construction</h3>
          </Link>

          <Link to="/services" className="service-card">
            <img src="/ROAD AND INFRASTRUCTURE.jpeg" alt="Road & Infrastructure" />
            <h3>Road & Infrastructure</h3>
          </Link>

          <Link to="/services" className="service-card">
            <img src="/ELECTRICAL N AUTOMATION.jpeg" alt="Electrical & Automation" />
            <h3>Electrical & Automation</h3>
          </Link>

          <Link to="/services" className="service-card">
            <img src="/POWER N ENERGY SYSTEMS.jpeg" alt="Power & Energy Systems" />
            <h3>Power & Energy Systems</h3>
          </Link>

          <Link to="/services" className="service-card">
            <img src="/INSPECTION N TESTING.jpeg" alt="Inspection & Testing" />
            <h3>Inspection & Testing</h3>
          </Link>

          <Link to="/services" className="service-card">
            <img src="/SOLAR PV SOLUTION.jpeg" alt="Solar PV Solutions" />
            <h3>Solar PV Solutions</h3>
          </Link>
        </div>

        <div className="services-button">
          <Link to="/services" className="btn-primary">
            View All Services
          </Link>
        </div>
      </section>

{/* ===== WHY CHOOSE EMPHASIS ===== */}
<section className="why-choose">
  <span className="section-tag">WHY EMPHASIS</span>
  <h2 className="section-title">Why Choose EMPHASIS</h2>

  <div className="why-grid">
    <div className="why-card">
      <FaHardHat className="why-icon" />
      <h3>Safety First</h3>
      <p>
        Strict safety standards across all projects and operational environments.
      </p>
    </div>

    <div className="why-card">
      <FaCheckCircle className="why-icon" />
      <h3>Quality Assurance</h3>
      <p>
        Delivering work that meets industry standards and client expectations.
      </p>
    </div>

    <div className="why-card">
      <FaIndustry className="why-icon" />
      <h3>Proven Experience</h3>
      <p>
        Over a decade of experience in industrial and infrastructure projects.
      </p>
    </div>

    <div className="why-card">
      <FaCogs className="why-icon" />
      <h3>Advanced Technology</h3>
      <p>
        Modern tools and systems for efficient project execution.
      </p>
    </div>
  </div>
</section>
{/* ===== CERTIFICATIONS & CLIENTS ===== */}
<section className="certifications-clients">
  <span className="section-tag">TRUST & COMPLIANCE</span>
  <h2 className="section-title">Certifications & Clients</h2>

  <div className="certifications-grid">
    {/* Certifications */}
   

    {/* Clients */}
   <div className="clients-logos">
  {[
    "/acwa_power-removebg-preview.png",
    "/aramco_logo-removebg-preview.png",
    "/ctci_logo-removebg-preview.png",
    "/daewoo_en_c_logo-removebg-preview.png",
    "/dywidag_logo-removebg-preview.png",
    "/fluor-removebg-preview.png",
    "/gs_n_ec-removebg-preview.png",
    "/itt_industries-removebg-preview.png",
    "/redtag-removebg-preview.png",
    "/sabic-removebg-preview.png",
    "/sadara-removebg-preview.png",
    "/sasakura-removebg-preview.png",
    "/saudi_water_authority-removebg-preview.png",
    "/seimens_logo-removebg-preview.png",
    "/sinopec_logo-removebg-preview.png",
    "/sk_e_n_c-removebg-preview.png",
    "/swcc-removebg-preview.png",
    "/satorp-removebg-preview.png"
  ].map((logo, index) => (
    <div className="logo-item" key={index}>
      <img src={logo} alt="Client Logo" />
    </div>
  ))}
</div>

  </div>
</section>

{/* ===== CALL TO ACTION ===== */}
<section className="home-cta">
  <div className="cta-content">
    <h2>Ready to Start Your Next Project?</h2>
    <p>
      Partner with EMPHASIS for safe, reliable, and high-quality industrial
      construction solutions.
    </p>

    <div className="cta-buttons">
      <Link to="/contact" className="btn-primary">
        Contact Us
      </Link>
      <Link to="/contact" className="btn-secondary">
        Request a Quote
      </Link>
    </div>
  </div>
</section>

    </>
  );
}
