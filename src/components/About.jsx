import "../styles/About.css";
import aboutImage from "../assets/images/about.jpg";

function About() {
  return (
    <section id="about" className="about">
      {/* Left Side */}
      <div className="about-image">
        <img src={aboutImage} alt="About Salman Khan" />
      </div>

      {/* Right Side */}
      <div className="about-content">
        <h2>About Me</h2>

        <p>
          My name is Salman Khan. I am a Frontend Web Developer with a BS in
          Computer Science. I enjoy creating responsive, modern, and
          user-friendly websites using HTML, CSS, JavaScript, and React.js.I
          will be very happy to get a chance to work with your company. I always
          want to learn more and improve my skills. I will do my best to ba a
          valuable part of your team.
        </p>

        <ul>
          <li> BS in Computer Science</li>
          <li> Frontend Web Developer</li>
          <li> Responsive Website Design</li>
          <li> React.js Projects</li>
        </ul>
      </div>
    </section>
  );
}

export default About;
