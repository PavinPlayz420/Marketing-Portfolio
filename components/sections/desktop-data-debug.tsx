import type { DisplayMetadataAudit, ResolvedDisplayGraph } from "@/lib/content";

type DesktopDataDebugProps = {
  graph: ResolvedDisplayGraph;
  audit: DisplayMetadataAudit;
};

function formatNodeDesktop(node: ResolvedDisplayGraph["nodes"][number]): string {
  return `x:${node.desktop.x ?? "-"} y:${node.desktop.y ?? "-"} w:${node.desktop.width ?? "-"} h:${node.desktop.height ?? "-"} state:${node.desktop.defaultWindowState ?? "-"}`;
}

function formatNodeScene(node: ResolvedDisplayGraph["nodes"][number]): string {
  return `x:${node.scene3d.x ?? "-"} y:${node.scene3d.y ?? "-"} z:${node.scene3d.z ?? "-"} rot:${node.scene3d.rotation?.join(",") ?? "-"} scale:${node.scene3d.scale ?? "-"}`;
}

export function DesktopDataDebug({ graph, audit }: DesktopDataDebugProps) {
  const desktopRoot = graph.containers.find((container) => container.id === "container-desktop");
  const topLevelContainers = graph.containers.filter(
    (container) => container.parentContainerId === "container-desktop",
  );

  return (
    <div className="grid gap-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">Validation Summary</h2>
          <p className="text-sm text-slate-600">
            Plain audit output for the future fake desktop, folder, window, modal, and 3D scene layer.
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
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 p-4">
            <p className="text-sm font-medium text-slate-950">Audit Issues</p>
            <ul className="mt-2 grid gap-2 text-sm text-slate-700">
              {audit.issues.length > 0 ? (
                audit.issues.map((issue) => <li key={issue}>{issue}</li>)
              ) : (
                <li>No audit issues detected.</li>
              )}
            </ul>
          </article>
          <article className="rounded-2xl border border-slate-200 p-4">
            <p className="text-sm font-medium text-slate-950">Resolved Graph Warnings</p>
            <ul className="mt-2 grid gap-2 text-sm text-slate-700">
              {graph.warnings.length > 0 ? (
                graph.warnings.map((warning) => <li key={warning}>{warning}</li>)
              ) : (
                <li>No resolved graph warnings detected.</li>
              )}
            </ul>
          </article>
        </div>
      </section>

      {desktopRoot ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">Desktop Root</h2>
            <p className="text-sm text-slate-600">{desktopRoot.description}</p>
          </div>
          <dl className="mt-6 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
            <div>
              <dt className="font-medium text-slate-950">Route</dt>
              <dd>{desktopRoot.display.route}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-950">Open mode</dt>
              <dd>{desktopRoot.display.openMode}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-950">Desktop</dt>
              <dd>
                x:{desktopRoot.display.desktop.x} y:{desktopRoot.display.desktop.y} w:
                {desktopRoot.display.desktop.width ?? "-"} h:{desktopRoot.display.desktop.height ?? "-"}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-slate-950">Scene3D</dt>
              <dd>
                x:{desktopRoot.display.scene3d.x} y:{desktopRoot.display.scene3d.y} z:
                {desktopRoot.display.scene3d.z}
              </dd>
            </div>
          </dl>
        </section>
      ) : null}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">Top-Level Folders</h2>
          <p className="text-sm text-slate-600">
            Each folder shows the resolved children the future design pass can render directly.
          </p>
        </div>
        <div className="mt-6 grid gap-5">
          {topLevelContainers.map((container) => (
            <article key={container.id} className="rounded-2xl border border-slate-200 p-5">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <h3 className="text-lg font-semibold text-slate-950">{container.name}</h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
                  {container.containerType}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{container.description}</p>
              <dl className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <dt className="font-medium text-slate-950">Route</dt>
                  <dd>{container.display.route ?? "n/a"}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Open mode</dt>
                  <dd>{container.display.openMode}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Icon</dt>
                  <dd>{container.display.icon}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Desktop</dt>
                  <dd>
                    x:{container.display.desktop.x} y:{container.display.desktop.y} w:
                    {container.display.desktop.width ?? "-"} h:{container.display.desktop.height ?? "-"}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Scene3D</dt>
                  <dd>
                    x:{container.display.scene3d.x} y:{container.display.scene3d.y} z:
                    {container.display.scene3d.z}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-950">Warnings</dt>
                  <dd>{container.warnings.length > 0 ? container.warnings.length : "none"}</dd>
                </div>
              </dl>
              <div className="mt-6">
                <p className="text-sm font-medium text-slate-950">Folder contents</p>
                <div className="mt-3 overflow-x-auto">
                  <table className="min-w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="px-3 py-2 font-medium">Title</th>
                        <th className="px-3 py-2 font-medium">Entity</th>
                        <th className="px-3 py-2 font-medium">Route</th>
                        <th className="px-3 py-2 font-medium">Open mode</th>
                        <th className="px-3 py-2 font-medium">Desktop</th>
                        <th className="px-3 py-2 font-medium">Scene3D</th>
                        <th className="px-3 py-2 font-medium">Warnings</th>
                      </tr>
                    </thead>
                    <tbody>
                      {container.children.length > 0 ? (
                        container.children.map((node) => (
                          <tr key={node.id} className="border-b border-slate-100 align-top text-slate-700">
                            <td className="px-3 py-3 font-medium text-slate-950">{node.title}</td>
                            <td className="px-3 py-3">
                              {node.entityType}:{node.entityId}
                            </td>
                            <td className="px-3 py-3">{node.route ?? node.externalUrl ?? "n/a"}</td>
                            <td className="px-3 py-3">{node.openMode ?? "n/a"}</td>
                            <td className="px-3 py-3">{formatNodeDesktop(node)}</td>
                            <td className="px-3 py-3">{formatNodeScene(node)}</td>
                            <td className="px-3 py-3">
                              {node.warnings.length > 0 ? node.warnings.join(" | ") : "none"}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr className="align-top text-slate-700">
                          <td className="px-3 py-3" colSpan={7}>
                            No resolved children.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
