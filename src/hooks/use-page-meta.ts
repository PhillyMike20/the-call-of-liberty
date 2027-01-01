import { useEffect } from "react";
import { canonicalUrl } from "@/lib/site";

interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export function usePageMeta({ title, description, path }: PageMeta) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);

    const canonical = canonicalUrl(path);
    setMeta('link[rel="canonical"]', "href", canonical);
    setMeta('meta[property="og:url"]', "content", canonical);

    const jsonLd = document.querySelector('script[type="application/ld+json"]');
    if (jsonLd?.textContent) {
      try {
        const data = JSON.parse(jsonLd.textContent) as {
          "@graph"?: Array<Record<string, unknown>>;
        };
        const graph = data["@graph"];
        if (graph) {
          const webPage = graph.find((node) => node["@type"] === "WebPage");
          if (webPage) {
            webPage.url = canonical;
            webPage["@id"] = `${canonical}#webpage`;
          } else {
            graph.push({
              "@type": "WebPage",
              "@id": `${canonical}#webpage`,
              url: canonical,
            });
          }
          jsonLd.textContent = JSON.stringify(data);
        }
      } catch {
        // Keep the prerendered JSON-LD if it cannot be parsed.
      }
    }
  }, [title, description, path]);
}
