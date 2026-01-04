export default function About() {
  return (
    <>
      {/* ===== ABOUT HERO ===== */}
      <section className="about-hero">
        <div className="about-hero-overlay">
          <div className="about-hero-content">
            <h1>About EMPHASIS</h1>
            <p className="about-tagline">QUALITY THAT MATTERS</p>
          </div>
        </div>
      </section>

      {/* ===== INTRODUCTION ===== */}
      <section className="about-section intro-section">
        <div className="container">
          <h2 className="section-title">Company Introduction</h2>
          <p>
            EMPHASIS, established in 2013, is a leading force in Saudi Arabia's
            industrial construction sector, dedicated to driving the nation's
            economic growth through partnerships with both government and private
            entities.
          </p>
          <p>
            From large-scale infrastructure to innovative commercial projects, we
            have built a diverse portfolio that reflects our adaptability and
            expertise, backed by a highly experienced and loyal workforce.
          </p>
        </div>
      </section>

      {/* ===== VISION & MISSION ===== */}
      <section className="about-section light-bg">
        <div className="container two-col">
          <div className="info-box vision-box">
            <h3>Our Vision</h3>
            <p>
              To be recognized as a market leader in the trading & contracting
              industry, setting the standard for excellence.
            </p>
          </div>

          <div className="info-box mission-box">
            <h3>Our Mission</h3>
            <p>
              To deliver high-quality and safe trading & contracting services
              that exceed customer expectations through exceptional performance,
              integrity, and fair pricing.
            </p>
          </div>
        </div>
      </section>

      {/* ===== CORE VALUES ===== */}
      <section className="about-section">
        <div className="container">
          <h2 className="section-title">Core Values</h2>

          <div className="values-grid">
            {[
              "Safety",
              "Integrity",
              "Empowerment",
              "Innovation",
              "Quality",
              "Potential",
              "Accountability",
              "Excellence",
              "Customer-Centric",
              "Balance",
            ].map((value, index) => (
              <div className="value-card hover-card" key={index}>
                <h4>{value}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MANAGEMENT & ORGANISATION ===== */}
      <section className="about-section light-bg">
        <div className="container split-section">
          <div className="split-image">
            <img src="/management.jpeg" alt="Management Team" />
          </div>

          <div className="split-content">
            <h2 className="section-title left">Management & Organisation</h2>
            <p>
              Our management team brings together global expertise across
              Engineering, Operations, Inspection, IT, Business, and
              Administration, ensuring seamless and timely project execution.
            </p>
            <p>
              EMPHASIS aligns the unique capabilities of its associates with the
              right tasks, delivering consistent value and operational excellence
              for clients.
            </p>
          </div>
        </div>
      </section>

    <section className="about-section">
  <div className="container split-section reverse">
    <div className="split-content">
      <h2 className="section-title left">Our Team</h2>
      <p>
        EMPHASIS is built on the strength of a well-rounded team of engineers, inspectors, administrators, technical experts,
        and skilled and unskilled workers. From the beginning, we have strategically deployed diverse technical and management professionals.
      </p>
      <p>
        Through continuous professional development and a culture of teamwork, innovation, and accountability, our workforce remains
        equipped to meet the highest industry standards and deliver exceptional results across projects of any scale.
      </p>
    </div>
    <div className="split-image">
      <img src="/our team.jpeg" alt="Our Team" />
    </div>
  </div>
</section>

    </>
  );
}
