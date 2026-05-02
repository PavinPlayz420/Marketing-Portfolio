import Link from "next/link";

type ContactBlockProps = {
  email: string;
  linkedInUrl: string;
};

export function ContactBlock({ email, linkedInUrl }: ContactBlockProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold tracking-tight text-slate-950">Contact</h2>
        <p className="text-sm leading-6 text-slate-600">
          V1 keeps contact intentionally simple. There is no backend contact form yet.
        </p>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Link
          href={`mailto:${email}`}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700 transition hover:bg-slate-100"
        >
          <span className="block text-xs uppercase tracking-[0.16em] text-slate-500">Email</span>
          <span className="mt-2 block font-medium text-slate-950">{email}</span>
        </Link>
        <Link
          href={linkedInUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700 transition hover:bg-slate-100"
        >
          <span className="block text-xs uppercase tracking-[0.16em] text-slate-500">
            LinkedIn
          </span>
          <span className="mt-2 block font-medium text-slate-950">Open LinkedIn profile</span>
        </Link>
      </div>
      <div className="mt-6 rounded-2xl border border-dashed border-slate-300 p-5 text-sm text-slate-600">
        <p className="font-medium text-slate-900">Contact form placeholder</p>
        <p className="mt-2">
          TODO: Replace this with a real form backend later if needed. For V1, mailto and static
          contact details are enough.
        </p>
      </div>
    </section>
  );
}
