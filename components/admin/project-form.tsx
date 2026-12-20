"use client";

import Image from "next/image";
import { useActionState } from "react";
import { saveProjectAction } from "@/app/admin/actions";
import {
  errorClass,
  helpClass,
  inputClass,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/admin/ui";
import type { ActionState } from "@/lib/admin/types";
import type { Project } from "@/lib/projects";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className={errorClass}>
      {message}
    </p>
  );
}

export function ProjectForm({ project }: { project?: Project }) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    saveProjectAction,
    {},
  );

  return (
    <form action={formAction} className="space-y-12">
      <input type="hidden" name="originalSlug" value={project?.slug ?? ""} />

      {state.message ? (
        <p
          role="alert"
          className="border border-accent/50 bg-accent/10 px-4 py-3 text-copy-sm text-foreground"
        >
          {state.message}
        </p>
      ) : null}

      <section>
        <h2 className="font-display text-h3 text-foreground">Identity</h2>
        <div className="mt-6 grid gap-6">
          <label className={labelClass}>
            Full title
            <input
              name="title"
              required
              maxLength={160}
              defaultValue={project?.title ?? ""}
              className={inputClass}
              placeholder="Adesola Urgent Medical Care & Dental Specialist Clinic"
            />
            <FieldError message={state.errors?.title} />
          </label>

          <div className="grid gap-6 md:grid-cols-2">
            <label className={labelClass}>
              Short title
              <input
                name="shortTitle"
                required
                maxLength={80}
                defaultValue={project?.shortTitle ?? ""}
                className={inputClass}
                placeholder="Adesola Clinic"
              />
              <FieldError message={state.errors?.shortTitle} />
              <span className={helpClass}>Used in navigation and cross-links.</span>
            </label>

            <label className={labelClass}>
              Sector
              <input
                name="category"
                required
                maxLength={40}
                defaultValue={project?.category ?? ""}
                className={inputClass}
                placeholder="Healthcare"
              />
              <FieldError message={state.errors?.category} />
            </label>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <label className={labelClass}>
              Slug
              <input
                name="slug"
                maxLength={64}
                defaultValue={project?.slug ?? ""}
                className={inputClass}
                placeholder="adesola"
              />
              <FieldError message={state.errors?.slug} />
              <span className={helpClass}>
                The address becomes /work/slug. Leave blank when creating to derive it from the
                short title.
              </span>
            </label>

            <label className={labelClass}>
              Position
              <input
                name="order"
                type="number"
                min={0}
                max={9999}
                step={1}
                defaultValue={project?.order ?? 10}
                className={inputClass}
              />
              <FieldError message={state.errors?.order} />
              <span className={helpClass}>
                Lower numbers appear first. The first project gets the wide card.
              </span>
            </label>
          </div>
        </div>
      </section>

      <section className="border-t border-line pt-10">
        <h2 className="font-display text-h3 text-foreground">Links</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <label className={labelClass}>
            Live URL
            <input
              name="href"
              type="url"
              defaultValue={project?.href ?? ""}
              className={inputClass}
              placeholder="https://example.com"
            />
            <FieldError message={state.errors?.href} />
            <span className={helpClass}>Leave blank when the site is offline.</span>
          </label>

          <label className={labelClass}>
            Status note
            <input
              name="note"
              maxLength={80}
              defaultValue={project?.note ?? ""}
              className={inputClass}
              placeholder="Site no longer online"
            />
            <FieldError message={state.errors?.note} />
            <span className={helpClass}>Only shown when there is no live URL.</span>
          </label>
        </div>
      </section>

      <section className="border-t border-line pt-10">
        <h2 className="font-display text-h3 text-foreground">Writing</h2>
        <div className="mt-6 grid gap-6">
          <label className={labelClass}>
            Summary
            <textarea
              name="summary"
              required
              rows={3}
              maxLength={400}
              defaultValue={project?.summary ?? ""}
              className={inputClass}
              placeholder="One or two sentences describing what the site does."
            />
            <FieldError message={state.errors?.summary} />
            <span className={helpClass}>
              No metrics unless they were measured and can be verified.
            </span>
          </label>

          <label className={labelClass}>
            Context
            <textarea
              name="context"
              required
              rows={7}
              maxLength={3000}
              defaultValue={project?.context ?? ""}
              className={inputClass}
              placeholder="What the organisation does and what the site had to accomplish."
            />
            <FieldError message={state.errors?.context} />
          </label>

          <label className={labelClass}>
            Scope
            <textarea
              name="scope"
              required
              rows={7}
              defaultValue={project?.scope.join("\n") ?? ""}
              className={inputClass}
              placeholder={"Bespoke visual design\nResponsive front-end build"}
            />
            <FieldError message={state.errors?.scope} />
            <span className={helpClass}>One item per line. Up to twelve items.</span>
          </label>
        </div>
      </section>

      <section className="border-t border-line pt-10">
        <h2 className="font-display text-h3 text-foreground">Screenshot</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <label className={labelClass}>
              {project ? "Replace image" : "Image"}
              <input
                name="image"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                className={`${inputClass} file:mr-4 file:border-0 file:bg-line file:px-3 file:py-1 file:text-label file:uppercase file:tracking-[0.16em] file:text-foreground`}
              />
              <FieldError message={state.errors?.image} />
              <span className={helpClass}>
                JPEG, PNG, WebP or AVIF, up to 5 MB. {project ? "Leave empty to keep the current image." : ""}
              </span>
            </label>

            <label className="mt-6 flex items-start gap-3 text-copy-sm text-muted">
              <input
                name="priority"
                type="checkbox"
                defaultChecked={project?.priority ?? false}
                className="mt-1 h-4 w-4 accent-[var(--accent)]"
              />
              <span>
                Load this screenshot eagerly. Use it only for the first project above the fold.
              </span>
            </label>
          </div>

          {project ? (
            <div className="border border-line bg-raised p-3">
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                width={640}
                height={420}
                loading="eager"
                className="h-auto w-full object-cover"
              />
              <p className="mt-3 break-all text-label uppercase tracking-[0.14em] text-faint">
                {project.image}
              </p>
            </div>
          ) : null}
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-8">
        <button type="submit" disabled={pending} className={primaryButtonClass}>
          {pending ? "Saving…" : project ? "Save changes" : "Create project"}
        </button>
        <a href="/admin" className={secondaryButtonClass}>
          Cancel
        </a>
        <p className="text-copy-sm text-faint">
          {project ? `Last updated ${project.updatedAt ?? "unknown"}` : "Saved to the repository"}
        </p>
      </div>
    </form>
  );
}
