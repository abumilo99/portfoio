import Link from "next/link";
import { redirect } from "next/navigation";
import { ProjectForm } from "@/components/admin/project-form";
import { adminConfigured, hasSession } from "@/lib/admin/auth";
import { storageMode } from "@/lib/admin/storage";

export default async function NewProjectPage() {
  if (!adminConfigured() || !(await hasSession())) redirect("/admin");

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
        <p className="mt-8 text-label uppercase tracking-[0.18em] text-accent">New project</p>
        <h1 className="mt-4 font-display text-h2 text-foreground">Add a case study.</h1>
        <p className="mt-3 max-w-prose text-copy-sm text-muted">
          Only publish work that was actually commissioned. If something is a concept, do not list
          it here — this section is reserved for real engagements.
        </p>
      </header>

      {mode.kind === "unconfigured" ? (
        <p className="mt-8 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground">
          {mode.reason}
        </p>
      ) : null}

      <div className="mt-10">
        <ProjectForm />
      </div>
    </main>
  );
}
