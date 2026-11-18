import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-[100svh] items-center py-32">
      <div className="container-editorial">
        <p className="text-label uppercase tracking-[0.18em] text-accent">404</p>
        <h1 className="mt-6 max-w-[16ch] text-display text-foreground">
          This page is not here.
        </h1>
        <p className="mt-6 max-w-prose text-copy text-muted">
          The address may be mistyped, or the page may have moved. Nothing dramatic has happened.
        </p>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <Link
            href="/"
            className="text-label uppercase tracking-[0.16em] text-accent transition-colors duration-300 hover:text-foreground"
          >
            Return home →
          </Link>
          <Link
            href="/contact"
            className="text-label uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-accent"
          >
            Start a conversation →
          </Link>
        </div>
      </div>
    </main>
  );
}
