import { z } from "zod";

import { displayMetaSchema, spatialDisplayMetaSchema } from "@/lib/display/types";

export const navItemSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const siteConfigSchema = z.object({
  siteName: z.string(),
  tagline: z.string(),
  description: z.string(),
  contactEmail: z.string(),
  linkedInUrl: z.string().url(),
  portfolioUrl: z.string().url(),
  seo: z.object({
    defaultTitle: z.string(),
    titleTemplate: z.string(),
    description: z.string(),
  }),
  navItems: z.array(navItemSchema),
});

export const socialLinkSchema = z.object({
  label: z.string(),
  url: z.string().url(),
});

export const profileSchema = z.object({
  id: z.string(),
  fullName: z.string(),
  headline: z.string(),
  summary: z.string(),
  longBio: z.string(),
  location: z.string(),
  availability: z.string(),
  languages: z.array(z.string()),
  socialLinks: z.array(socialLinkSchema),
  display: displayMetaSchema,
});

export const educationSchema = z.object({
  id: z.string(),
  institution: z.string(),
  qualification: z.string(),
  fieldOfStudy: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  location: z.string(),
  relevantCoursework: z.array(z.string()),
  summary: z.string(),
  description: z.string(),
  status: z.enum(["current", "completed", "planned"]),
  featured: z.boolean(),
  sortOrder: z.number(),
  tags: z.array(z.string()),
  display: displayMetaSchema,
});

export const experienceCategorySchema = z.enum([
  "work",
  "military",
  "volunteering",
  "leadership",
]);

export const experienceSchema = z.object({
  id: z.string(),
  company: z.string(),
  role: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  location: z.string(),
  category: experienceCategorySchema,
  status: z.enum(["completed", "current"]),
  summary: z.string(),
  description: z.string(),
  bulletPoints: z.array(z.string()),
  skills: z.array(z.string()),
  tags: z.array(z.string()),
  featured: z.boolean(),
  sortOrder: z.number(),
  display: displayMetaSchema,
});

export const projectStatusSchema = z.enum([
  "draft",
  "planned",
  "in-progress",
  "completed",
]);

export const projectMediaSchema = z.object({
  kind: z.enum(["image", "document", "embed"]),
  title: z.string(),
  url: z.string(),
});

export const projectLinkSchema = z.object({
  label: z.string(),
  url: z.string(),
  type: z.enum(["internal", "external", "download"]),
});

export const projectSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  summary: z.string(),
  description: z.string(),
  projectType: z.string(),
  category: z.string(),
  status: projectStatusSchema,
  featured: z.boolean(),
  majorProject: z.boolean(),
  problem: z.string(),
  role: z.string(),
  tools: z.array(z.string()),
  skillsDemonstrated: z.array(z.string()),
  processSteps: z.array(z.string()),
  outcomes: z.array(z.string()),
  reflections: z.array(z.string()),
  media: z.array(projectMediaSchema),
  links: z.array(projectLinkSchema),
  tags: z.array(z.string()),
  sortOrder: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  display: spatialDisplayMetaSchema,
});

export const certificationStatusSchema = z.enum([
  "completed",
  "in-progress",
  "planned",
]);

export const certificationSchema = z.object({
  id: z.string(),
  title: z.string(),
  issuer: z.string(),
  status: certificationStatusSchema,
  issueDate: z.string().nullable(),
  expiryDate: z.string().nullable(),
  credentialId: z.string().nullable(),
  verificationUrl: z.string().url().nullable(),
  skills: z.array(z.string()),
  summary: z.string(),
  description: z.string(),
  badgeImage: z.string().nullable(),
  tags: z.array(z.string()),
  featured: z.boolean(),
  sortOrder: z.number(),
  display: spatialDisplayMetaSchema,
});

export const skillCategorySchema = z.enum([
  "Marketing & Research",
  "Analytics & Reporting",
  "Content & Creative Tools",
  "Platforms",
  "Languages",
  "Technical / Data",
]);

export const skillSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: skillCategorySchema,
  proficiencyLabel: z.string(),
  summary: z.string(),
  description: z.string(),
  relatedProjects: z.array(z.string()),
  tags: z.array(z.string()),
  featured: z.boolean(),
  sortOrder: z.number(),
  display: displayMetaSchema,
});

export const resumeAssetSchema = z.object({
  id: z.string(),
  title: z.string(),
  language: z.string(),
  version: z.string(),
  fileUrl: z.string(),
  lastUpdated: z.string(),
  notes: z.string(),
  summary: z.string(),
  description: z.string(),
  featured: z.boolean(),
  sortOrder: z.number(),
  tags: z.array(z.string()),
  display: spatialDisplayMetaSchema,
});

export const awardActivitySchema = z.object({
  id: z.string(),
  title: z.string(),
  organization: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  type: z.enum(["award", "activity", "leadership"]),
  summary: z.string(),
  description: z.string(),
  bulletPoints: z.array(z.string()),
  tags: z.array(z.string()),
  featured: z.boolean(),
  sortOrder: z.number(),
  display: displayMetaSchema,
});

export const itemRefSchema = z.object({
  entityType: z.enum([
    "profile",
    "education",
    "experience",
    "project",
    "certification",
    "skill",
    "resumeAsset",
    "award",
    "container",
  ]),
  entityId: z.string(),
});

export const contentContainerSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  containerType: z.enum(["desktop", "folder", "section", "collection", "room"]),
  parentContainerId: z.string().nullable(),
  itemRefs: z.array(itemRefSchema),
  sortOrder: z.number(),
  display: spatialDisplayMetaSchema,
});

export const displayNodeSchema = z.object({
  id: z.string(),
  label: z.string(),
  entityType: itemRefSchema.shape.entityType,
  entityId: z.string(),
  parentContainerId: z.string(),
  display: spatialDisplayMetaSchema,
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
export type NavItem = z.infer<typeof navItemSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type SkillCategory = z.infer<typeof skillCategorySchema>;
export type ResumeAsset = z.infer<typeof resumeAssetSchema>;
export type AwardActivity = z.infer<typeof awardActivitySchema>;
export type ItemRef = z.infer<typeof itemRefSchema>;
export type ContentContainer = z.infer<typeof contentContainerSchema>;
export type DisplayNode = z.infer<typeof displayNodeSchema>;
