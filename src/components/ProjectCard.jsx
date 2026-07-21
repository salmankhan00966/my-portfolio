import "../styles/ProjectCard.css";

function ProjectCard(props) {
  return (
    <div className="project-card">
      <img src={props.image} alt={props.title} className="project-image" />

      <div className="project-content">
        <h3>{props.title}</h3>

        <p>{props.description}</p>

        <div className="project-buttons">
          <a
            href={props.github}
            target="_blank"
            rel="noopener noreferrer"
            className="github-btn"
          >
            GitHub
          </a>

          <a
            href={props.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="demo-btn"
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
