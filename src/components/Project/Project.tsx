import { Container } from "./styles";
import githubIcon from "../../assets/github.svg"
// import DownloadApp from '../../assets/download.webp'
import externalLink from "../../assets/external-link.svg"
import ScrollAnimation from "react-animate-on-scroll";


export function Project() {
  return (
    <Container id="project">
      <h2>My Projects</h2>
      <div className="projects">

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"> <title>Folder</title> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path> </svg>
              <div className="project-links">
                <a href="https://apps.apple.com/us/app/coordinatorhr/id6822621442" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="View on the App Store" /></a>
              </div>
            </header>
            <div className="body">
              <h3>CoordinatorHR</h3>
              <p>A live App Store app for managing employees and attendance. Admins, managers and employees each get their own level of access. Geo-fenced check-ins cut proxy attendance by 90% for 100+ users, and optimized REST APIs handle 500+ daily transactions 40% faster.</p>
            </div>
            <footer> <ul className="tech-list"> <li>React Native</li> <li>Node.js</li> <li>MySQL</li> <li>REST API</li> </ul> </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"> <title>Folder</title> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path> </svg>
              <div className="project-links">
                <a href="https://github.com/sandeepyadav08/resume-ai-toolkit" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" /></a>
                <a href="https://resume-ai-toolkit.vercel.app/" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" /></a>
              </div>
            </header>
            <div className="body">
              <h3>Resume Matcher</h3>
              <p>An AI-powered career assistant. Compare a resume with a job description to get a match score, an ATS readability check, a tailored resume as a PDF, a mock interview with feedback, a 7-day learning plan for missing skills and ready-to-send recruiter messages.</p>
            </div>
            <footer> <ul className="tech-list"> <li>Python</li> <li>Flask</li> <li>Generative AI</li> <li>JavaScript</li> </ul> </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href="https://github.com/sandeepyadav08/IIM-Admission-Portal" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
                <a href="https://github.com/user-attachments/assets/a31c7b2a-70da-4354-84ba-bb6ccbcc3091" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>IIM-Admission-Portal</h3>
              <p>A comprehensive admission management system for <strong>PGP, PhD, EPhD, and EMBA programs</strong>.
                Features applicant workflows, fee tracking, scheduling, and real-time analytics. 
        Backend APIs built with Node.js and MySQL for secure and dynamic data handling.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>React Native</li>
                <li>Node.js</li>
                <li>MySQL</li>
                <li>REST APIs</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"> <title>Folder</title> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path> </svg>
              <div className="project-links">
                <a href="https://github.com/sandeepyadav08/To-Do-List" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" /></a>
                <a href="https://sandeepyadav08.github.io/To-Do-List/" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" />
                </a> </div>
            </header>
            <div className="body">
              <h3>To-Do-List</h3>
              <p>A to-do list that boosts productivity by organizing tasks, prioritizing responsibilities and tracking progress. Supports local storage, displays the current date and time, is responsive on all devices, and lets users choose among different themes.</p>
            </div>
            <footer> <ul className="tech-list"> <li>JavaScript</li> <li>CSS3</li> <li>HTML5</li> </ul> </footer>
          </div>
        </ScrollAnimation>


        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href="https://github.com/sandeepyadav08/GoogleMapsClone" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
                <a href="https://sandeepyadav08.github.io/GoogleMapsClone/" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>Google map clone</h3>
              <p>
              Navigate the real-time world map. The application displays the shortest path between two destinations and the time taken by different modes of transport (Traffic, Driving, Cycling, Walking).
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>JavaScript and APIs</li>
                <li>Mapbox</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href="https://github.com/sandeepyadav08/WeatherSense" target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
                <a href="https://sandeepyadav08.github.io/WeatherSense/" target="_blank" rel="noreferrer">
                  <img src={externalLink} alt="Visit site" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>WeatherSense</h3>
              <p>
              WeatherSense is a web application that provides real-time weather information for your location or any city you search for. You can check the current temperature, wind speed, humidity, and cloud cover easily.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>JavaScript</li>
                <li>HTML5</li>
                <li>CSS3</li>
                <li>Geolocation API</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg width="50" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="#23ce6b" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"> <title>Folder</title> <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path> </svg>
            </header>
            <div className="body">
              <h3>KDM Rewards</h3>
              <p>A scratch card rewards platform for KDM Dental Equipment. One app serves three separate portals for admins, staff and doctors, each with its own sign-in and access. Built end to end with one other developer, from the Next.js frontend to the Laravel API, and tested on both desktop and mobile.</p>
            </div>
            <footer> <ul className="tech-list"> <li>Next.js</li> <li>React</li> <li>TypeScript</li> <li>Laravel</li> </ul> </footer>
          </div>
        </ScrollAnimation>

      </div>
    </Container>
  );
}
