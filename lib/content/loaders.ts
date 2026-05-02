import { awards } from "@/content/awards";
import { certifications } from "@/content/certifications";
import { containers } from "@/content/containers";
import { displayNodes } from "@/content/displayNodes";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { resumeAssets } from "@/content/resumeAssets";
import { siteConfig } from "@/content/siteConfig";
import { skills } from "@/content/skills";
import {
  awardActivitySchema,
  certificationSchema,
  contentContainerSchema,
  displayNodeSchema,
  educationSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  resumeAssetSchema,
  siteConfigSchema,
  skillSchema,
} from "@/lib/content/schemas";
import { assertDisplayMetadataIntegrity } from "@/lib/display/helpers";

function parseDataset<T>(name: string, schema: { parse: (input: unknown) => T }, input: unknown): T {
  try {
    return schema.parse(input);
  } catch (error) {
    if (error instanceof Error) {
      error.message = `Content validation failed for ${name}: ${error.message}`;
    }
    throw error;
  }
}

const parsedSiteConfig = parseDataset("siteConfig", siteConfigSchema, siteConfig);
const parsedProfile = parseDataset("profile", profileSchema, profile);
const parsedEducation = parseDataset("education", educationSchema.array(), education);
const parsedExperience = parseDataset("experience", experienceSchema.array(), experience);
const parsedProjects = parseDataset("projects", projectSchema.array(), projects);
const parsedCertifications = parseDataset(
  "certifications",
  certificationSchema.array(),
  certifications,
);
const parsedSkills = parseDataset("skills", skillSchema.array(), skills);
const parsedResumeAssets = parseDataset(
  "resumeAssets",
  resumeAssetSchema.array(),
  resumeAssets,
);
const parsedAwards = parseDataset("awards", awardActivitySchema.array(), awards);
const parsedContainers = parseDataset(
  "containers",
  contentContainerSchema.array(),
  containers,
);
const parsedDisplayNodes = parseDataset(
  "displayNodes",
  displayNodeSchema.array(),
  displayNodes,
);

assertDisplayMetadataIntegrity({
  containers: parsedContainers,
  displayNodes: parsedDisplayNodes,
  projects: parsedProjects,
  certifications: parsedCertifications,
  resumeAssets: parsedResumeAssets,
  skills: parsedSkills,
  profile: parsedProfile,
  education: parsedEducation,
  experience: parsedExperience,
});

export function validateAllContent() {
  return {
    siteConfig: parsedSiteConfig,
    profile: parsedProfile,
    education: parsedEducation,
    experience: parsedExperience,
    projects: parsedProjects,
    certifications: parsedCertifications,
    skills: parsedSkills,
    resumeAssets: parsedResumeAssets,
    awards: parsedAwards,
    containers: parsedContainers,
    displayNodes: parsedDisplayNodes,
  };
}
