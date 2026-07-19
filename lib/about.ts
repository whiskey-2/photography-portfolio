import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const ABOUT_FILE = path.join(process.cwd(), "content", "about.md");

export interface About {
  title: string;
  bodyHtml: string;
}

/**
 * Loads `content/about.md`, parses frontmatter, renders the body to HTML.
 * Returns a stub with a CTA when the file is missing — the route never 500s.
 */
export async function getAbout(): Promise<About> {
  if (!fs.existsSync(ABOUT_FILE)) {
    return {
      title: "About",
      bodyHtml:
        "<p>This photographer hasn't written an about page yet. Want to work together? <a href=\"/contact\">Get in touch.</a></p>",
    };
  }
  const raw = fs.readFileSync(ABOUT_FILE, "utf8");
  const { data, content } = matter(raw);
  const title =
    typeof data.title === "string" ? data.title : "About";
  const bodyHtml = (await remark().use(html).process(content)).toString();
  return { title, bodyHtml };
}
