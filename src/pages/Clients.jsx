import React from "react";

// Example client logos
const clientLogos = [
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
  "/satorp-removebg-preview.png",
];


const Clients = () => {
  return (
    <div className="clients-page">

      {/* Hero Section */}
      <section className="clients-hero">
        <div className="clients-hero-content">
          <h1>Our Clients</h1>
          <p>Trusted by government and private sector leaders across Saudi Arabia</p>
        </div>
      </section>

      {/* Client Logos Grid */}
      <section className="clients-logos-section">
        <div className="clients-logos">
          {clientLogos.map((logo, index) => (
            <div key={index} className="clients-logo-card">
              <img src={logo} alt={`Client ${index + 1}`} />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Clients;
