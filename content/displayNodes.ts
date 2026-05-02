import { certifications } from "@/content/certifications";
import { containers } from "@/content/containers";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { resumeAssets } from "@/content/resumeAssets";
import { skills } from "@/content/skills";
import type { DisplayNode } from "@/lib/content/schemas";
import { requireSpatialDisplayMeta } from "@/lib/display/helpers";
import type { DisplayMeta } from "@/lib/display/types";

function toMap<T extends { id: string }>(items: T[]) {
  return new Map(items.map((item) => [item.id, item]));
}

const containerById = toMap(containers);
const projectById = toMap(projects);
const certificationById = toMap(certifications);
const resumeAssetById = toMap(resumeAssets);
const skillById = toMap(skills);
const educationById = toMap(education);
const experienceById = toMap(experience);

function createContainerNode(containerId: string): DisplayNode {
  const container = containerById.get(containerId);

  if (!container) {
    throw new Error(`Display node container source is missing for ${containerId}.`);
  }

  return {
    id: `node-${container.slug}-folder`,
    label: container.name,
    entityType: "container",
    entityId: container.id,
    parentContainerId: "container-desktop",
    display: requireSpatialDisplayMeta(container.display as DisplayMeta, container.id),
  };
}

function createProjectNode(projectId: string): DisplayNode {
  const project = projectById.get(projectId);

  if (!project) {
    throw new Error(`Display node project source is missing for ${projectId}.`);
  }

  return {
    id: `node-project-${project.id}`,
    label: project.title,
    entityType: "project",
    entityId: project.id,
    parentContainerId: "container-projects",
    display: requireSpatialDisplayMeta(project.display as DisplayMeta, project.id),
  };
}

function createCertificationNode(certificationId: string): DisplayNode {
  const certification = certificationById.get(certificationId);

  if (!certification) {
    throw new Error(`Display node certification source is missing for ${certificationId}.`);
  }

  return {
    id: `node-certification-${certification.id}`,
    label: certification.title,
    entityType: "certification",
    entityId: certification.id,
    parentContainerId: "container-certifications",
    display: requireSpatialDisplayMeta(certification.display as DisplayMeta, certification.id),
  };
}

function createResumeAssetNode(resumeAssetId: string): DisplayNode {
  const resumeAsset = resumeAssetById.get(resumeAssetId);

  if (!resumeAsset) {
    throw new Error(`Display node resume asset source is missing for ${resumeAssetId}.`);
  }

  return {
    id: `node-resumeAsset-${resumeAsset.id}`,
    label: resumeAsset.title,
    entityType: "resumeAsset",
    entityId: resumeAsset.id,
    parentContainerId: "container-resume",
    display: requireSpatialDisplayMeta(resumeAsset.display as DisplayMeta, resumeAsset.id),
  };
}

function createSkillNode(skillId: string): DisplayNode {
  const skill = skillById.get(skillId);

  if (!skill) {
    throw new Error(`Display node skill source is missing for ${skillId}.`);
  }

  return {
    id: `node-skill-${skill.id}`,
    label: skill.name,
    entityType: "skill",
    entityId: skill.id,
    parentContainerId: "container-skills",
    display: requireSpatialDisplayMeta(skill.display as DisplayMeta, skill.id),
  };
}

function createProfileNode(): DisplayNode {
  return {
    id: `node-profile-${profile.id}`,
    label: profile.fullName,
    entityType: "profile",
    entityId: profile.id,
    parentContainerId: "container-about",
    display: requireSpatialDisplayMeta(profile.display as DisplayMeta, profile.id),
  };
}

function createEducationNode(educationId: string): DisplayNode {
  const record = educationById.get(educationId);

  if (!record) {
    throw new Error(`Display node education source is missing for ${educationId}.`);
  }

  return {
    id: `node-education-${record.id}`,
    label: record.institution,
    entityType: "education",
    entityId: record.id,
    parentContainerId: "container-about",
    display: requireSpatialDisplayMeta(record.display as DisplayMeta, record.id),
  };
}

function createExperienceNode(experienceId: string): DisplayNode {
  const record = experienceById.get(experienceId);

  if (!record) {
    throw new Error(`Display node experience source is missing for ${experienceId}.`);
  }

  return {
    id: `node-experience-${record.id}`,
    label: record.role,
    entityType: "experience",
    entityId: record.id,
    parentContainerId: "container-about",
    display: requireSpatialDisplayMeta(record.display as DisplayMeta, record.id),
  };
}

export const displayNodes: DisplayNode[] = [
  createContainerNode("container-projects"),
  createContainerNode("container-certifications"),
  createContainerNode("container-resume"),
  createContainerNode("container-skills"),
  createContainerNode("container-about"),
  createContainerNode("container-contact"),

  createProjectNode("project-real-time-excel-dashboard"),
  createProjectNode("project-power-bi-dashboard"),
  createProjectNode("project-cross-platform-content-plan"),
  createProjectNode("project-competitor-research-snapshot"),

  createCertificationNode("cert-google-analytics"),
  createCertificationNode("cert-tiktok-basics"),
  createCertificationNode("cert-tiktok-creative"),
  createCertificationNode("cert-canva-essentials"),
  createCertificationNode("cert-hubspot-digital-marketing"),
  createCertificationNode("cert-semrush-social-media"),

  createResumeAssetNode("resume-en"),
  createResumeAssetNode("resume-zh"),

  createSkillNode("skill-digital-marketing"),
  createSkillNode("skill-content-planning"),
  createSkillNode("skill-competitor-research"),
  createSkillNode("skill-market-research"),
  createSkillNode("skill-campaign-reporting"),
  createSkillNode("skill-ga4"),
  createSkillNode("skill-excel"),
  createSkillNode("skill-google-sheets"),
  createSkillNode("skill-power-bi"),
  createSkillNode("skill-dashboard-design"),
  createSkillNode("skill-canva"),
  createSkillNode("skill-tiktok"),
  createSkillNode("skill-english"),
  createSkillNode("skill-mandarin"),

  createProfileNode(),
  createEducationNode("education-temasek-polytechnic-marketing"),
  createExperienceNode("experience-gch-retail"),
  createExperienceNode("experience-singapore-armed-forces"),
];
