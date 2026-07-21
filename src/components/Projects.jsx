import "../styles/Projects.css";
import ProjectCard from "./ProjectCard";

import spotify from "../assets/images/spotify.png";
import taskManager from "../assets/images/task-manager.png";
import tourExplorer from "../assets/images/tour-explorer.png";
import portfolio from "../assets/images/portfolio.png";

function Projects() {
  const projects = [
    {
      id: 1,
      image: spotify,
      title: "Spotify Clone",
      description:
        "A responsive Spotify-inspired music streaming website built with HTML, CSS, and JavaScript.",
      github: "https://github.com/salmankhan00966/spotify-clone",
      demo: "#",
    },

    {
      id: 2,
      image: taskManager,
      title: "My Task Manager",
      description:
        "A task management application where users can add, edit, delete, and organize daily tasks.",
      github: "https://github.com/salmankhan00966/my-task-manager",
      demo: "#",
    },

    {
      id: 3,
      image: tourExplorer,
      title: "Tour Explorer",
      description:
        "A modern travel website built with React.js featuring destinations, gallery, and contact pages.",
      github: "https://github.com/salmankhan00966/tour-explorer",
      demo: "https://tour-explorer-amber.vercel.app",
    },

    {
      id: 4,
      image: portfolio,
      title: "Portfolio Website",
      description:
        "A personal portfolio website built with React.js to showcase my skills and projects.",
      github: "https://github.com/salmankhan00966/my-portfolio",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      <div className="projects-container">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            image={project.image}
            title={project.title}
            description={project.description}
            github={project.github}
            demo={project.demo}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
