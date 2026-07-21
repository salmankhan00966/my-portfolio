import "../styles/Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>

      <div className="contact-container">
        {/* Left Side */}

        <div className="contact-info">
          <h3>Get In Touch</h3>

          <p>
            <strong>Email:</strong>
            <br />
            salmankhan.webdev@gmail.com
          </p>

          <p>
            <strong>Phone:</strong>
            <br />
            +966 549260764
          </p>

          <p>
            <strong>Location:</strong>
            <br />
            Riyadh, Saudi Arabia
          </p>

          <p>
            <strong>GitHub:</strong>
            <br />
            github.com/salmankhan00966
          </p>

          <p>
            <strong>LinkedIn:</strong>
            <br />
            linkedin.com/in/salman-khan-832036227/
          </p>
        </div>

        {/* Right Side */}

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <input type="text" placeholder="Subject" />

          <textarea rows="6" placeholder="Your Message"></textarea>

          <button>Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
