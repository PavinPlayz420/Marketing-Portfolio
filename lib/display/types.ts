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

export const desktopMetaSchema = z
  .object({
    x: z.number().optional(),
    y: z.number().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
    defaultWindowState: defaultWindowStateSchema.optional(),
  })
  .optional();

export const scene3dMetaSchema = z
  .object({
    x: z.number().optional(),
    y: z.number().optional(),
    z: z.number().optional(),
    rotation: z.tuple([z.number(), z.number(), z.number()]).optional(),
    scale: z.number().optional(),
  })
  .optional();

export const displayMetaSchema = z.object({
  icon: z.string().optional(),
  thumbnail: z.string().optional(),
  accentColor: z.string().optional(),
  folder: z.string().optional(),
  openMode: openModeSchema.optional(),
  route: z.string().optional(),
  externalUrl: z.string().url().optional(),
  desktop: desktopMetaSchema,
  scene3d: scene3dMetaSchema,
});

export type OpenMode = z.infer<typeof openModeSchema>;
export type DesktopMeta = z.infer<typeof desktopMetaSchema>;
export type Scene3DMeta = z.infer<typeof scene3dMetaSchema>;
export type DisplayMeta = z.infer<typeof displayMetaSchema>;
