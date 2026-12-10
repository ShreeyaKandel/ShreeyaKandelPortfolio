import { site, about, facts, jobs, articleship, skills, softSkills, education, faq } from "../data/profile";
import { plain, abs } from "./text";

/** Full plain-markdown profile for LLMs and AI search. */
export function fullProfile(): string {
  const d = (s: string) => plain(s);
  return `# ${site.name}

> ${site.description}

Canonical page: ${site.url}
Last updated: ${site.modified}

## Key facts

${facts.map(([k, v]) => `- ${k}: ${d(v)}`).join("\n")}
- Profession: Chartered Accountant (CA), The Institute of Chartered Accountants of India (ICAI)
- Email: ${site.email}
- LinkedIn: ${site.linkedin}
- CV (PDF): ${abs(site.cv)}

## About

${about.map(d).join("\n\n")}

## Work experience

${jobs
  .map((j) => `### ${j.role}, ${d(j.org)}\n${j.dates} · ${j.place}\n\n${j.points.map((p) => `- ${d(p)}`).join("\n")}`)
  .join("\n\n")}

## Articleship assignments

${articleship.map(([t, who, what]) => `- **${t}** (${d(who)}): ${what}`).join("\n")}

## Skills

${skills.map(([k, v]) => `- **${k}:** ${v}`).join("\n")}

## Strengths

${softSkills.map(([k, v]) => `- **${k}:** ${v}`).join("\n")}

## Qualification and education

${education.map((e) => `- **${e.title}**, ${d(e.org)}. ${e.meta}`).join("\n")}

## Frequently asked questions

${faq.map(([q, a]) => `**${q}**\n${d(a)}`).join("\n\n")}
`;
}
