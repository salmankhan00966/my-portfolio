import "../styles/Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left */}
        <div className="footer-about">
          <h2>Salman Khan</h2>
          <p>Frontend Web Developer</p>

          <div className="footer-social">
            <a
              href="https://github.com/salmankhan00966"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/salman-khan-832036227/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a href="mailto:your@email.com">
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Center */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Right */}
        <div className="footer-contact">
          <h3>Contact</h3>

          <p>Saudi Arabia</p>
          <p>Frontend Web Developer</p>
          <p>Available for Freelance</p>
        </div>
      </div>

      <hr />

      <p className="copyright">© 2026 Salman Khan. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
