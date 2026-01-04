import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo / About */}
        <div className="footer-section">
          <h3>EMPHASIS</h3>
          <p>
            Delivering quality projects and trusted engineering solutions
            across the region.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
           
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/safety-quality">Safety & Quality</Link></li>
             <li><Link to="/about">About</Link></li>
            <li><Link to="/clients">Clients</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@emphasis.sa</p>
          <p>Phone: +966 000 000 000</p>
          <p>Location: Saudi Arabia</p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Emphasis. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
