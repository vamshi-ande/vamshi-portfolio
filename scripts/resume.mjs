// Builds public/vamshi-ande-resume.pdf from the same data as the site.
//   node --experimental-strip-types scripts/resume.mjs
// Needs Chrome; set CHROME to its path if it isn't in the usual Windows location.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { certifications, chapters, education } from "../lib/experience.ts";
import { site } from "../lib/site.ts";

const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const own = [
  ["Clikit.pro", "Own product, live. Publishing platform with financial and productivity tools. Next.js, MongoDB, PWA and Android shell."],
  ["FeedFlow", "Own product, in development. Feedback, billing, appointments and storefront for small businesses. Next.js, TypeScript, MongoDB."],
  ["Mai Care", "Live. Storefront, partner portal and back office on one codebase. Next.js, TypeScript, MongoDB, Razorpay."],
  ["Crawl and Thrill Club", "Live. Adventure brand website with illustrated, animated terrain. Next.js, GSAP."],
];
const li = (a) => a.map((x) => `<li>${x}</li>`).join("");
const html = `<!doctype html><meta charset="utf-8"><title>${site.name}, ${site.role}</title><style>
@page{size:A4;margin:13mm 15mm}*{box-sizing:border-box;margin:0}body{font:9.6pt/1.42 "Segoe UI",Arial,sans-serif;color:#1c1420}
h1{font-size:25pt;letter-spacing:-.02em;line-height:1}h2{font-size:11.5pt;margin:12pt 0 5pt;border-bottom:1pt solid #6a3157;padding-bottom:2pt;color:#4a2a49}
h3{font-size:10.3pt;display:flex;justify-content:space-between}h3 span{font-weight:400;color:#54415a}ul{padding-left:12pt}p a{color:inherit}.top p{margin-top:4pt}.j{margin-bottom:7pt}.two{display:grid;grid-template-columns:1fr 1fr;gap:0 18pt}.two li{margin-bottom:1.5pt}dl div{margin-bottom:3pt}dt{font-weight:700;display:inline}dd{display:inline}</style>
<div class="top"><h1>${site.name}</h1><p><b>${site.role}</b>, ${site.location}</p><p><a href="mailto:${site.email}">${site.email}</a> &nbsp; <a href="${site.url}">andevamshi.in</a> &nbsp; <a href="${site.socials[0].href}">linkedin.com/in/vamshi-ande-70122514a</a> &nbsp; <a href="${site.socials[1].href}">github.com/vamshi-ande</a></p></div>
<h2>Profile</h2><p>Full-stack engineer who began as a UI developer. Builds interfaces and the APIs, data models and access rules behind them, for clients, for an employer and as own products.</p>
<h2>Experience</h2>${[...chapters].reverse().map((c) => `<div class="j"><h3>${c.role}, ${c.org}<span>${c.duration}</span></h3><ul>${li(c.responsibilities)}</ul><p>${c.capabilities.join(", ")}</p></div>`).join("")}
<h2>Products and platforms</h2><dl>${own.map(([a, b]) => `<div><dt>${a}. </dt><dd>${b}</dd></div>`).join("")}</dl>
<div class="two"><div><h2>Education</h2><ul>${li(education.slice(0, 2).map((e) => `<b>${e.degree}</b>, ${e.school}, ${e.year === "Pursuing" ? "pursuing" : e.year}`))}</ul></div><div><h2>Certificates</h2><ul>${li(certifications.map((c) => `${c.name}, ${c.issuer}`))}</ul></div></div>`;
const file = join(mkdtempSync(join(tmpdir(), "resume-")), "resume.html");
writeFileSync(file, html);
const out = resolve("public/vamshi-ande-resume.pdf");
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--print-to-pdf=${out}`, pathToFileURL(file).href], { stdio: "ignore" });
console.log("wrote", out);
