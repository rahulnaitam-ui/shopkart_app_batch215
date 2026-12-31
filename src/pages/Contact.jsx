import { useState } from "react";
import { FaEnvelope, FaLocationDot, FaPhone, FaPaperPlane } from "react-icons/fa6";
import "./Contact.css";

const initialForm = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState(initialForm);
  const [submittedName, setSubmittedName] = useState("");

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (submittedName) setSubmittedName("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedName(formData.name.trim());
    setFormData(initialForm);
  };

  return (
    <main className="contact-page">
      <header className="contact-heading">
        <p className="contact-eyebrow">WE’RE HERE TO HELP</p>
        <h1>Let’s talk.</h1>
        <p>Questions, feedback, or need a hand with an order? Send us a message.</p>
      </header>

      <div className="contact-layout">
        <section className="contact-info" aria-labelledby="contact-info-title">
          <div className="contact-info-intro">
            <p className="contact-eyebrow">GET IN TOUCH</p>
            <h2 id="contact-info-title">We’d love to hear from you.</h2>
            <p>Choose the way that works best for you, or fill out the form and we’ll be in touch.</p>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-icon"><FaEnvelope aria-hidden="true" /></span>
            <div><h3>Email</h3><a href="mailto:support@shopkart.in">support@shopkart.in</a></div>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-icon"><FaPhone aria-hidden="true" /></span>
            <div><h3>Call our team</h3><a href="tel:+9118001234567">+91 1800 123 4567</a></div>
          </div>
          <div className="contact-info-card">
            <span className="contact-info-icon"><FaLocationDot aria-hidden="true" /></span>
            <div><h3>Customer care</h3><p>Here for your ShopKart questions</p></div>
          </div>
          <div className="contact-response-note">
            <span className="contact-response-dot" />
            <p>Our support team is ready to help with your shopping experience.</p>
          </div>
        </section>

        <section className="contact-form-panel" aria-labelledby="contact-form-title">
          <div className="contact-form-heading">
            <h2 id="contact-form-title">Send us a message</h2>
            <p>Fill in the details below and we’ll get back to you.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label>
                Your name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Alex Morgan"
                  autoComplete="name"
                  required
                />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>
            </div>
            <label>
              Subject
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="How can we help?"
                required
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us a little more..."
                rows="5"
                required
              />
            </label>
            <button type="submit" className="contact-submit-button">
              Send message <FaPaperPlane aria-hidden="true" />
            </button>
            <p className="contact-success-message" role="status" aria-live="polite">
              {submittedName && `Thanks, ${submittedName}! Your message has been received.`}
            </p>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Contact;
