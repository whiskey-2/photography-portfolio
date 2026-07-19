import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { getImageSizeAsync } from "./image-sizes";

export type Category = "nature" | "street" | "sports";

export const CATEGORIES: Category[] = ["nature", "street", "sports"];

export interface ProjectFrontmatter {
  title: string;
  slug: string;
  date: string; // ISO YYYY-MM-DD
  location?: string;
  category: Category;
  cover: string; // public path, e.g. /uploads/projects/<slug>/cover.jpg
  description?: string;
  featured?: boolean;
  gallery: string[]; // public paths
}

export interface Project extends ProjectFrontmatter {
  /** Intrinsic dimensions for every image the project ships, for zero-CLS. */
  coverDimensions: { width: number; height: number };
  galleryDimensions: { width: number; height: number }[];
}

export interface ProjectWithBody extends Project {
  bodyHtml: string;
}

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

function parseFrontmatter(
  raw: Record<string, unknown>,
  slugFromDir: string
): ProjectFrontmatter | null {
  const isString = (v: unknown): v is string => typeof v === "string";
  const isStringArray = (v: unknown): v is string[] =>
    Array.isArray(v) && v.every((x) => typeof x === "string");

  if (!isString(raw.title)) return null;
  if (!isString(raw.date)) return null;
  if (!isString(raw.cover)) return null;
  if (!isStringArray(raw.gallery)) return null;

  const category = raw.category as unknown;
  if (category !== "nature" && category !== "street" && category !== "sports") {
    return null;
  }

  return {
    title: raw.title,
    slug: isString(raw.slug) ? raw.slug : slugFromDir,
    date: raw.date,
    location: isString(raw.location) ? raw.location : undefined,
    category,
    cover: raw.cover,
    description: isString(raw.description) ? raw.description : undefined,
    featured: raw.featured === true,
    gallery: raw.gallery,
  };
}

/**
 * Returns every valid project, sorted by `date` descending. Projects with
 * missing `index.md`, malformed frontmatter, or an empty `gallery` are
 * skipped with a console warning — the build never throws on content.
 */
export async function getAllProjects(): Promise<Project[]> {
  let entries: string[];
  try {
    entries = fs.readdirSync(PROJECTS_DIR, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name);
  } catch {
    return [];
  }

  const projects: Project[] = [];

  for (const slug of entries) {
    const mdPath = path.join(PROJECTS_DIR, slug, "index.md");
    if (!fs.existsSync(mdPath)) continue;

    const raw = fs.readFileSync(mdPath, "utf8");
    const { data } = matter(raw);
    const frontmatter = parseFrontmatter(data, slug);
    if (!frontmatter) {
      console.warn(`[projects] skipping ${slug}: malformed frontmatter`);
      continue;
    }
    if (frontmatter.gallery.length === 0) {
      console.warn(`[projects] skipping ${slug}: empty gallery`);
      continue;
    }

    try {
      const coverDimensions = await getImageSizeAsync(frontmatter.cover);
      const galleryDimensions = await Promise.all(
        frontmatter.gallery.map((p) => getImageSizeAsync(p))
      );
      projects.push({ ...frontmatter, coverDimensions, galleryDimensions });
    } catch (err) {
      console.warn(
        `[projects] skipping ${slug}: image dimension read failed: ${
          (err as Error).message
        }`
      );
    }
  }

  return projects.sort((a, b) => (a.date < b.date ? 1 : -1));
}

/**
 * Returns the project for `slug` plus its rendered body HTML.
 * Throws on missing slug — the route's `notFound()` is expected to catch.
 */
export async function getProjectBySlug(
  slug: string
): Promise<ProjectWithBody> {
  const mdPath = path.join(PROJECTS_DIR, slug, "index.md");
  if (!fs.existsSync(mdPath)) {
    throw new Error(`project not found: ${slug}`);
  }

  const raw = fs.readFileSync(mdPath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = parseFrontmatter(data, slug);
  if (!frontmatter) {
    throw new Error(`project has malformed frontmatter: ${slug}`);
  }

  const bodyHtml = (await remark().use(html).process(content)).toString();
  const coverDimensions = await getImageSizeAsync(frontmatter.cover);
  const galleryDimensions = await Promise.all(
    frontmatter.gallery.map((p) => getImageSizeAsync(p))
  );

  return { ...frontmatter, coverDimensions, galleryDimensions, bodyHtml };
}

/** All valid slugs — used by `generateStaticParams`. */
export async function getAllSlugs(): Promise<string[]> {
  const projects = await getAllProjects();
  return projects.map((p) => p.slug);
}
