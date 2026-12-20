import { writeFile, rename, mkdir } from "node:fs/promises";
import path from "node:path";
import { PROJECTS_FILE, type Project } from "@/lib/projects";

export type StorageMode =
  | { kind: "local" }
  | { kind: "github"; repo: string; branch: string }
  | { kind: "unconfigured"; reason: string };

const API = "https://api.github.com";

export function storageMode(): StorageMode {
  const token = process.env.GITHUB_TOKEN?.trim();
  const repo = process.env.GITHUB_REPO?.trim();
  const branch = process.env.GITHUB_BRANCH?.trim();

  if (token && repo && branch) return { kind: "github", repo, branch };

  if (process.env.VERCEL) {
    return {
      kind: "unconfigured",
      reason:
        "This deployment has no GitHub write configuration. Set GITHUB_TOKEN, GITHUB_REPO and GITHUB_BRANCH before editing projects in production.",
    };
  }

  return { kind: "local" };
}

function headers(token?: string) {
  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function putGithubFile(
  mode: Extract<StorageMode, { kind: "github" }>,
  repoPath: string,
  contents: Buffer,
  message: string,
) {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) throw new Error("GITHUB_TOKEN is missing.");

  const url = `${API}/repos/${mode.repo}/contents/${repoPath}`;
  const existing = await fetch(`${url}?ref=${encodeURIComponent(mode.branch)}`, {
    headers: headers(token),
    cache: "no-store",
  });

  let sha: string | undefined;
  if (existing.ok) {
    const data = (await existing.json()) as { sha?: string };
    sha = data.sha;
  } else if (existing.status !== 404) {
    throw new Error(`GitHub could not read ${repoPath} (${existing.status}).`);
  }

  const response = await fetch(url, {
    method: "PUT",
    headers: { ...headers(token), "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      content: contents.toString("base64"),
      branch: mode.branch,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!response.ok) {
    let detail = "";
    try {
      const body = (await response.json()) as { message?: string };
      detail = body.message ? ` — ${body.message}` : "";
    } catch {
      // The status is enough; the token is never included in errors.
    }
    throw new Error(`GitHub rejected the write (${response.status})${detail}`);
  }
}

async function writeLocal(file: string, contents: string) {
  await mkdir(path.dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  await writeFile(temporary, contents, "utf8");
  await rename(temporary, file);
}

export async function saveProjects(projects: Project[], message: string) {
  const mode = storageMode();
  const contents = `${JSON.stringify(projects, null, 2)}\n`;

  if (mode.kind === "local") {
    await writeLocal(PROJECTS_FILE, contents);
    return;
  }

  if (mode.kind === "github") {
    await putGithubFile(mode, "data/projects.json", Buffer.from(contents, "utf8"), message);
    return;
  }

  throw new Error(mode.reason);
}

const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export async function saveImage(file: File, slug: string) {
  const extension = IMAGE_TYPES[file.type];
  if (!extension) throw new Error("Images must be JPEG, PNG, WebP or AVIF.");
  if (file.size > MAX_IMAGE_BYTES) throw new Error("Images must be 5 MB or smaller.");

  const filename = `${slug}-${Date.now().toString(36)}.${extension}`;
  const repoPath = `public/work/${filename}`;
  const contents = Buffer.from(await file.arrayBuffer());
  const mode = storageMode();

  if (mode.kind === "local") {
    const target = path.join(process.cwd(), "public", "work", filename);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, contents);
    return `/work/${filename}`;
  }

  if (mode.kind === "github") {
    await putGithubFile(mode, repoPath, contents, `admin: add image for ${slug}`);
    return `/work/${filename}`;
  }

  throw new Error(mode.reason);
}
