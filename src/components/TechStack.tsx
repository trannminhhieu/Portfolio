import { TECH_STACK, type Tech } from "../data/techStack";
import "../styles/TechStack.css";

/** shields.io static badge URL: https://shields.io/badges/static-badge */
function badgeUrl({ name, color, icon, logoColor = "#FFFFFF" }: Tech) {
  // in the path, shields reads "-" as a separator and "_" as a space: double them to keep them
  const text = encodeURIComponent(name).replace(/-/g, "--").replace(/_/g, "__");
  const params = new URLSearchParams({ style: "for-the-badge" });
  if (icon) {
    params.set("logo", icon);
    params.set("logoColor", logoColor.replace("#", ""));
  }
  return `https://img.shields.io/badge/${text}-${color.replace("#", "")}?${params}`;
}

/**
 * The tools I use, as shields.io "for-the-badge" badges. Shown at the end of
 * Work stuffs. To add or remove a tech, edit src/data/techStack.ts.
 */
export default function TechStack() {
  return (
    <ul className="stack">
      {TECH_STACK.map((tech) => (
        <li key={tech.name}>
          <img className="stack__badge" src={badgeUrl(tech)} alt={tech.name} loading="lazy" />
        </li>
      ))}
    </ul>
  );
}
