import { readFileSync } from "node:fs";
import path from "node:path";

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  image: string;
  href: string | null;
  note?: string;
  priority?: boolean;
  order: number;
  summary: string;
  context: string;
  scope: string[];
  updatedAt?: string;
};

export const PROJECTS_FILE = path.join(process.cwd(), "data", "projects.json");

function fail(message: string): never {
  throw new Error(`data/projects.json is invalid: ${message}`);
}

function isString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function assertProject(value: unknown, index: number): Project {
  if (!value || typeof value !== "object") fail(`entry ${index} is not an object`);
  const project = value as Record<string, unknown>;

  if (!isString(project.slug)) fail(`entry ${index} has no slug`);
  if (!isString(project.title)) fail(`${project.slug} has no title`);
  if (!isString(project.shortTitle)) fail(`${project.slug} has no shortTitle`);
  if (!isString(project.category)) fail(`${project.slug} has no category`);
  if (!isString(project.image)) fail(`${project.slug} has no image`);
  if (!isString(project.summary)) fail(`${project.slug} has no summary`);
  if (!isString(project.context)) fail(`${project.slug} has no context`);
  if (!Array.isArray(project.scope) || project.scope.length === 0) {
    fail(`${project.slug} has no scope items`);
  }
  if (project.scope.some((item) => !isString(item))) {
    fail(`${project.slug} has an empty scope item`);
  }
  if (typeof project.order !== "number" || !Number.isFinite(project.order)) {
    fail(`${project.slug} has no numeric order`);
  }
  if (project.href !== null && typeof project.href !== "string") {
    fail(`${project.slug} has an invalid href`);
  }

  return {
    slug: project.slug,
    title: project.title,
    shortTitle: project.shortTitle,
    category: project.category,
    image: project.image,
    href: (project.href as string | null) ?? null,
    note: typeof project.note === "string" && project.note.length > 0 ? project.note : undefined,
    priority: project.priority === true,
    order: project.order,
    summary: project.summary,
    context: project.context,
    scope: project.scope as string[],
    updatedAt: typeof project.updatedAt === "string" ? project.updatedAt : undefined,
  };
}

/**
 * Reads the project records from the repository. Admin writes to the same file,
 * so there is one source of truth for both the site and the editor.
 */
export function getProjects(): Project[] {
  const raw = readFileSync(PROJECTS_FILE, "utf8");
  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("data/projects.json is not valid JSON.");
  }

  if (!Array.isArray(parsed)) fail("the root must be an array");

  return parsed
    .map((entry, index) => assertProject(entry, index))
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export const workNote =
  "Scope reflects what is publicly visible. Detailed project outcomes are shared on request.";
