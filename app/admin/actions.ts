"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  adminConfigured,
  clearFailures,
  clientKey,
  createSession,
  destroySession,
  hasSession,
  rateLimit,
  recordFailure,
  slowDown,
  verifyPassword,
} from "@/lib/admin/auth";
import { saveImage, saveProjects, storageMode } from "@/lib/admin/storage";
import type { ActionState } from "@/lib/admin/types";
import { parseProjectForm } from "@/lib/admin/validate";
import { getProjects, type Project } from "@/lib/projects";

async function requireSession() {
  if (!(await hasSession())) redirect("/admin");
}

export async function loginAction(formData: FormData) {
  if (!adminConfigured()) redirect("/admin?error=setup");

  const key = await clientKey();
  const limit = rateLimit(key);
  if (!limit.allowed) redirect("/admin?error=rate");

  const password = String(formData.get("password") ?? "");
  if (!password || !verifyPassword(password)) {
    recordFailure(key);
    await slowDown();
    redirect("/admin?error=invalid");
  }

  clearFailures(key);
  await createSession();
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin");
}

export async function saveProjectAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireSession();

  if (!adminConfigured()) return { message: "Admin is not configured." };

  const mode = storageMode();
  if (mode.kind === "unconfigured") return { message: mode.reason };

  const originalSlug = String(formData.get("originalSlug") ?? "").trim();

  let projects: Project[];
  try {
    projects = getProjects();
  } catch {
    return { message: "Could not read data/projects.json. Check the file for syntax errors." };
  }

  const existing = originalSlug
    ? projects.find((project) => project.slug === originalSlug)
    : undefined;

  if (originalSlug && !existing) {
    return { message: "That project no longer exists. Reload the page and try again." };
  }

  const parsed = parseProjectForm(formData);
  if (!parsed.ok) {
    return { errors: parsed.errors, message: "Check the highlighted fields." };
  }

  const conflict = projects.some(
    (project) => project.slug === parsed.project.slug && project.slug !== originalSlug,
  );
  if (conflict) {
    return {
      errors: { slug: "That slug is already used by another project." },
      message: "Check the highlighted fields.",
    };
  }

  const rawImage = formData.get("image");
  const file = typeof rawImage === "object" && rawImage !== null && rawImage.size > 0 ? rawImage : null;

  let image = existing?.image ?? "";
  if (file) {
    try {
      image = await saveImage(file, parsed.project.slug);
    } catch (error) {
      const message = error instanceof Error ? error.message : "The image could not be saved.";
      return { errors: { image: message }, message };
    }
  }

  if (!image) {
    return {
      errors: { image: "Add a screenshot before saving." },
      message: "Check the highlighted fields.",
    };
  }

  const project: Project = {
    ...parsed.project,
    image,
    updatedAt: new Date().toISOString().slice(0, 10),
  };

  const next = existing
    ? projects.map((item) => (item.slug === originalSlug ? project : item))
    : [...projects, project];

  next.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

  try {
    await saveProjects(
      next,
      `admin: ${existing ? "update" : "add"} project ${project.slug}`,
    );
  } catch (error) {
    return {
      message: error instanceof Error ? error.message : "The project could not be saved.",
    };
  }

  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath(`/work/${project.slug}`);
  if (existing && existing.slug !== project.slug) revalidatePath(`/work/${existing.slug}`);

  redirect(`/admin?saved=${encodeURIComponent(project.slug)}`);
}

export async function deleteProjectAction(formData: FormData) {
  await requireSession();

  const mode = storageMode();
  if (mode.kind === "unconfigured") redirect("/admin?error=storage");

  const slug = String(formData.get("slug") ?? "").trim();
  const projects = getProjects();
  if (!projects.some((project) => project.slug === slug)) {
    redirect("/admin?error=missing");
  }

  try {
    await saveProjects(
      projects.filter((project) => project.slug !== slug),
      `admin: remove project ${slug}`,
    );
  } catch {
    redirect("/admin?error=storage");
  }

  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath(`/work/${slug}`);
  redirect(`/admin?deleted=${encodeURIComponent(slug)}`);
}
