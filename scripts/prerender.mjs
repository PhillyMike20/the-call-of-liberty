import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const distDir = path.resolve("dist");
const templatePath = path.join(distDir, "index.html");
const serverEntryPath = path.resolve("dist-ssr/entry-server.js");

const SITE_URL = "https://thecallofliberty.com";

const routes = [
  {
    url: "/",
    outfile: "index.html",
  },
  {
    url: "/404",
    outfile: "404.html",
    title: "Page not found | The Call of Liberty",
    description: "The page you requested could not be found.",
    canonical: `${SITE_URL}/404`,
    robots: "noindex, follow",
  },
];

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Expected to find ${pattern} in prerender template`);
  }
  return html.replace(pattern, replacement);
}

function applyPageMeta(html, route) {
  let next = html;

  if (route.title) {
    next = replaceTag(next, /<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`);
    next = replaceTag(
      next,
      /<meta property="og:title" content="[^"]*" \/>/,
      `<meta property="og:title" content="${route.title}" />`,
    );
    next = replaceTag(
      next,
      /<meta name="twitter:title" content="[^"]*" \/>/,
      `<meta name="twitter:title" content="${route.title}" />`,
    );
  }

  if (route.description) {
    next = replaceTag(
      next,
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${route.description}" />`,
    );
    next = replaceTag(
      next,
      /<meta property="og:description" content="[^"]*" \/>/,
      `<meta property="og:description" content="${route.description}" />`,
    );
    next = replaceTag(
      next,
      /<meta name="twitter:description" content="[^"]*" \/>/,
      `<meta name="twitter:description" content="${route.description}" />`,
    );
  }

  if (route.canonical) {
    next = replaceTag(
      next,
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${route.canonical}" />`,
    );
    next = replaceTag(
      next,
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${route.canonical}" />`,
    );
  }

  if (route.robots) {
    next = replaceTag(
      next,
      /<meta name="robots" content="[^"]*" \/>/,
      `<meta name="robots" content="${route.robots}" />`,
    );
  }

  return next;
}

async function prerender() {
  if (!fs.existsSync(templatePath)) {
    throw new Error("Client build output dist/index.html is missing");
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error("SSR build output dist-ssr/entry-server.js is missing");
  }

  const template = fs.readFileSync(templatePath, "utf8");
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  for (const route of routes) {
    const appHtml = render(route.url);
    if (!appHtml || !appHtml.includes("<")) {
      throw new Error(`Prerender produced empty HTML for ${route.url}`);
    }

    let html = template.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`,
    );

    if (!html.includes(appHtml.slice(0, 32))) {
      throw new Error(`Failed to inject prerendered markup for ${route.url}`);
    }

    html = applyPageMeta(html, route);
    fs.writeFileSync(path.join(distDir, route.outfile), html);
    console.log(`Prerendered ${route.url} -> dist/${route.outfile}`);
  }
}

prerender().catch((error) => {
  console.error(error);
  process.exit(1);
});
