import "../styles/Footer.css";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <h2>Salman Khan</h2>

      <p>Frontend Web Developer</p>

      <div className="footer-links">
        {/* GitHub */}
        <a
          href="https://github.com/salmankhan00966"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/salman-khan-832036227/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>

        {/* Email */}
        <a
          href="mailto:salmankhan.webdev@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaEnvelope />
        </a>
      </div>

      <p className="copyright">© 2026 Salman Khan. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
