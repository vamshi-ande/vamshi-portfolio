// npm run check: every picture and link the data files name must exist.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { caseStudies, featured, archive } from "../lib/projects.ts";
import { journey } from "../lib/journey.ts";

const text = ["projects", "journey", "site", "experience"].map((f) => readFileSync(`lib/${f}.ts`, "utf8")).join("\n");
const slugs = new Set(caseStudies.map((c) => c.slug));
const images = caseStudies.flatMap((c) => [c.cover, c.secondary, c.mobile, ...c.gallery]).filter(Boolean).map((i) => i.src);
for (const src of images) assert(existsSync(`public${src}`), `missing picture ${src}`);
for (const [, src] of text.matchAll(/"(\/(?:work|film|portrait)\/[\w./-]+\.\w+|\/[\w-]+\.pdf)"/g)) assert(existsSync(`public${src}`), `missing file ${src}`);
for (const s of journey) if (s.media.name) assert(existsSync(`public/film/${s.media.name}.webp`), `missing still ${s.media.name}`);
assert.equal(slugs.size, caseStudies.length, "duplicate slug");
assert(featured.every(Boolean) && featured.length === 6);
for (const a of archive) assert(!a.slug || slugs.has(a.slug), `archive points at unknown case study ${a.slug}`);
for (const [, slug] of text.matchAll(/slug: "([\w-]+)"/g)) assert(slugs.has(slug), `unknown slug ${slug}`);
console.log(`ok: ${caseStudies.length} case studies, ${images.length} pictures, ${archive.length} archive entries`);
