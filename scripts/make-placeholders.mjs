/**
 * One-shot script: generates placeholder JPEGs for the three sample shoots
 * plus the default OG image. Real JPEGs (so the production AVIF/WebP
 * transformer is exercised end-to-end). Committed once, never regenerated.
 *
 *   node scripts/make-placeholders.mjs
 *
 * Idempotent: skips files that already exist.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const UPLOADS = path.join(ROOT, "public", "uploads", "projects");
const PUBLIC = path.join(ROOT, "public");

const SHOOTS = [
  {
    slug: "sample-nature",
    title: "Coastal moorland, dawn",
    date: "2026-04-12",
    location: "Peak District, UK",
    category: "nature",
    bg: { r: 196, g: 211, b: 188 }, // sage
    ink: { r: 38, g: 56, b: 46 },
    count: 6,
  },
  {
    slug: "sample-street",
    title: "Saturday market",
    date: "2026-05-09",
    location: "Manchester, UK",
    category: "street",
    bg: { r: 226, g: 213, b: 196 }, // sand
    ink: { r: 56, g: 44, b: 32 },
    count: 6,
  },
  {
    slug: "sample-sports",
    title: "Sunday league, second half",
    date: "2026-06-14",
    location: "Sheffield, UK",
    category: "sports",
    bg: { r: 200, g: 204, b: 188 }, // muted olive
    ink: { r: 36, g: 40, b: 28 },
    count: 8,
  },
];

function svgCover({ width, height, bg, ink, title, subtitle }) {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="rgb(${bg.r},${bg.g},${bg.b})"/>
  <g fill="rgb(${ink.r},${ink.g},${ink.b})" font-family="Georgia, serif">
    <text x="${Math.round(width * 0.08)}" y="${Math.round(height * 0.5)}" font-size="${Math.round(width / 18)}" font-weight="600">${esc(title)}</text>
    <text x="${Math.round(width * 0.08)}" y="${Math.round(height * 0.5) + Math.round(width / 22)}" font-size="${Math.round(width / 40)}" opacity="0.7">${esc(subtitle)}</text>
  </g>
</svg>`;
}

async function ensureShoot(shoot) {
  const dir = path.join(UPLOADS, shoot.slug);
  fs.mkdirSync(dir, { recursive: true });

  // Cover
  const coverPath = path.join(dir, "cover.jpg");
  if (!fs.existsSync(coverPath)) {
    const svg = svgCover({
      width: 1600,
      height: 1067, // 3:2
      bg: shoot.bg,
      ink: shoot.ink,
      title: shoot.title,
      subtitle: `${shoot.category} · ${shoot.location}`,
    });
    await sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toFile(coverPath);
    console.log(`  wrote ${path.relative(ROOT, coverPath)}`);
  }

  // Gallery: covers + numbered images, varying aspect for dense-grid realism.
  const gallery = [];
  for (let i = 1; i <= shoot.count; i++) {
    const file = path.join(dir, String(i).padStart(2, "0") + ".jpg");
    gallery.push(`/uploads/projects/${shoot.slug}/${String(i).padStart(2, "0")}.jpg`);
    if (fs.existsSync(file)) continue;
    const isPortrait = i % 4 === 0;
    const w = 1600;
    const h = isPortrait ? 2133 : 1067;
    const svg = svgCover({
      width: w,
      height: h,
      bg: shoot.bg,
      ink: shoot.ink,
      title: `${shoot.title} — ${i}`,
      subtitle: `${shoot.slug} gallery image ${i}`,
    });
    await sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toFile(file);
    console.log(`  wrote ${path.relative(ROOT, file)}`);
  }

  return gallery;
}

function writeFrontmatter(shoot, gallery) {
  const dir = path.join(ROOT, "content", "projects", shoot.slug);
  fs.mkdirSync(dir, { recursive: true });
  const md = path.join(dir, "index.md");
  const fm = [
    "---",
    `title: "${shoot.title}"`,
    `slug: "${shoot.slug}"`,
    `date: ${shoot.date}`,
    `location: "${shoot.location}"`,
    `category: ${shoot.category}`,
    `cover: /uploads/projects/${shoot.slug}/cover.jpg`,
    `description: "Placeholder ${shoot.category} shoot — replace via /admin."`,
    `featured: true`,
    `gallery:`,
    ...gallery.map((g) => `  - "${g}"`),
    "---",
    "",
    `Placeholder body for **${shoot.title}**. Replace this shoot via /admin before launch.`,
    "",
  ].join("\n");
  fs.writeFileSync(md, fm, "utf8");
  console.log(`  wrote ${path.relative(ROOT, md)}`);
}

async function ensureOgDefault() {
  const dest = path.join(PUBLIC, "og-default.jpg");
  if (fs.existsSync(dest)) return;
  const svg = svgCover({
    width: 1200,
    height: 630,
    bg: { r: 244, g: 239, b: 232 }, // bone
    ink: { r: 26, g: 24, b: 22 }, // charcoal
    title: "Photography",
    subtitle: "nature · street · sports",
  });
  await sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toFile(dest);
  console.log(`  wrote ${path.relative(ROOT, dest)}`);
}

async function ensurePortrait() {
  const dest = path.join(PUBLIC, "portrait.jpg");
  if (fs.existsSync(dest)) return;
  const svg = svgCover({
    width: 800,
    height: 1000, // 4:5
    bg: { r: 230, g: 224, b: 215 },
    ink: { r: 60, g: 56, b: 50 },
    title: "Portrait",
    subtitle: "Replace at public/portrait.jpg",
  });
  await sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toFile(dest);
  console.log(`  wrote ${path.relative(ROOT, dest)}`);
}

console.log("Generating placeholder content…");
for (const shoot of SHOOTS) {
  console.log(`- ${shoot.slug}`);
  const gallery = await ensureShoot(shoot);
  writeFrontmatter(shoot, gallery);
}
await ensureOgDefault();
await ensurePortrait();
console.log("Done.");
