import Image from "next/image";
import Link from "next/link";
import { loginAction, logoutAction } from "@/app/admin/actions";
import { inputClass, labelClass, primaryButtonClass, secondaryButtonClass } from "@/components/admin/ui";
import { adminConfigured, hasSession } from "@/lib/admin/auth";
import { storageMode } from "@/lib/admin/storage";
import { getProjects } from "@/lib/projects";

type Search = {
  error?: string;
  saved?: string;
  deleted?: string;
};

function Wordmark() {
  return (
    <Link href="/admin" className="font-display text-[1.2rem] tracking-[0.22em] text-foreground">
      ABUMILO
    </Link>
  );
}

function SetupNotice() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-6 py-16">
      <Wordmark />
      <p className="mt-12 text-label uppercase tracking-[0.18em] text-accent">Admin</p>
      <h1 className="mt-5 font-display text-display text-foreground">Not configured yet.</h1>
      <p className="mt-6 text-body text-muted">
        The project editor is installed, but it has no password or signing secret. Add both to
        <code className="mx-1 bg-raised px-1.5 py-0.5 text-copy-sm text-foreground">.env.local</code>
        and restart the server.
      </p>
      <pre className="mt-8 overflow-x-auto border border-line bg-raised p-5 text-copy-sm leading-relaxed text-foreground">
        {`ADMIN_PASSWORD=choose-a-strong-password
ADMIN_SESSION_SECRET=run: openssl rand -hex 32`}
      </pre>
      <p className="mt-6 text-copy-sm text-faint">
        The signing secret must be at least 32 characters. Neither value is ever sent to the
        browser; the session is an httpOnly cookie.
      </p>
    </main>
  );
}

function Login({ error }: { error?: string }) {
  const messages: Record<string, string> = {
    invalid: "That password is not correct.",
    rate: "Too many attempts. Try again in fifteen minutes.",
    setup: "Admin credentials are missing.",
  };
  const message = error ? messages[error] ?? "Sign-in failed." : undefined;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-16">
      <Wordmark />
      <p className="mt-12 text-label uppercase tracking-[0.18em] text-accent">Project admin</p>
      <h1 className="mt-5 font-display text-h2 text-foreground">Sign in.</h1>
      <p className="mt-4 text-copy-sm text-muted">
        This area edits project records only. Everything else on the site stays in code.
      </p>

      {message ? (
        <p
          role="alert"
          className="mt-8 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground"
        >
          {message}
        </p>
      ) : null}

      <form action={loginAction} className="mt-8">
        <label className={labelClass}>
          Password
          <input
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            className={inputClass}
          />
        </label>
        <button type="submit" className={`${primaryButtonClass} mt-6 w-full`}>
          Enter
        </button>
      </form>

      <p className="mt-8 text-copy-sm text-faint">
        Five failed attempts block sign-in for fifteen minutes. The session lasts twelve hours.
      </p>
    </main>
  );
}

function ModePanel() {
  const mode = storageMode();

  if (mode.kind === "local") {
    return (
      <div className="mt-8 border border-line bg-raised px-5 py-4 text-copy-sm text-muted">
        <span className="text-label uppercase tracking-[0.18em] text-accent">Local mode</span>
        <p className="mt-2">
          Saves write to <code className="text-foreground">data/projects.json</code> and
          <code className="ml-1 text-foreground">public/work/</code> on this machine. Commit the
          changes when they are ready.
        </p>
      </div>
    );
  }

  if (mode.kind === "github") {
    const production = mode.branch === "main" || mode.branch === "master";
    return (
      <div className="mt-8 border border-line bg-raised px-5 py-4 text-copy-sm text-muted">
        <span className="text-label uppercase tracking-[0.18em] text-accent">
          GitHub mode
        </span>
        <p className="mt-2">
          Each save creates a commit on{" "}
          <code className="text-foreground">
            {mode.repo}@{mode.branch}
          </code>
          .
        </p>
        {production ? (
          <p className="mt-2 text-accent">
            This is a production branch. Saving will trigger a deployment and publish the change.
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="mt-8 border border-accent/50 bg-accent/10 px-5 py-4 text-copy-sm text-foreground">
      <span className="text-label uppercase tracking-[0.18em] text-accent">Read only</span>
      <p className="mt-2">{mode.reason}</p>
    </div>
  );
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  if (!adminConfigured()) return <SetupNotice />;

  const params = await searchParams;

  if (!(await hasSession())) return <Login error={params.error} />;

  const projects = getProjects();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10 md:py-16">
      <header className="flex flex-wrap items-start justify-between gap-6 border-b border-line pb-8">
        <div>
          <Wordmark />
          <p className="mt-6 text-label uppercase tracking-[0.18em] text-accent">Project admin</p>
          <h1 className="mt-4 font-display text-h2 text-foreground">Projects.</h1>
          <p className="mt-3 max-w-prose text-copy-sm text-muted">
            Add, edit and remove the case studies shown on the home page and under Work. The rest
            of the site is edited in code.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/admin/conversations" className={secondaryButtonClass}>
            Conversations
          </Link>
          <a href="/work" className={secondaryButtonClass}>
            View work
          </a>
          <form action={logoutAction}>
            <button type="submit" className={secondaryButtonClass}>
              Sign out
            </button>
          </form>
        </div>
      </header>

      <ModePanel />

      {params.saved ? (
        <p className="mt-6 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground">
          Saved <code>{params.saved}</code>. In local mode the change is live in development; in
          production it publishes after the next build.
        </p>
      ) : null}

      {params.deleted ? (
        <p className="mt-6 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground">
          Removed <code>{params.deleted}</code>.
        </p>
      ) : null}

      {params.error === "storage" ? (
        <p className="mt-6 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground">
          Storage is not configured, so nothing was changed.
        </p>
      ) : null}

      {params.error === "missing" ? (
        <p className="mt-6 border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground">
          That project no longer exists.
        </p>
      ) : null}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-label uppercase tracking-[0.18em] text-faint">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </h2>
        <Link href="/admin/projects/new" className={primaryButtonClass}>
          New project
        </Link>
      </div>

      <ul className="mt-6 divide-y divide-line border-y border-line">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex min-w-0 items-start gap-5">
              <div className="hidden w-32 shrink-0 border border-line bg-raised p-1 sm:block">
                <Image
                  src={project.image}
                  alt=""
                  width={320}
                  height={200}
                  loading="eager"
                  className="h-20 w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-h4 text-foreground">{project.title}</p>
                <p className="mt-1 break-all text-copy-sm text-faint">
                  /work/{project.slug} · {project.category} · position {project.order}
                </p>
                <p className="mt-2 text-copy-sm text-muted">
                  {project.href ? "Live" : (project.note ?? "Offline")}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-5">
              <Link
                href={`/work/${project.slug}`}
                className="text-label uppercase tracking-[0.18em] text-faint transition-colors hover:text-accent"
              >
                View
              </Link>
              <Link
                href={`/admin/projects/${project.slug}`}
                className="text-label uppercase tracking-[0.18em] text-accent transition-colors hover:text-foreground"
              >
                Edit
              </Link>
            </div>
          </li>
        ))}
      </ul>

      {projects.length === 0 ? (
        <p className="mt-8 border border-line px-5 py-8 text-copy-sm text-muted">
          No projects yet. Use “New project” to add the first one.
        </p>
      ) : null}

      <p className="mt-10 text-copy-sm text-faint">
        Project images should show the site itself. Do not use stock imagery or another
        designer&rsquo;s work.
      </p>
    </main>
  );
}
