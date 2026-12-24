import content from "../../content/projects.json";

export interface ProjectData {
  title: string;
  /** Text between **double asterisks** is shown in bold. */
  description: string;
  tech: string[];
  /** GitHub repository. Leave out to hide the icon. */
  github?: string;
  /** Live site, store page or demo. Leave out to hide the icon. */
  link?: string;
  /** Screen reader text for the link icon. Defaults to "Visit site". */
  linkLabel?: string;
}

// Edited from /admin. Cards appear on the page in this order.
export const projects: ProjectData[] = content.projects;
