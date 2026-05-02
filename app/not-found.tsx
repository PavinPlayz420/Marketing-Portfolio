import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
      <p className="text-sm font-medium uppercase tracking-[0.16em] text-slate-500">Not Found</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
        The requested item could not be found.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
        This usually means the route is valid but the content record for that item is missing or
        unpublished.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/projects"
          className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white"
        >
          Back to projects
        </Link>
        <Link
          href="/"
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-900"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
