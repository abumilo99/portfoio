import type { Project } from "@/lib/projects";

export type ProjectValues = Omit<Project, "image" | "updatedAt">;

export type ParseResult =
  | { ok: true; project: ProjectValues }
  | { ok: false; errors: Record<string, string> };

const text = (formData: FormData, name: string) => String(formData.get(name) ?? "").trim();

const lines = (formData: FormData, name: string) =>
  text(formData, name)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export function parseProjectForm(formData: FormData): ParseResult {
  const errors: Record<string, string> = {};

  const title = text(formData, "title");
  const shortTitle = text(formData, "shortTitle");
  const category = text(formData, "category");
  const summary = text(formData, "summary");
  const context = text(formData, "context");
  const scope = lines(formData, "scope");
  const rawSlug = text(formData, "slug");
  const slug = rawSlug ? slugify(rawSlug) : slugify(shortTitle || title);

  if (title.length < 3 || title.length > 160) {
    errors.title = "Use a title between 3 and 160 characters.";
  }
  if (shortTitle.length < 2 || shortTitle.length > 80) {
    errors.shortTitle = "Use a short title between 2 and 80 characters.";
  }
  if (category.length < 2 || category.length > 40) {
    errors.category = "Use a sector between 2 and 40 characters.";
  }
  if (!slug || slug.length > 64) {
    errors.slug = "Add a slug using letters, numbers and hyphens.";
  } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    errors.slug = "The slug can only contain lowercase letters, numbers and single hyphens.";
  }
  if (summary.length < 20 || summary.length > 400) {
    errors.summary = "Write a summary between 20 and 400 characters.";
  }
  if (context.length < 40 || context.length > 3000) {
    errors.context = "Write the context between 40 and 3,000 characters.";
  }
  if (scope.length === 0) {
    errors.scope = "Add at least one scope item, one per line.";
  } else if (scope.length > 12) {
    errors.scope = "Keep the scope to twelve items or fewer.";
  } else if (scope.some((item) => item.length > 120)) {
    errors.scope = "Keep each scope item under 120 characters.";
  }

  const rawHref = text(formData, "href");
  let href: string | null = null;
  if (rawHref) {
    try {
      const url = new URL(rawHref);
      if (url.protocol !== "https:") {
        errors.href = "The live link must use https://.";
      } else {
        href = url.toString();
      }
    } catch {
      errors.href = "Enter a full URL, for example https://example.com.";
    }
  }

  const note = text(formData, "note");
  if (note.length > 80) errors.note = "Keep the status note under 80 characters.";

  const rawOrder = text(formData, "order") || "10";
  const order = Number(rawOrder);
  if (!Number.isInteger(order) || order < 0 || order > 9999) {
    errors.order = "Use a whole number between 0 and 9,999.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    project: {
      slug,
      title,
      shortTitle,
      category,
      href,
      note: note || undefined,
      priority: formData.get("priority") === "on",
      order,
      summary,
      context,
      scope,
    },
  };
}
