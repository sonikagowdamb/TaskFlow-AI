import ProjectCard from "../components/cards/ProjectCard";
import projects from "../data/projects";

function Projects() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Projects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            status={project.status}
            priority={project.priority}
            team={project.team}
            deadline={project.deadline}
          />
        ))}
      </div>
    </div>
  );
}

export default Projects;