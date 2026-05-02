import type { Skill } from "@/lib/content";

type SkillGroupProps = {
  title: string;
  skills: Skill[];
};

export function SkillGroup({ title, skills }: SkillGroupProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold tracking-tight text-slate-950">{title}</h3>
        <span className="text-sm text-slate-500">{skills.length} items</span>
      </div>
      {skills.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill.id}
              className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700"
            >
              {skill.name}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">No skills added to this group yet.</p>
      )}
    </section>
  );
}
