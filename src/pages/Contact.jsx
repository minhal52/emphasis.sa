

const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-wrapper">

        {/* Page Title */}
        <div className="contact-title">
          <h1>Contact Us</h1>
          <p>
            Please contact us for business inquiries, partnerships, or project discussions.
          </p>
        </div>

        {/* Content */}
        <div className="contact-grid">

          {/* Contact Information */}
          <div className="contact-details">
            <h2>Emphasis</h2>

            <div className="detail">
              <span>Address</span>
              <p>Saudi Arabia</p>
            </div>

            <div className="detail">
              <span>Email</span>
              <p>
                <a href="mailto:info@emphasis.sa">info@emphasis.sa</a>
              </p>
            </div>

            <div className="detail">
              <span>Phone</span>
              <p>+966 000 000 000</p>
            </div>

            <div className="detail">
              <span>Working Hours</span>
              <p>Sunday – Thursday<br />9:00 AM – 6:00 PM</p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <h2>Send a Message</h2>

            <div className="form-field">
              <label>Full Name</label>
              <input type="text" required />
            </div>

            <div className="form-field">
              <label>Email Address</label>
              <input type="email" required />
            </div>

            <div className="form-field">
              <label>Subject</label>
              <input type="text" />
            </div>

            <div className="form-field">
              <label>Message</label>
              <textarea rows="5" required />
            </div>

            <button type="submit">Submit</button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
