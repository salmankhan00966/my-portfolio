import "../styles/Footer.css";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Side */}

        <div className="footer-about">
          <h2>Salman Khan</h2>

          <p>
            Frontend Web Developer passionate about creating responsive and
            modern websites using React.js.
          </p>
        </div>

        {/* Quick Links */}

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

        {/* Social Links */}

        <div className="footer-social">
          <h3>Follow Me</h3>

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
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:salmankhan.webdev@gmail.com">
            <FaEnvelope />
          </a>
        </div>
      </div>

      <hr />

      <p className="copyright">© 2026 Salman Khan. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
