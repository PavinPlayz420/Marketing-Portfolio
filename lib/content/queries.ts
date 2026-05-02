import type {
  Certification,
  ContentContainer,
  DisplayNode,
  Education,
  Experience,
  Profile,
  Project,
  ResumeAsset,
  SiteConfig,
  Skill,
  SkillCategory,
} from "@/lib/content/schemas";
import {
  buildDisplayMetadataAudit,
  buildResolvedDisplayGraph,
  sortBySortOrder,
  type ResolvedDisplayGraph,
} from "@/lib/display/helpers";

import { validateAllContent } from "./loaders";

export type SearchResult = {
  id: string;
  title: string;
  summary: string;
  entityType: "project" | "certification" | "skill";
  slug?: string;
  route?: string;
  tags: string[];
};

export function getSiteConfig(): SiteConfig {
  return validateAllContent().siteConfig;
}

export function getProfile(): Profile {
  return validateAllContent().profile;
}

export function getEducation(): Education[] {
  return sortBySortOrder(validateAllContent().education);
}

export function getExperience(): Experience[] {
  return sortBySortOrder(validateAllContent().experience);
}

export function getProjects(): Project[] {
  return sortBySortOrder(validateAllContent().projects);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getCertifications(): Certification[] {
  return sortBySortOrder(validateAllContent().certifications);
}

export function getFeaturedCertifications(): Certification[] {
  return getCertifications().filter((item) => item.featured);
}

export function getSkills(): Skill[] {
  return sortBySortOrder(validateAllContent().skills);
}

export function getSkillsByCategory(): Record<SkillCategory, Skill[]> {
  return getSkills().reduce<Record<SkillCategory, Skill[]>>(
    (groups, skill) => {
      groups[skill.category].push(skill);
      return groups;
    },
    {
      "Marketing & Research": [],
      "Analytics & Reporting": [],
      "Content & Creative Tools": [],
      Platforms: [],
      Languages: [],
      "Technical / Data": [],
    },
  );
}

export function getResumeAssets(): ResumeAsset[] {
  return sortBySortOrder(validateAllContent().resumeAssets);
}

export function getContainers(): ContentContainer[] {
  return sortBySortOrder(validateAllContent().containers);
}

export function getDisplayNodes(): DisplayNode[] {
  return validateAllContent().displayNodes;
}

export function getDisplayMetadataAudit() {
  const datasets = validateAllContent();

  return buildDisplayMetadataAudit({
    containers: datasets.containers,
    displayNodes: datasets.displayNodes,
    projects: datasets.projects,
    certifications: datasets.certifications,
    resumeAssets: datasets.resumeAssets,
    skills: datasets.skills,
    profile: datasets.profile,
    education: datasets.education,
    experience: datasets.experience,
  });
}

export function getResolvedDisplayGraph(): ResolvedDisplayGraph {
  const datasets = validateAllContent();

  return buildResolvedDisplayGraph({
    containers: datasets.containers,
    displayNodes: datasets.displayNodes,
    projects: datasets.projects,
    certifications: datasets.certifications,
    resumeAssets: datasets.resumeAssets,
    skills: datasets.skills,
    profile: datasets.profile,
    education: datasets.education,
    experience: datasets.experience,
  });
}

export function searchContent(query: string): SearchResult[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  const projects = getProjects()
    .filter((project) =>
      [
        project.title,
        project.summary,
        project.description,
        ...project.tags,
        ...project.skillsDemonstrated,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    )
    .map<SearchResult>((project) => ({
      id: project.id,
      title: project.title,
      summary: project.summary,
      entityType: "project",
      slug: project.slug,
      route: project.display.route,
      tags: project.tags,
    }));

  const certifications = getCertifications()
    .filter((item) =>
      [
        item.title,
        item.summary,
        item.description,
        item.issuer,
        ...item.tags,
        ...item.skills,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    )
    .map<SearchResult>((item) => ({
      id: item.id,
      title: item.title,
      summary: item.summary,
      entityType: "certification",
      route: item.display.route,
      tags: item.tags,
    }));

  const skills = getSkills()
    .filter((skill) =>
      [skill.name, skill.summary, skill.description, ...skill.tags]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    )
    .map<SearchResult>((skill) => ({
      id: skill.id,
      title: skill.name,
      summary: skill.summary,
      entityType: "skill",
      route: skill.display.route,
      tags: skill.tags,
    }));

  return [...projects, ...certifications, ...skills];
}
