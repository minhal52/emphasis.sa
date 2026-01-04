// SafetyQuality.jsx
import React from "react";

const SafetyQuality = () => {
  return (
    <div className="sq-page">

      {/* Hero Section */}
      <section className="sq-hero">
        <div className="sq-hero-content">
          <h1>Health, Safety & Quality at EMPHASIS</h1>
          <p>
            Our commitment to safety, quality, and excellence drives every project we undertake.
          </p>
        </div>
      </section>

      {/* Safety Policy */}
      <section className="sq-section">
        <h2>Safety Policy</h2>
        <p>
          At EMPHASIS, safety is our top priority. We implement a rigorous loss prevention program designed to prevent both human distress and financial loss, strictly upholding international standards while accommodating local requirements.
        </p>
        <p>
          Only fully qualified personnel are employed, and new or inexperienced workers are given comprehensive training and close supervision until they are competent to work independently.
        </p>
        <p>
          Following safety protocols is non-negotiable, and any violations are met with serious consequences, including termination. Our dedication ensures projects are executed with the highest level of care, safeguarding employees and operations.
        </p>
      </section>

      {/* Quality Policy */}
      <section className="sq-section sq-alt">
        <h2>Quality Policy</h2>
        <p>
          EMPHASIS is committed to delivering top-tier trading, contracting, and related services. We focus on exceptional quality at competitive prices.
        </p>
        <ul>
          <li>Consistently exceeding customer expectations</li>
          <li>Ensuring uncompromising quality in all projects</li>
          <li>Honoring contractual obligations and legal requirements</li>
          <li>Maintaining a safe and supportive work environment</li>
          <li>Pursuing continuous improvement in all operations</li>
        </ul>
      </section>

      {/* Quality Program */}
      <section className="sq-section">
        <h2>Quality Program</h2>
        <ul>
          <li>Provide the highest standard of service for all clients</li>
          <li>Ensure management team has superior qualifications and expertise</li>
          <li>Manage projects efficiently using advanced techniques</li>
          <li>Conduct comprehensive reviews of all project aspects</li>
          <li>Prioritize ongoing training and skill enhancement</li>
          <li>Incorporate robust Quality Assurance and Control in every project</li>
        </ul>
      </section>

      {/* Quality Management */}
      <section className="sq-section sq-alt">
        <h2>Quality Management</h2>
        <div className="sq-cards">
          <div className="sq-card">
            <h3>General Management</h3>
            <p>
              Effective management of complex projects involves coordination, planning, decision-making, and evaluation to streamline project structures for success.
            </p>
          </div>
          <div className="sq-card">
            <h3>Project Planning</h3>
            <p>
              Thorough preparation ensures contractual objectives align with planning efforts. Continuous policy development ensures long-term project success.
            </p>
          </div>
          <div className="sq-card">
            <h3>Resource Utilization</h3>
            <p>
              Maximize resources via staffing, team structure, and monitoring expenditures. Supplier selection is rigorous to ensure optimal results.
            </p>
          </div>
          <div className="sq-card">
            <h3>Responsiveness & Flexibility</h3>
            <p>
              EMPHASIS adapts to client needs and emergencies, ensuring smooth execution at all times.
            </p>
          </div>
          <div className="sq-card">
            <h3>Coordination</h3>
            <p>
              Timely involvement of all stakeholders ensures project objectives are met efficiently.
            </p>
          </div>
          <div className="sq-card">
            <h3>Quality of Service</h3>
            <p>
              Delivering the highest quality is the cornerstone of our operation, serving as a model for future endeavors.
            </p>
          </div>
          <div className="sq-card">
            <h3>Quality Control & Training</h3>
            <p>
              Structured QA/QC programs and professional training equip employees with the skills to excel.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sq-cta">
        <a href="/emphasis-profile Brochure.pdf" className="sq-btn">Download Full Brochure</a>
      </section>

    </div>
  );
};

export default SafetyQuality;
