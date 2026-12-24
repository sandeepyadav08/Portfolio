import { Container } from "./styles";
import ScrollAnimation from "react-animate-on-scroll";

interface Job {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

// Newest job first. To add a job, add an entry here.
const jobs: Job[] = [
  {
    role: "Full-Stack Developer",
    company: "D'arteweb",
    location: "Udaipur, Rajasthan, India",
    period: "Apr 2025 – Present",
    highlights: [
      "Build REST and GraphQL APIs with Node.js, Express.js and MySQL for web and mobile apps.",
      "Deliver iOS and Android apps from a single shared codebase, along with responsive React and TypeScript interfaces.",
      "Improved application performance by 25% by optimizing database queries and API responses.",
      "Reduced production bugs by 30% through systematic testing, debugging and code reviews.",
    ],
  },
];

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
