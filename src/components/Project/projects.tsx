import { ReactNode } from "react";

export interface ProjectData {
  title: string;
  description: ReactNode;
  tech: string[];
  /** GitHub repository. Leave out to hide the icon. */
  github?: string;
  /** Live site, store page or demo. Leave out to hide the icon. */
  link?: string;
  /** Screen reader text for the link icon. Defaults to "Visit site". */
  linkLabel?: string;
}

// Cards appear on the page in this order. To add a project, add an entry here.
export const projects: ProjectData[] = [
  {
    title: "CoordinatorHR",
    description:
      "A live App Store app for managing employees and attendance. Admins, managers and employees each get their own level of access. Geo-fenced check-ins cut proxy attendance by 90% for 100+ users, and optimized REST APIs handle 500+ daily transactions 40% faster.",
    tech: ["React Native", "Node.js", "MySQL", "REST API"],
    link: "https://apps.apple.com/us/app/coordinatorhr/id6822621442",
    linkLabel: "View on the App Store",
  },
  {
    title: "KDM Rewards",
    description:
      "A scratch card rewards platform for KDM Dental Equipment. One app serves three separate portals for admins, staff and doctors, each with its own sign-in and access. Built end to end with one other developer, from the Next.js frontend to the Laravel API, and tested on both desktop and mobile.",
    tech: ["Next.js", "React", "TypeScript", "Laravel"],
    link: "https://doctorkdm.dhavalhost.com/login",
    linkLabel: "Visit the doctor portal",
  },
  {
    title: "Resume Matcher",
    description:
      "An AI-powered career assistant. Compare a resume with a job description to get a match score, an ATS readability check, a tailored resume as a PDF, a mock interview with feedback, a 7-day learning plan for missing skills and ready-to-send recruiter messages.",
    tech: ["Python", "Flask", "Generative AI", "JavaScript"],
    github: "https://github.com/sandeepyadav08/resume-ai-toolkit",
    link: "https://resume-ai-toolkit.vercel.app/",
  },
  {
    title: "IIM-Admission-Portal",
    description: (
      <>
        A comprehensive admission management system for <strong>PGP, PhD, EPhD, and EMBA programs</strong>.
        Features applicant workflows, fee tracking, scheduling, and real-time analytics.
        Backend APIs built with Node.js and MySQL for secure and dynamic data handling.
      </>
    ),
    tech: ["React Native", "Node.js", "MySQL", "REST APIs"],
    github: "https://github.com/sandeepyadav08/IIM-Admission-Portal",
    link: "https://github.com/user-attachments/assets/a31c7b2a-70da-4354-84ba-bb6ccbcc3091",
  },
  {
    title: "To-Do-List",
    description:
      "A to-do list that boosts productivity by organizing tasks, prioritizing responsibilities and tracking progress. Supports local storage, displays the current date and time, is responsive on all devices, and lets users choose among different themes.",
    tech: ["JavaScript", "CSS3", "HTML5"],
    github: "https://github.com/sandeepyadav08/To-Do-List",
    link: "https://sandeepyadav08.github.io/To-Do-List/",
  },
  {
    title: "Google map clone",
    description:
      "Navigate the real-time world map. The application displays the shortest path between two destinations and the time taken by different modes of transport (Traffic, Driving, Cycling, Walking).",
    tech: ["JavaScript and APIs", "Mapbox"],
    github: "https://github.com/sandeepyadav08/GoogleMapsClone",
    link: "https://sandeepyadav08.github.io/GoogleMapsClone/",
  },
  {
    title: "WeatherSense",
    description:
      "WeatherSense is a web application that provides real-time weather information for your location or any city you search for. You can check the current temperature, wind speed, humidity, and cloud cover easily.",
    tech: ["JavaScript", "HTML5", "CSS3", "Geolocation API"],
    github: "https://github.com/sandeepyadav08/WeatherSense",
    link: "https://sandeepyadav08.github.io/WeatherSense/",
  },
];
