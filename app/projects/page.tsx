import type { Metadata } from "next";

import { ProjectCard } from "@/components/cards/project-card";
import { buildMetadata } from "@/lib/content/seo";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = buildMetadata(
  "Projects",
  "Structured marketing, analytics, dashboard, and research portfolio projects.",
);

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Projects</h1>
        <p className="max-w-3xl text-sm leading-7 text-slate-600">
          All project records come from structured content files so the frontend can change later
          without changing the underlying portfolio data.
        </p>
      </div>
      {projects.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600">
          No projects added yet.
        </div>
      )}
    </div>
  );
}
