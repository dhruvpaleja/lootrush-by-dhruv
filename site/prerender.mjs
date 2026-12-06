// Prerenders the hub and every corridor page to its own HTML file, with its own title,
// description, canonical, Open Graph and FAQPage schema. Also writes sitemap.xml and robots.txt.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
const ORIGIN = "https://lootrush-by-dhruv.chindhru.workers.dev";
const { render, routes } = await import(pathToFileURL("./dist-ssr/entry-server.js").href);
const tpl = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
for (const { path, meta } of routes) {
  const ld = meta.faq ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: meta.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) })}</script>` : "";
  const head = `<title>${esc(meta.faq ? meta.title + " (concept)" : meta.title)}</title>\n<meta name="description" content="${esc(meta.desc)}">\n<link rel="canonical" href="${ORIGIN}${path}">\n<meta property="og:title" content="${esc(meta.title)}">\n<meta property="og:description" content="${esc(meta.desc)}">\n<meta property="og:image" content="${ORIGIN}/og.jpg">${ld}`;
  const html = tpl.replace(/<title>[\s\S]*?<!--\/head-->/, head).replace('<html lang="en">', `<html lang="${meta.lang || "en"}">`).replace('<div id="root"></div>', `<div id="root">${render(path)}</div>`);
  const dir = "dist" + path; mkdirSync(dir, { recursive: true }); writeFileSync(dir + "index.html", html);
  console.log("prerendered", path, Buffer.byteLength(html));
}
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${ORIGIN}${r.path}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
rmSync("dist-ssr", { recursive: true, force: true });
