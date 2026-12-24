import { Container } from "./styles";
import { ProjectCard } from "./ProjectCard";
import { projects } from "./projects";

export function Project() {
  return (
    <Container id="project">
      <h2>My Projects</h2>
      <div className="projects">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Container>
  );
}
