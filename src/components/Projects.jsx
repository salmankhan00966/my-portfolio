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
      title: "Spotify Clone",
      image: spotify,
      description:
        "A responsive Spotify UI clone built using HTML, CSS, and JavaScript.",
      github: "https://github.com/salmankhan00966/spotify-clone",
      demo: "https://spotify-clone-woad-rho.vercel.app",
    },

    {
      id: 2,
      title: "My Task Manager",
      image: taskManager,
      description:
        "A task manager application to add, complete, and delete tasks.",
      github: "https://github.com/salmankhan00966/my-task-manager",
      demo: "https://my-task-manager-dj2l.vercel.app",
    },

    {
      id: 3,
      title: "Tour Explorer",
      image: tourExplorer,
      description: "A responsive tourism website built with React.",
      github: "https://github.com/salmankhan00966/tour-explorer",
      demo: "https://tour-explorer-amber.vercel.app",
    },

    {
      id: 4,
      title: "Portfolio Website",
      image: portfolio,
      description: "My personal portfolio website built with React.",
      github: "https://github.com/salmankhan00966/my-portfolio",
      demo: "https://my-portfolio-sage-zeta-72.vercel.app",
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
