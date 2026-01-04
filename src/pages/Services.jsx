import { Link } from "react-router-dom";

// ===== SERVICES DATA =====
const servicesData = [
  {
    title: "Industrial Construction",
    description:
      "Full-spectrum industrial construction including feasibility studies, design, and project execution for energy and industrial facilities.",
    image: "/industrialconstruction service.webp",
  },
  {
    title: "Road Construction",
    description:
      "New road construction, rehabilitation, and pavement solutions connecting communities across Saudi Arabia.",
    image: "/roadconstruction service.jpeg",
  },
  {
    title: "Earth Works",
    description:
      "Topsoil stripping, grading, excavation, backfilling, and site preparation for industrial and commercial projects.",
    image: "/earthworksservice.jpeg",
  },
  {
    title: "Building Construction",
    description:
      "Comprehensive building solutions for industrial, commercial, educational, and institutional projects.",
    image: "/buildingconstructionservice.jpeg",
  },
  {
    title: "Concrete & Steel Structural Works",
    description:
      "Design-build and fabrication of steel structures, concrete works, and commercial/industrial storage facilities.",
    image: "/concretesteel service.jpeg",
  },
  {
    title: "Demolition",
    description:
      "Safe and efficient demolition services with recycling and minimal environmental impact.",
    image: "/demolition service.jpeg",
  },
  {
    title: "Interior Construction",
    description:
      "Complete interior solutions including HVAC, MEP, security, and bespoke furniture installations.",
    image: "/interiorcomstructions ervice.jpeg",
  },
  {
    title: "Aluminium & Cladding",
    description:
      "Architectural façades, structural glazing, doors, windows, and high-quality aluminium cladding solutions.",
    image: "/aluminiumcladdingservice.jpeg",
  },
];

// ===== ELECTRICAL SERVICES DATA =====
const electricalData = [
  {
    title: "Electrical Erection & Maintenance",
    description:
      "End-to-end electrical services for LV and MV systems including installation, testing, and maintenance.",
    image: "/electrical erection and mainatin.jpeg",
  },
  {
    title: "Instrumentation & Control Systems",
    description:
      "Industrial automation solutions, control panels, flow meters, and analytical instrumentation for process optimization.",
    image: "/instrumentationcontrolsystem.jpeg",
  },
  {
    title: "UPS & Critical Power Systems",
    description:
      "Design, installation, and maintenance of AC/DC UPS systems, batteries, stabilizers, and power converters.",
    image: "/ups n critical power systrm.jpeg",
  },
  {
    title: "Switchgears & Substation Maintenance",
    description:
      "Installation, inspection, maintenance, and upgrade of LV/MV switchgears and substation systems.",
    image: "/switchgears.jpeg",
  },
];

// ===== AUTOMATION SERVICES DATA =====
const automationData = [
  {
    title: "Process Automation (DCS, PLC, SCADA)",
    description:
      "Design, installation, and commissioning of advanced process automation and building management systems.",
    image: "/scada,plc.avif",
  },
  {
    title: "Lighting & HVAC Systems",
    description:
      "Comprehensive industrial and commercial lighting and HVAC solutions, including installation, upgrades, and maintenance.",
    image: "/hvac ligtng.jpeg",
  },
];

// ===== INSPECTION SERVICES DATA =====
const inspectionData = [
  {
    title: "Third Party On-Site Inspection & Testing",
    description:
      "Reliable soil, concrete, and material testing through certified third-party laboratories and field inspections.",
    image: "/inspection.jpeg",
  },
];

// ===== SERVICES PAGE =====
export default function Services() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="services-hero">
        <div className="services-hero-overlay">
          <div className="services-hero-content">
            <h1>Our Services</h1>
            <p>
              Integrated industrial, construction, electrical, and automation
              solutions across Saudi Arabia.
            </p>
          </div>
        </div>
      </section>

      {/* ===== INTRO ===== */}
      <section className="services-intro">
        <div className="container">
          <p>
            EMPHASIS is a leading multi-disciplinary construction and industrial
            solutions provider. We specialize in delivering complex projects across
            Saudi Arabia with unmatched expertise and quality.
          </p>
        </div>
      </section>

      {/* ===== CONSTRUCTION ===== */}
      <ServiceSection title="Construction Services" services={servicesData} />

      {/* ===== ELECTRICAL ===== */}
      <ServiceSection
        title="Electrical & Power Solutions"
        services={electricalData}
        lightBg
      />

      {/* ===== AUTOMATION ===== */}
      <ServiceSection title="Automation & Systems" services={automationData} />

      {/* ===== INSPECTION (INLINE STYLED) ===== */}
      <section
        style={{
          padding: "80px 20px",
          background: "#ffffff",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "34px",
            marginBottom: "50px",
            color: "#111",
          }}
        >
          Inspection & Testing
        </h2>

        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "30px",
          }}
        >
          {inspectionData.map((service, index) => (
            <div
              key={index}
              style={{
                background: "#fff",
                borderRadius: "6px",
                overflow: "hidden",
                textAlign: "center",
              }}
            >
              <img
                src={service.image}
                alt={service.title}
                style={{
                  width: "auto",
                  height: "300px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "20px" }}>
                <h3
                  style={{
                    color: "#c40000",
                    fontSize: "20px",
                    marginBottom: "12px",
                  }}
                >
                  {service.title}
                </h3>

                <p
                  style={{
                    fontSize: "14px",
                    color: "#555",
                    lineHeight: "1.5",
                  }}
                >
                  {service.description}
                </p>

                <a
                  href={`mailto:info@emphasis.sa?subject=${encodeURIComponent(
                    service.title + " Enquiry"
                  )}&body=Hello EMPHASIS Team,%0D%0A%0D%0AI would like to enquire about ${encodeURIComponent(
                    service.title
                  )}.%0D%0A%0D%0AThank you.`}
                  style={{
                    display: "inline-block",
                    marginTop: "10px",
                    fontWeight: "600",
                    color: "#111",
                    textDecoration: "none",
                  }}
                >
                  Enquire Now →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="services-cta">
        <h2>Need Expert Support for Your Project?</h2>
        <p>Talk to our team and get tailored industrial solutions.</p>

        <div className="cta-buttons">
          <Link to="/contact" className="btn-primary">
            Contact Us
          </Link>
          <Link to="/contact" className="btn-secondary">
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}

// ===== SERVICE SECTION COMPONENT =====
function ServiceSection({ title, services, lightBg }) {
  return (
    <section className={`services-section ${lightBg ? "light-bg" : ""}`}>
      <h2 className="section-title">{title}</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
}

// ===== SERVICE CARD COMPONENT =====
function ServiceCard({ title, description, image }) {
  return (
    <div className="service-box">
      <div className="service-image">
        <img src={image} alt={title} />
      </div>
      <div className="service-info">
        <h3>{title}</h3>
        <p>{description}</p>

        <a
          href={`mailto:info@emphasis.sa?subject=${encodeURIComponent(
            title + " Enquiry"
          )}&body=Hello EMPHASIS Team,%0D%0A%0D%0AI would like to enquire about ${encodeURIComponent(
            title
          )}.%0D%0A%0D%0AThank you.`}
        >
          Enquire Now →
        </a>
      </div>
    </div>
  );
}
