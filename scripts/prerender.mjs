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
    canonical: `${SITE_URL}/`,
  },
  {
    url: "/book/",
    outfile: "book/index.html",
    title: "About the Book | The Call of Liberty",
    description:
      "Preview The Call of Liberty: George Washington's Epic Journey, an illustrated epic poem for ages 7–12 with sample pages, illustrations, trailer, and book details.",
    canonical: `${SITE_URL}/book/`,
  },
  {
    url: "/educators/",
    outfile: "educators/index.html",
    title: "For Educators & Homeschoolers | The Call of Liberty",
    description:
      "Resources for families, librarians, teachers, and homeschoolers reading The Call of Liberty with children ages 7–12.",
    canonical: `${SITE_URL}/educators/`,
  },
  {
    url: "/author/",
    outfile: "author/index.html",
    title: "About the Author | The Call of Liberty",
    description:
      "Meet Michael Stirm II, author of The Call of Liberty. He holds an MA in English and a Master of Information from Rutgers University and a BA in English from Saint Joseph's University.",
    canonical: `${SITE_URL}/author/`,
  },
  {
    url: "/buy/",
    outfile: "buy/index.html",
    title: "Buy The Call of Liberty | Paperback and Kindle",
    description:
      "Buy The Call of Liberty: George Washington's Epic Journey as a paperback or Kindle edition on Amazon.",
    canonical: `${SITE_URL}/buy/`,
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

function applyJsonLdUrl(html, route) {
  const pattern = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const match = html.match(pattern);
  if (!match) {
    throw new Error("Expected JSON-LD script in prerender template");
  }

  const data = JSON.parse(match[1]);
  const graph = data["@graph"];
  if (!Array.isArray(graph)) {
    throw new Error("Expected JSON-LD @graph in prerender template");
  }

  const webPage = graph.find((node) => node["@type"] === "WebPage");
  if (!webPage) {
    throw new Error("Expected JSON-LD WebPage node in prerender template");
  }

  webPage.url = route.canonical;
  webPage["@id"] = `${route.canonical}#webpage`;
  if (route.title) {
    webPage.name = route.title;
  }

  return html.replace(
    pattern,
    `<script type="application/ld+json">\n      ${JSON.stringify(data, null, 2).replace(/\n/g, "\n      ")}\n    </script>`,
  );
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
    next = applyJsonLdUrl(next, route);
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
    const outfile = path.join(distDir, route.outfile);
    fs.mkdirSync(path.dirname(outfile), { recursive: true });
    fs.writeFileSync(outfile, html);
    console.log(`Prerendered ${route.url} -> dist/${route.outfile}`);
  }
}

prerender().catch((error) => {
  console.error(error);
  process.exit(1);
});
