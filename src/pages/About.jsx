import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* Hero / Intro Section */}
      <section className="about-intro">
        <h1>About Batcheet</h1>
        <p>
          Batcheet is your ultimate destination for top-quality products with fast delivery. 
          We are committed to providing the best service and value to our customers.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <h2>Why Choose Us</h2>
        <div className="choose-grid">
          <div className="choose-card">
            <h3>Quality Products</h3>
            <p>We source only high-quality products to ensure complete customer satisfaction.</p>
          </div>
          <div className="choose-card">
            <h3>Fast Delivery</h3>
            <p>Quick and reliable delivery ensures your products reach you on time.</p>
          </div>
          <div className="choose-card">
            <h3>24/7 Support</h3>
            <p>Our support team is always available to assist you with any queries.</p>
          </div>
          <div className="choose-card">
            <h3>Secure Payments</h3>
            <p>Safe and encrypted payment methods for a worry-free shopping experience.</p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section">
        <h2>Contact Us</h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

    </div>
  );
}

export default About;
