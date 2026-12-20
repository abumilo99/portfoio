import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { DeleteButton } from "@/components/admin/delete-button";
import { ProjectForm } from "@/components/admin/project-form";
import { adminConfigured, hasSession } from "@/lib/admin/auth";
import { storageMode } from "@/lib/admin/storage";
import { getProject } from "@/lib/projects";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!adminConfigured() || !(await hasSession())) redirect("/admin");

  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const mode = storageMode();

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10 md:py-16">
      <header className="border-b border-line pb-8">
        <Link
          href="/admin"
          className="text-label uppercase tracking-[0.18em] text-faint transition-colors hover:text-accent"
        >
          ← Projects
        </Link>
        <p className="mt-8 text-label uppercase tracking-[0.18em] text-accent">Edit project</p>
        <h1 className="mt-4 font-display text-h2 text-foreground">{project.shortTitle}</h1>
        <p className="mt-3 text-copy-sm text-muted">
          /work/{project.slug} · {project.category}
        </p>
      </header>

      {mode.kind === "unconfigured" ? (
        <p className="mt-8 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground">
          {mode.reason}
        </p>
      ) : null}

      <div className="mt-10">
        <ProjectForm project={project} />
      </div>

      <div className="mt-16 border-t border-line pt-8">
        <h2 className="text-label uppercase tracking-[0.18em] text-faint">Danger zone</h2>
        <p className="mt-3 max-w-prose text-copy-sm text-muted">
          Deleting removes the record from the data file and from Work. The image file stays in
          the repository so it can be recovered.
        </p>
        <div className="mt-5">
          <DeleteButton slug={project.slug} title={project.title} />
        </div>
      </div>
    </main>
  );
}
