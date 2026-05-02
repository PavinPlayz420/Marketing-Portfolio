import type { ContentContainer, DisplayMetadataAudit, DisplayNode } from "@/lib/content";
import { formatDesktopMeta, formatOpenTarget, formatScene3DMeta } from "@/lib/display/helpers";

type DesktopDataDebugProps = {
  containers: ContentContainer[];
  displayNodes: DisplayNode[];
  audit: DisplayMetadataAudit;
};

export function DesktopDataDebug({ containers, displayNodes, audit }: DesktopDataDebugProps) {
  return (
    <div className="grid gap-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">Validation Summary</h2>
          <p className="text-sm text-slate-600">
            Plain audit output for the future fake desktop, window, modal, and 3D scene layer.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {audit.coverage.map((item) => (
            <article key={item.id} className="rounded-2xl border border-slate-200 p-4">
              <p className="text-sm font-medium text-slate-950">{item.label}</p>
              <p className="mt-2 text-sm text-slate-600">
                mapped {item.mapped} / {item.expected}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-slate-200 p-4">
          <p className="text-sm font-medium text-slate-950">Issues</p>
          <ul className="mt-2 grid gap-2 text-sm text-slate-700">
            {audit.issues.length > 0 ? (
              audit.issues.map((issue) => <li key={issue}>{issue}</li>)
            ) : (
              <li>No issues detected.</li>
            )}
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">Containers</h2>
          <p className="text-sm text-slate-600">
            Plain data preview for future desktop-window and 3D scene work.
          </p>
        </div>
        <div className="mt-6 grid gap-4">
          {containers.map((container) => (
            <article key={container.id} className="rounded-2xl border border-slate-200 p-5">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <h3 className="text-lg font-semibold text-slate-950">{container.name}</h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
                  {container.containerType}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{container.description}</p>
              <dl className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                <div>
                  <dt className="font-medium text-slate-950">Parent</dt>
                  <dd>{container.parentContainerId ?? "root"}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Open mode</dt>
                  <dd>{container.display.openMode ?? "n/a"}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Target</dt>
                  <dd>{formatOpenTarget(container.display)}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Icon</dt>
                  <dd>{container.display.icon ?? "n/a"}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Folder</dt>
                  <dd>{container.display.folder ?? "n/a"}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Desktop</dt>
                  <dd>{formatDesktopMeta(container.display)}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Scene3D</dt>
                  <dd>{formatScene3DMeta(container.display)}</dd>
                </div>
              </dl>
              <div className="mt-4">
                <p className="text-sm font-medium text-slate-950">Item membership</p>
                <ul className="mt-2 flex flex-wrap gap-2 text-xs text-slate-700">
                  {container.itemRefs.length > 0 ? (
                    container.itemRefs.map((itemRef) => (
                      <li
                        key={`${itemRef.entityType}-${itemRef.entityId}`}
                        className="rounded-full bg-slate-100 px-2.5 py-1"
                      >
                        {itemRef.entityType}:{itemRef.entityId}
                      </li>
                    ))
                  ) : (
                    <li className="rounded-full bg-slate-100 px-2.5 py-1">No linked items</li>
                  )}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">Display Nodes</h2>
          <p className="text-sm text-slate-600">
            Individual node mappings for future folder icons, windows, or scene objects.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="px-3 py-2 font-medium">Label</th>
                <th className="px-3 py-2 font-medium">Entity</th>
                <th className="px-3 py-2 font-medium">Container</th>
                <th className="px-3 py-2 font-medium">Open mode</th>
                <th className="px-3 py-2 font-medium">Target</th>
                <th className="px-3 py-2 font-medium">Icon</th>
                <th className="px-3 py-2 font-medium">Folder</th>
                <th className="px-3 py-2 font-medium">Desktop</th>
                <th className="px-3 py-2 font-medium">Scene3D</th>
              </tr>
            </thead>
            <tbody>
              {displayNodes.map((node) => (
                <tr key={node.id} className="border-b border-slate-100 align-top text-slate-700">
                  <td className="px-3 py-3 font-medium text-slate-950">{node.label}</td>
                  <td className="px-3 py-3">
                    {node.entityType}:{node.entityId}
                  </td>
                  <td className="px-3 py-3">{node.parentContainerId}</td>
                  <td className="px-3 py-3">{node.display.openMode ?? "n/a"}</td>
                  <td className="px-3 py-3">{formatOpenTarget(node.display)}</td>
                  <td className="px-3 py-3">{node.display.icon ?? "n/a"}</td>
                  <td className="px-3 py-3">{node.display.folder ?? "n/a"}</td>
                  <td className="px-3 py-3">{formatDesktopMeta(node.display)}</td>
                  <td className="px-3 py-3">{formatScene3DMeta(node.display)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
