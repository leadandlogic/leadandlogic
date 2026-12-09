// @vitest-environment node
import { describe, expect, it } from "vitest";
import { readFileSync, mkdtempSync, mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { parsePostShareFields, replaceShareHead, SITE_URL } from "../lib/shareMetadata";
import viteConfig from "../../vite.config";

describe("static share heads", () => {
  it("parses every blog's literal fields, including multiline excerpts", () => {
    const source = readFileSync("src/data/blogPosts.ts", "utf8");
    const posts = parsePostShareFields(source);
    expect(posts.length).toBe((source.match(/^    slug:/gm) ?? []).length);
    const weekly = posts.find((p) => p.slug === "weekly-ai-brief-2026-10-11")!;
    expect(weekly.slug).toBe("weekly-ai-brief-2026-10-11");
    expect(weekly.title).toBe("The Weekly AI Brief: Joule Goes to Work, GPT-6 Goes Wide");
    expect(posts.find((p) => p.slug === "value-before-agents-sap-value-first")?.excerpt).toContain("Measurable ROI is now the gate");
  });

  it("escapes editorial strings and preserves the normal app scripts", () => {
    const result = replaceShareHead('<html><head><title>old</title><meta property="og:title" content="old" /><link rel="canonical" href="/" /><script type="module" src="/assets/app.js"></script></head><body><div id="root"></div></body></html>', {
      title: 'AI & "Work" <today>', description: "Leader's view & more", url: `${SITE_URL}/blog/test`,
      image: `${SITE_URL}/og-image.jpg`, type: "article",
    });
    expect(result).toContain('content="AI &amp; &quot;Work&quot; &lt;today&gt;"');
    expect(result).toContain('content="Leader&#39;s view &amp; more"');
    expect(result.match(/property="og:title"/g)).toHaveLength(1);
    expect(result).toContain('<script type="module" src="/assets/app.js"></script>');
    expect(result).toContain('<div id="root"></div>');
  });

  it("writes all production route files with specific and fallback images", async () => {
    const output = mkdtempSync(path.join(tmpdir(), "share-heads-"));
    try {
      mkdirSync(path.join(output, "dist"));
      writeFileSync(path.join(output, "dist/index.html"), readFileSync("index.html", "utf8"));
      const config = typeof viteConfig === "function"
        ? await viteConfig({ command: "build", mode: "production", isSsrBuild: false, isPreview: false }) : viteConfig;
      const plugin = config.plugins?.flat().find((p) => p && typeof p === "object" && "name" in p && p.name === "prerender-share-heads");
      if (!plugin || typeof plugin !== "object" || !("configResolved" in plugin) || !("closeBundle" in plugin)) throw new Error("Share plugin missing");
      if (typeof plugin.configResolved !== "function" || typeof plugin.closeBundle !== "function") throw new Error("Share hooks missing");
      // Run the actual production hook against an isolated output directory.
      await (plugin.configResolved as Function)({ root: process.cwd(), build: { outDir: path.join(output, "dist") } });
      await (plugin.closeBundle as Function)();
      const html = readFileSync(path.join(output, "dist/blog/weekly-ai-brief-2026-10-11/index.html"), "utf8");
      expect(html).toContain('content="https://leadandlogic.blog/og/weekly-ai-brief-2026-10-11.jpg"');
      expect(html).toContain('content="https://leadandlogic.blog/blog/weekly-ai-brief-2026-10-11"');
      expect(html).toContain('property="og:type" content="article"');
      expect(html).not.toContain("lovable.dev");
      const fallback = readFileSync(path.join(output, "dist/blog/value-before-agents-sap-value-first/index.html"), "utf8");
      expect(fallback).toContain('property="og:image" content="https://leadandlogic.blog/og-image.jpg"');
      const news = readFileSync(path.join(output, "dist/news-and-views/index.html"), "utf8");
      expect(news).toContain('property="og:title" content="News &amp; Views — Lead &amp; Logic"');
      expect(news).toContain('property="og:url" content="https://leadandlogic.blog/news-and-views"');
      for (const post of parsePostShareFields(readFileSync("src/data/blogPosts.ts", "utf8"))) {
        expect(existsSync(path.join(output, `dist/blog/${post.slug}/index.html`))).toBe(true);
      }
    } finally { rmSync(output, { recursive: true, force: true }); }
  });

  it("preserves the supplied images byte for byte", () => {
    const digest = (file: string) => createHash("sha256").update(readFileSync(file)).digest("hex");
    expect(digest("public/og-image.jpg")).toBe("0a5af1c727bcaa3bad7e8442a0ceb27c92f56f0283b9df3689f6c70ff1ad4663");
    expect(digest("public/og/weekly-ai-brief-2026-10-11.jpg")).toBe("4e8c8f81e34d109bcfceae59c6f125a29ca60d89983953999798717538c91220");
  });
});