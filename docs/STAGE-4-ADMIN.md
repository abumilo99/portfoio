# Project admin (replaces the planned CMS)

Status: built and verified in local mode. GitHub mode is implemented but not
yet exercised, because it needs a repository token.

## Decision

The original plan used Sanity for all editable copy. After review the decision
was reversed: Sanity was uninstalled (it added a Node requirement, a
third-party processor, build weight and rebuild plumbing for content that
changes rarely).

The site's copy stays in code. Projects are the one thing that changes often,
so they have a small password-protected editor at `/admin` that writes into
the repository. No Sanity packages, routes, schemas or environment variables
remain.

## How it works

- `data/projects.json` is the single source of truth for project records.
- `lib/projects.ts` reads, validates and sorts that file. The home page, `/work`
  and `/work/[slug]` all use it.
- `app/admin` contains the login, project list and create/edit forms.
- Server actions in `app/admin/actions.ts` check the session, validate input
  and call the storage adapter.
- `lib/admin/storage.ts` chooses local filesystem or the GitHub Contents API.
- Images are saved under `public/work/` and referenced as `/work/<file>`.

The public site remains statically generated. Project pages are pre-rendered
from the JSON at build time.

## Local setup

`.env.local` (gitignored) needs:

```bash
ADMIN_PASSWORD=your-password
ADMIN_SESSION_SECRET=$(openssl rand -hex 32)
```

Then:

```bash
cd ~/Documents/portfoio-main
npm run dev
```

Open <http://localhost:3000/admin>.

In development, saving edits `data/projects.json` and `public/work/`
directly on this machine. Commit those changes when they are ready.

The local `.env.local` created for the author holds a generated password; it
was shared in the session where it was created. Change it in `.env.local` and
restart the server if needed.

## Production setup (GitHub mode)

Vercel's filesystem is not writable, so production needs a GitHub token. Use a
**fine-grained** token with:

- Repository access: only `abumilo99/portfoio`
- Permission: **Contents → Read and write**
- Expiry: a date you are willing to rotate

Set these in Vercel (Preview and Production as appropriate):

```bash
ADMIN_PASSWORD=...
ADMIN_SESSION_SECRET=...
GITHUB_TOKEN=...
GITHUB_REPO=abumilo99/portfoio
GITHUB_BRANCH=rebuild/ultra-premium
```

Notes:

- `GITHUB_BRANCH` has no fallback. Saving is blocked on Vercel until all three
  GitHub variables are present.
- Saving commits `data/projects.json` and any uploaded image to that branch.
  If the branch is connected to a Vercel deployment, the commit triggers a
  rebuild and the site updates after it completes.
- Do not point `GITHUB_BRANCH` at `main` until production updates are approved.
  The dashboard shows a warning when the branch is `main` or `master`.
- The old `abumilo99token` file in the repo folder must not be reused. It
  should be revoked on GitHub.
- GitHub mode has not been tested end to end yet, because no token was
  supplied. Local mode has.

## Security measures

- Single password stored only in the server environment; compared in constant
  time.
- Session cookie is signed with HMAC-SHA256, `httpOnly`, `sameSite=lax`, and
  `secure` in production. It lasts 12 hours and is scoped to `/admin`.
- Five failed sign-ins per IP block attempts for 15 minutes, with a short
  delay on failure. The counter is in memory and per server instance, so it is
  best-effort on serverless.
- Every server action checks the session before reading or writing.
- Input limits: slug pattern, required fields, max lengths, at least one scope
  item, `https://` only for live links, integer position.
- Image uploads: JPEG, PNG, WebP or AVIF only, 5 MB max, generated filename
  under `public/work/`. The extension is derived from the MIME type, not the
  uploaded name.
- `/admin` is `noindex, nofollow`, sends `X-Robots-Tag: noindex, nofollow` and
  `Cache-Control: no-store`, and is disallowed in `robots.txt`. It is not
  linked from the public site.
- The admin never exposes environment variables or tokens to the browser.

These are sensible controls for a single-author editor, not a guarantee of
absolute security.

## Scope

In scope:

- List, create, edit and delete project records
- Change title, short title, sector, slug, position, live URL, status note,
  summary, context, scope lines, screenshot and eager-loading flag
- Upload a replacement screenshot

Out of scope (by instruction):

- All other copy on the site — change it in code
- Multiple users or roles
- Draft/publish workflow, scheduling or preview links
- Deleting old image files when a project is removed
- Full audit log beyond Git commit history

## Verification

Commands used:

```bash
npm run build
npm run dev
node scripts/test-admin.mjs
```

Observed:

- Build passed: 20 routes, admin routes dynamic, public pages static/SSG.
- Anonymous `/admin` shows the sign-in screen.
- Anonymous `/admin/projects/new` redirects to `/admin`.
- Correct password creates a 12-hour session.
- Creating a project writes the record and image and makes
  `/work/<slug>` return 200.
- Editing updates the case study.
- Deleting removes the record, returns the dashboard to three projects, and
  the removed case study returns 404.
- `scripts/test-admin.mjs` cleans up its own record. Image files are left in
  place by design; remove any test image manually if a test is interrupted.

## Still open

1. Fine-grained GitHub token and branch confirmation for production.
2. Rotate/revoke the older `abumilo99token`.
3. Real project facts and approved screenshots for any new entries.
4. Decide whether the admin should also delete orphaned image files.
