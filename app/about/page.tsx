import type { Metadata } from "next";

import { SkillGroup } from "@/components/sections/skill-group";
import { getEducation, getExperience, getProfile, getSkillsByCategory } from "@/lib/content";
import { buildMetadata } from "@/lib/content/seo";

export const metadata: Metadata = buildMetadata(
  "About",
  "Profile, education, experience, skills, languages, and National Service background.",
);

export default function AboutPage() {
  const profile = getProfile();
  const education = getEducation();
  const experience = getExperience();
  const skillsByCategory = getSkillsByCategory();

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">About</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{profile.longBio}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Location</p>
            <p className="mt-2 text-sm text-slate-900">{profile.location}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Languages</p>
            <p className="mt-2 text-sm text-slate-900">{profile.languages.join(" • ")}</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Education</h2>
        {education.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-950">
              {item.qualification} in {item.fieldOfStudy}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {item.institution} • {item.location} • {item.startDate} to {item.endDate}
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.relevantCoursework.map((course) => (
                <span key={course} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
                  {course}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Experience</h2>
        {experience.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-950">
              {item.role} • {item.company}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {item.location} • {item.startDate} to {item.endDate}
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600">{item.summary}</p>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-600">
              {item.bulletPoints.map((bullet) => (
                <li key={bullet} className="rounded-2xl bg-slate-50 px-4 py-3">
                  {bullet}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Skills</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {Object.entries(skillsByCategory).map(([category, skills]) => (
            <SkillGroup key={category} title={category} skills={skills} />
          ))}
        </div>
      </section>
    </div>
  );
}
