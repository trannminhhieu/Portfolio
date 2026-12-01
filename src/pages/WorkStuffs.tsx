import Floppy from "../components/ui/Floppy";
import TechStack from "../components/TechStack";
import "../styles/WorkStuffs.css";

type Project = {
  /** handwritten on the tape label */
  name: string;
  year: string;
  /** one line: what it is / what I did */
  blurb: string;
  /** a few tools, shown small under the blurb */
  stack: string[];
  /** label colour, so the tapes don't all look the same */
  color: string;
  /** if set, the tape links here */
  href?: string;
};

export type WorkStuffsProps = {
  role?: string;
  company?: string;
  since?: string;
  projects?: Project[];
};

// TODO: replace the placeholders with the real content
const PLACEHOLDER_PROJECTS: Project[] = [
  {
    name: "Project One",
    year: "20XX",
    blurb: "One line about what it is and what you did.",
    stack: ["Tool", "Tool", "Tool"],
    color: "#ffd43b",
  },
  {
    name: "Project Two",
    year: "20XX",
    blurb: "One line about what it is and what you did.",
    stack: ["Tool", "Tool"],
    color: "#74c0fc",
  },
  {
    name: "Project Three",
    year: "20XX",
    blurb: "One line about what it is and what you did.",
    stack: ["Tool", "Tool", "Tool"],
    color: "#ff8787",
  },
];

/**
 * What I do for work. Shown inside the About section after the pinned facts:
 * it continues their numbering ("04 — …"), then shows projects as small
 * floppy disks (components/ui/Floppy, scaled down). Hover or focus one to lift
 * it, slide its shutter open and read its note.
 */
export default function WorkStuffs({
  role = "Your Job Title",
  company = "Company",
  since = "20XX",
  projects = PLACEHOLDER_PROJECTS,
}: WorkStuffsProps) {
  return (
    <div className="work">
      <h2 className="work__kicker work__title">Work stuffs</h2>

      <div className="work__intro">
        <p className="work__label">These days I'm a</p>
        <p className="work__role">{role}</p>
        <p className="work__where">
          at {company} · since {since}
        </p>
      </div>

      <p className="work__kicker">Things I've worked on</p>

      <ul className="work__tapes">
        {projects.map((project, i) => {
          const Tag = project.href ? "a" : "div";
          return (
            <li key={i} className="work__item">
              <Tag
                className="tape"
                {...(project.href
                  ? { href: project.href, target: "_blank", rel: "noreferrer" }
                  : { tabIndex: 0 })}
              >
                {/* decorative drawing of the disk (name/year are repeated in work__sr) */}
                <span className="tape__shell">
                  <Floppy
                    className="tape__body"
                    label={project.name}
                    note={project.year}
                    color={project.color}
                    decorative
                  />
                </span>

                <span className="tape__note">
                  <span className="work__sr">
                    {project.name}, {project.year}.{" "}
                  </span>
                  {project.blurb}
                  <span className="tape__stack">{project.stack.join(" · ")}</span>
                </span>
              </Tag>
            </li>
          );
        })}
      </ul>

      <p className="work__kicker work__kicker--stack">Tech stack</p>
      <TechStack />
    </div>
  );
}
