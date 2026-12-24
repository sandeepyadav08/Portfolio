import { Container } from "./styles";
import ScrollAnimation from "react-animate-on-scroll";
import content from "../../content/experience.json";

interface Job {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

// Edited from /admin. Newest job first.
const jobs: Job[] = content.jobs;

export function Experience() {
  return (
    <Container id="experience">
      <h2>Experience</h2>
      {jobs.map((job) => (
        <ScrollAnimation key={`${job.company} ${job.period}`} animateIn="fadeInUp">
          <article className="job">
            <div className="job-heading">
              <h3>{job.role}</h3>
              <span>{job.period}</span>
            </div>
            <p>{job.company}, {job.location}</p>
            <ul>
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        </ScrollAnimation>
      ))}
    </Container>
  );
}
