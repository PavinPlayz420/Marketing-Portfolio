import Link from "next/link";

import { CertificationCard } from "@/components/cards/certification-card";
import { ProjectCard } from "@/components/cards/project-card";
import { ContactBlock } from "@/components/sections/contact-block";
import { Hero } from "@/components/sections/hero";
import { ResumeLinks } from "@/components/sections/resume-links";
import { SkillGroup } from "@/components/sections/skill-group";
import {
  getFeaturedCertifications,
  getFeaturedProjects,
  getProfile,
  getResumeAssets,
  getSiteConfig,
  getSkillsByCategory,
} from "@/lib/content";

export default function HomePage() {
  const profile = getProfile();
  const featuredProjects = getFeaturedProjects();
  const featuredCertifications = getFeaturedCertifications();
  const skillGroups = getSkillsByCategory();
  const resumeAssets = getResumeAssets();
  const siteConfig = getSiteConfig();

  return (
    <div className="space-y-10">
      <Hero profile={profile} tagline={siteConfig.tagline} />

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">About</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{profile.longBio}</p>
          <div className="mt-5">
            <Link
              href="/about"
              className="text-sm font-medium text-slate-950 underline decoration-slate-300 underline-offset-4"
            >
              Read full profile
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">
            Portfolio Positioning
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{siteConfig.description}</p>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            Featured Projects
          </h2>
          <Link
            href="/projects"
            className="text-sm font-medium text-slate-950 underline decoration-slate-300 underline-offset-4"
          >
            See all projects
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            Featured Certifications
          </h2>
          <Link
            href="/certifications"
            className="text-sm font-medium text-slate-950 underline decoration-slate-300 underline-offset-4"
          >
            View all certifications
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredCertifications.map((item) => (
            <CertificationCard key={item.id} certification={item} />
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Skills Preview</h2>
          <Link
            href="/about"
            className="text-sm font-medium text-slate-950 underline decoration-slate-300 underline-offset-4"
          >
            Open skills and background
          </Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {Object.entries(skillGroups)
            .slice(0, 4)
            .map(([category, skills]) => (
              <SkillGroup key={category} title={category} skills={skills.slice(0, 6)} />
            ))}
        </div>
      </section>

      <ResumeLinks items={resumeAssets} />
      <ContactBlock email={siteConfig.contactEmail} linkedInUrl={siteConfig.linkedInUrl} />
    </div>
  );
}
