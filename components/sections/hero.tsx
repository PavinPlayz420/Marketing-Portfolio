import Link from "next/link";

import type { Profile } from "@/lib/content";

type HeroProps = {
  profile: Profile;
  tagline: string;
};

export function Hero({ profile, tagline }: HeroProps) {
  return (
    <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-[1.4fr_0.8fr]">
      <div className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
          {tagline}
        </p>
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {profile.fullName}
          </h1>
          <p className="max-w-3xl text-lg text-slate-700">{profile.headline}</p>
          <p className="max-w-3xl text-base leading-7 text-slate-600">{profile.summary}</p>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <dl className="space-y-4 text-sm text-slate-700">
          <div>
            <dt className="font-medium text-slate-950">Location</dt>
            <dd>{profile.location}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-950">Availability</dt>
            <dd>{profile.availability}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-950">Languages</dt>
            <dd>{profile.languages.join(" • ")}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
          >
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
