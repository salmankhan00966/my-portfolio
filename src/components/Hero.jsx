import "./../styles/Hero.css";
import profile from "../assets/images/profile.jpg";

function Hero() {
  return (
    <section id="home" className="hero">
      {/* Left Side */}
      <div className="hero-text">
        <h3>Assalam o Alaikom</h3>

        <h1>Salman Khan</h1>

        <h2>Frontend Web Developer</h2>

        <p>
          I create responsive, modern and user-friendly websites using HTML,
          CSS, JavaScript and React.js.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Download CV</button>

          <button className="btn-secondary">View Projects</button>
        </div>
      </div>

      {/* Right Side */}
      <div className="hero-image">
        <img src={profile} alt="Salman Khan" />
      </div>
    </section>
  );
}

export default Hero;
