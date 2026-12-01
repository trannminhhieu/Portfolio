/**
 * My tech stack, shown as shields.io badges (https://shields.io/badges) at the
 * end of Work stuffs.
 *
 * Add a tech: add a line. Remove one: delete its line. The page shows them in this order.
 *
 *   name       text on the badge (shown in capitals)
 *   color      badge colour, e.g. "#3670A0". The text turns black or white to suit it.
 *   icon       logo, by its slug on https://simpleicons.org (open a logo there,
 *              the slug is the last part of the link, e.g. "python", "nodedotjs").
 *              Leave it out for a text-only badge. A misspelled slug also gives
 *              a text-only badge.
 *   logoColor  logo colour. Leave it out for white.
 */
export type Tech = {
  name: string;
  color: string;
  icon?: string;
  logoColor?: string;
};

export const TECH_STACK: Tech[] = [
  { name: "C", icon: "c", color: "#00599C" },
  { name: "C++", icon: "cplusplus", color: "#00599C" },
  { name: "Java", icon: "openjdk", color: "#ED8B00" },
  { name: "Python", icon: "python", color: "#3670A0", logoColor: "#FFDD54" },
  { name: "Markdown", icon: "markdown", color: "#000000" },
  { name: "HTML5", icon: "html5", color: "#E34F26" },
  { name: "JavaScript", icon: "javascript", color: "#323330", logoColor: "#F7DF1E" },
  { name: ".NET", icon: "dotnet", color: "#5C2D91" },
  { name: "Angular.js", color: "#E23237" },
  { name: "Node.js", icon: "nodedotjs", color: "#6DA55F" },
  { name: "OpenCV", icon: "opencv", color: "#44CC11" },
  { name: "Socket.io", icon: "socketdotio", color: "#010101" },
  { name: "ThreeJS", icon: "threedotjs", color: "#000000" },
  { name: "Angular", icon: "angular", color: "#DD0031" },
  { name: "Bootstrap", icon: "bootstrap", color: "#8511FA" },
  { name: "Nginx", icon: "nginx", color: "#009639" },
  { name: "MySQL", icon: "mysql", color: "#4479A1" },
  { name: "Microsoft SQL Server", color: "#CC2927" },
  { name: "Postgres", icon: "postgresql", color: "#316192" },
  { name: "TensorFlow", icon: "tensorflow", color: "#FF6F00" },
  { name: "NumPy", icon: "numpy", color: "#013243" },
  { name: "Pandas", icon: "pandas", color: "#150458" },
  { name: "Plotly", icon: "plotly", color: "#3F4F75" },
  { name: "Matplotlib", color: "#FFFFFF" },
  { name: "Keras", icon: "keras", color: "#D00000" },
  { name: "Git", icon: "git", color: "#F05033" },
  { name: "GitHub", icon: "github", color: "#121011" },
  { name: "GitLab", icon: "gitlab", color: "#181717" },
  { name: "Mosquitto", icon: "eclipsemosquitto", color: "#3C5280" },
  { name: "CMake", icon: "cmake", color: "#008FBA" },
  { name: "Docker", icon: "docker", color: "#0DB7ED" },
  { name: "Postman", icon: "postman", color: "#FF6C37" },
  { name: "React", icon: "react", color: "#20232A", logoColor: "#61DAFB" },
  { name: "TypeScript", icon: "typescript", color: "#007ACC" },
  { name: "Haskell", icon: "haskell", color: "#5D4F85"},
];
