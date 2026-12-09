import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { Plugin } from "vite";
import { parsePostShareFields, replaceShareHead, SITE_URL, SITE_DESCRIPTION } from "./src/lib/shareMetadata";
import { componentTagger } from "lovable-tagger";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";

// https://vitejs.dev/config/
function prerenderShareHeads(): Plugin {
  let root = "";
  let outDir = "";
  return {
    name: "prerender-share-heads",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(path.join(outDir, "index.html"), "utf8");
      const posts = parsePostShareFields(readFileSync(path.join(root, "src/data/blogPosts.ts"), "utf8"));
      const writePage = (route: string, html: string) => {
        const folder = path.join(outDir, route);
        mkdirSync(folder, { recursive: true });
        writeFileSync(path.join(folder, "index.html"), html);
      };
      for (const post of posts) {
        const image = existsSync(path.join(root, "public/og", `${post.slug}.jpg`))
          ? `${SITE_URL}/og/${post.slug}.jpg` : `${SITE_URL}/og-image.jpg`;
        writePage(`blog/${post.slug}`, replaceShareHead(template, {
          title: post.title, description: post.excerpt, url: `${SITE_URL}/blog/${post.slug}`,
          type: "article", image,
        }));
      }
      writePage("news-and-views", replaceShareHead(template, {
        title: "News & Views — Lead & Logic", description: SITE_DESCRIPTION,
        url: `${SITE_URL}/news-and-views`, type: "website", image: `${SITE_URL}/og-image.jpg`,
      }));
    },
  };
}

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mcpPlugin(), mode === "production" && prerenderShareHeads(), mode === "development" && componentTagger()].filter(Boolean),

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
