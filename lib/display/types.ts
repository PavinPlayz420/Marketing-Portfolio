import { z } from "zod";

export const openModeSchema = z.enum([
  "page",
  "modal",
  "window",
  "external",
  "download",
  "folder",
]);

export const defaultWindowStateSchema = z.enum([
  "normal",
  "maximized",
  "minimized",
]);

type DisplayTargetValidationShape = {
  icon?: string;
  thumbnail?: string;
  accentColor?: string;
  folder?: string;
  openMode?: z.infer<typeof openModeSchema>;
  route?: string;
  externalUrl?: string;
  desktop?: unknown;
  scene3d?: unknown;
};

export const desktopMetaSchema = z
  .object({
    x: z.number(),
    y: z.number(),
    width: z.number().optional(),
    height: z.number().optional(),
    defaultWindowState: defaultWindowStateSchema.optional(),
  })
  .optional();

export const scene3dMetaSchema = z
  .object({
    x: z.number(),
    y: z.number(),
    z: z.number(),
    rotation: z.tuple([z.number(), z.number(), z.number()]).optional(),
    scale: z.number().optional(),
  })
  .optional();

function withDisplayTargetValidation<T extends z.ZodType<DisplayTargetValidationShape>>(schema: T) {
  return schema.superRefine((display, ctx) => {
    const hasRoute = typeof display.route === "string" && display.route.length > 0;
    const hasExternalUrl =
      typeof display.externalUrl === "string" && display.externalUrl.length > 0;
    const routeDrivenOpenModes = new Set(["page", "modal", "window", "folder"]);

    if (display.openMode === "external" && !hasExternalUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "externalUrl is required when openMode is external.",
        path: ["externalUrl"],
      });
    }

    if (display.openMode && routeDrivenOpenModes.has(display.openMode) && !hasRoute) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "route is required for page, modal, window, and folder display modes.",
        path: ["route"],
      });
    }

    if (display.openMode === "download" && !hasRoute && !hasExternalUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "download items need either a route or an externalUrl.",
        path: ["route"],
      });
    }
  });
}

export const displayMetaSchema = withDisplayTargetValidation(
  z.object({
    icon: z.string().min(1).optional(),
    thumbnail: z.string().optional(),
    accentColor: z.string().optional(),
    folder: z.string().min(1).optional(),
    openMode: openModeSchema.optional(),
    route: z.string().min(1).optional(),
    externalUrl: z.string().url().optional(),
    desktop: desktopMetaSchema,
    scene3d: scene3dMetaSchema,
  }),
);

export const spatialDisplayMetaSchema = withDisplayTargetValidation(
  z.object({
    icon: z.string().min(1),
    thumbnail: z.string().optional(),
    accentColor: z.string().optional(),
    folder: z.string().min(1),
    openMode: openModeSchema,
    route: z.string().min(1).optional(),
    externalUrl: z.string().url().optional(),
    desktop: desktopMetaSchema.unwrap(),
    scene3d: scene3dMetaSchema.unwrap(),
  }),
);

export type OpenMode = z.infer<typeof openModeSchema>;
export type DefaultWindowState = z.infer<typeof defaultWindowStateSchema>;
export type DesktopMeta = z.infer<typeof desktopMetaSchema>;
export type Scene3DMeta = z.infer<typeof scene3dMetaSchema>;
export type DisplayMeta = z.infer<typeof displayMetaSchema>;
export type SpatialDisplayMeta = z.infer<typeof spatialDisplayMetaSchema>;
