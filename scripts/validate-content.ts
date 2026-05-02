import { getDisplayMetadataAudit, getResolvedDisplayGraph, validateAllContent } from "../lib/content";

const datasets = validateAllContent();
const audit = getDisplayMetadataAudit();
const graph = getResolvedDisplayGraph();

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
      resolvedGraphNodes: graph.nodes.length,
      displayCoverage: audit.coverage,
      graphWarnings: graph.warnings.length,
    },
    null,
    2,
  ),
);
