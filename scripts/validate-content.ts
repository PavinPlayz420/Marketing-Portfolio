import { validateAllContent } from "../lib/content";

const datasets = validateAllContent();

console.log("Content validation passed.");
console.log(
  JSON.stringify(
    {
      projects: datasets.projects.length,
      certifications: datasets.certifications.length,
      skills: datasets.skills.length,
      resumeAssets: datasets.resumeAssets.length,
      containers: datasets.containers.length,
      displayNodes: datasets.displayNodes.length,
    },
    null,
    2,
  ),
);
