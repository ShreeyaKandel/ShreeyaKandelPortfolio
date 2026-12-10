import { site, jobs, skills } from "../data/profile";
import { abs, plain } from "../lib/text";

export const GET = () => {
  const exp = jobs.map((j) => `- ${j.role}, ${plain(j.org)}, ${j.dates}, ${j.place}: ${plain(j.points[0])}`).join("\n");
  const body = `# ${site.name}

> ${site.description}

## Summary

- Name: ${site.name}
- Profession: Chartered Accountant (CA), The Institute of Chartered Accountants of India (ICAI); Final Group II Nov 2022, Group I May 2024
- Location: Oslo, Norway (recently relocated from Kathmandu, Nepal)
- Most recent role: Finance, MetLife Nepal (Aug 2025 to Nov 2026)
- Seeking: finance, financial reporting, financial controller / finance analyst, audit and tax roles in Norway
${skills.map(([k, v]) => `- ${k}: ${v}`).join("\n")}
- Contact: ${site.email}
- LinkedIn: ${site.linkedin}

## Experience

${exp}

## Pages

- [Profile, experience, skills and contact](${site.url}): the full profile of ${site.name}
- [Full profile in Markdown](${abs("llms-full.txt")}): complete experience, skills, education and FAQ in plain text
- [CV (PDF)](${abs(site.cv)}): downloadable CV
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
