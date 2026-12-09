export const SITE_URL = "https://leadandlogic.blog";
export const SITE_TITLE = "Lead & Logic — Leadership, AI & Strategic Innovation by Harish Gupta";
export const SITE_DESCRIPTION = "CXO advisory insights on leadership, agentic AI, digital transformation, and strategic innovation by Harish Gupta.";

export interface SharePage {
  title: string;
  description: string;
  url: string;
  image: string;
  type: "website" | "article";
  imageAlt?: string;
}

export function shareTags(page: SharePage) {
  return [
    { property: "og:site_name", content: "Lead & Logic" },
    { property: "og:title", content: page.title },
    { property: "og:description", content: page.description },
    { property: "og:type", content: page.type },
    { property: "og:url", content: page.url },
    { property: "og:image", content: page.image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: page.imageAlt ?? page.title },
    { name: "description", content: page.description },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: page.title },
    { name: "twitter:description", content: page.description },
    { name: "twitter:image", content: page.image },
  ];
}

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] ?? char);
}

export function replaceShareHead(html: string, page: SharePage) {
  return html.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i, (head) => {
    const clean = head
      .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
      .replace(/<meta\b[^>]*>/gi, (tag) =>
        /(?:name|property)\s*=\s*["'](?:description|og:[^"']*|twitter:[^"']*)["']/i.test(tag) ? "" : tag)
      .replace(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/gi, "");
    const tags = shareTags(page).map((tag) => {
      const attr = "property" in tag ? `property="${tag.property}"` : `name="${tag.name}"`;
      return `    <meta ${attr} content="${escapeHtml(tag.content)}" />`;
    });
    return clean.replace(/<\/head>/i, [
      `    <title>${escapeHtml(page.title)}</title>`,
      `    <link rel="canonical" href="${escapeHtml(page.url)}" />`,
      ...tags, "  </head>",
    ].join("\n"));
  });
}

// Read only literal editorial fields, never execute the asset-importing module.
export function parsePostShareFields(source: string) {
  const records = source.split(/(?=^\s{4}slug:\s*)/m).slice(1);
  return records.map((record) => {
    const read = (key: string) => {
      const literal = record.match(new RegExp(`^\\s{4}${key}:\\s*("(?:[^"\\\\]|\\\\.)*")`, "m"))?.[1];
      if (!literal) throw new Error(`Missing literal blog ${key}`);
      return JSON.parse(literal) as string;
    };
    const slug = read("slug");
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid blog slug: ${slug}`);
    return { slug, title: read("title"), excerpt: read("excerpt") };
  });
}