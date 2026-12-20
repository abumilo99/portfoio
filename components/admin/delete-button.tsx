"use client";

import { deleteProjectAction } from "@/app/admin/actions";

export function DeleteButton({ slug, title }: { slug: string; title: string }) {
  return (
    <form
      action={deleteProjectAction}
      onSubmit={(event) => {
        if (!window.confirm(`Delete “${title}”? This removes it from the site and the data file.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="slug" value={slug} />
      <button
        type="submit"
        className="text-label uppercase tracking-[0.18em] text-faint underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
      >
        Delete project
      </button>
    </form>
  );
}
