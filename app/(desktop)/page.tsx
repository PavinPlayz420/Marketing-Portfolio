import {
  getProfile,
  getProjects,
  getCertifications,
  getSkillsByCategory,
  getResumeAssets,
  getEducation,
  getExperience,
  getSiteConfig,
  getResolvedDisplayGraph,
} from "@/lib/content";
import { DesktopShell } from "@/components/desktop/desktop-shell";

export default function DesktopPage() {
  const profile          = getProfile();
  const projects         = getProjects();
  const certifications   = getCertifications();
  const skillsByCategory = getSkillsByCategory();
  const resumeAssets     = getResumeAssets();
  const education        = getEducation();
  const experience       = getExperience();
  const siteConfig       = getSiteConfig();
  const displayGraph     = getResolvedDisplayGraph();

  return (
    <DesktopShell
      profile={profile}
      projects={projects}
      certifications={certifications}
      skillsByCategory={skillsByCategory}
      resumeAssets={resumeAssets}
      education={education}
      experience={experience}
      siteConfig={siteConfig}
      displayGraph={displayGraph}
    />
  );
}
