import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProjectBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/content/seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildMetadata("Project Not Found", "The requested project could not be found.");
  }

  return buildMetadata(project.title, project.summary);
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-slate-500">
          <span>{project.projectType}</span>
          <span>{project.status}</span>
          {project.majorProject ? <span>Major project</span> : null}
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">Project Summary</h2>
          <dl className="mt-5 space-y-4 text-sm text-slate-700">
            <div>
              <dt className="font-medium text-slate-950">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-950">Problem</dt>
              <dd>{project.problem}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-950">Tools</dt>
              <dd>{project.tools.join(" • ")}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-950">Skills demonstrated</dt>
              <dd>{project.skillsDemonstrated.join(" • ")}</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">Process</h2>
          <ol className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            {project.processSteps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-900">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">Outcomes</h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            {project.outcomes.map((outcome) => (
              <li key={outcome} className="rounded-2xl bg-slate-50 px-4 py-3">
                {outcome}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">Reflections</h2>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            {project.reflections.map((reflection) => (
              <li key={reflection} className="rounded-2xl bg-slate-50 px-4 py-3">
                {reflection}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/projects"
          className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white"
        >
          Back to projects
        </Link>
      </div>
    </article>
  );
}
