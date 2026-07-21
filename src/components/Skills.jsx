import "../styles/Skills.css";

function Skills() {
  const skills = [
    {
      name: "HTML5",
      level: "Advanced",
    },
    {
      name: "CSS3",
      level: "Advanced",
    },
    {
      name: "JavaScript",
      level: "Intermediate",
    },
    {
      name: "React.js",
      level: "Intermediate",
    },
    {
      name: "Bootstrap",
      level: "Intermediate",
    },
    {
      name: "Git",
      level: "Intermediate",
    },
    {
      name: "GitHub",
      level: "Intermediate",
    },
    {
      name: "Responsive Design",
      level: "Advanced",
    },
  ];

  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h3>{skill.name}</h3>

            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
