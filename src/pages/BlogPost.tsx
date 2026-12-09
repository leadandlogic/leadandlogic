import { useParams, Link } from "react-router-dom";
import { blogPosts } from "@/data/blogPosts";
import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import Comments from "@/components/Comments";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { shareTags, SITE_URL } from "@/lib/shareMetadata";

const postShareImages = import.meta.glob("/public/og/*.jpg", { eager: true, query: "?url", import: "default" });

const BlogPost = () => {
  const { slug } = useParams();
  const postIndex = blogPosts.findIndex((p) => p.slug === slug);
  const post = postIndex !== -1 ? blogPosts[postIndex] : null;

  useEffect(() => {
    if (!post) return;
    const originalTitle = document.title;
    document.title = post.title;
    const image = `/public/og/${post.slug}.jpg` in postShareImages
      ? `${SITE_URL}/og/${post.slug}.jpg` : `${SITE_URL}/og-image.jpg`;
    const restore: (() => void)[] = [];
    for (const tag of shareTags({ title: post.title, description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`, type: "article", image })) {
      const attr = "property" in tag ? "property" : "name";
      const key = "property" in tag ? tag.property : tag.name;
      const existing = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      const element = existing ?? document.createElement("meta");
      const previous = element.getAttribute("content");
      element.setAttribute(attr, key ?? "");
      element.content = tag.content;
      if (!existing) document.head.appendChild(element);
      restore.push(() => {
        if (!existing) element.remove();
        else if (previous === null) element.removeAttribute("content");
        else element.content = previous;
      });
    }
    const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const canonical = existing ?? document.createElement("link");
    const previous = canonical.getAttribute("href");
    canonical.rel = "canonical";
    canonical.href = `${SITE_URL}/blog/${post.slug}`;
    if (!existing) document.head.appendChild(canonical);
    return () => {
      document.title = originalTitle;
      restore.forEach((undo) => undo());
      if (!existing) canonical.remove();
      else if (previous === null) canonical.removeAttribute("href");
      else canonical.setAttribute("href", previous);
    };
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="font-display text-4xl text-foreground">Post not found</h1>
          <Link to="/" className="inline-block mt-6 text-primary font-body hover:underline">
            Back to blog
          </Link>
        </div>
      </div>
    );
  }

  // Get related posts (same category, excluding current; fallback to recent)
  const related = blogPosts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => (a.category === post.category ? -1 : 1))
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      <article className="container mx-auto px-6 py-12 max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all posts
        </Link>

        <span className="block text-xs font-body font-semibold uppercase tracking-[0.2em] text-primary mb-4">
          {post.category}
        </span>

        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-foreground mb-6">
          {post.title}
        </h1>

        <div className="flex items-center gap-3 mb-10">
          <img
            src="/harish-portrait.jpg"
            alt="Harish Gupta"
            loading="lazy"
            className="w-10 h-10 rounded-full object-cover object-top border border-border"
          />
          <div>
            <span className="block font-body text-sm font-semibold text-foreground">Harish Gupta</span>
            <time className="block font-body text-sm text-muted-foreground">{post.date}</time>
          </div>
        </div>

        <div
          className={`overflow-hidden rounded-lg mb-12${
            post.imageFit === "contain" ? " bg-muted/40" : ""
          }`}
        >
          <img
            src={post.image}
            alt={post.imageAlt ?? post.title}
            className={
              post.imageFit === "contain"
                ? "w-full h-auto object-contain"
                : "w-full h-[400px] object-cover object-top"
            }
          />
        </div>

        <div
          className="blog-prose"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <Comments slug={post.slug} />
      </article>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="border-t border-border">
          <div className="container mx-auto px-6 py-16 max-w-5xl">
            <div className="flex items-center gap-4 mb-12">
              <div className="h-px flex-1 bg-border" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Keep Reading
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="grid md:grid-cols-2 gap-10">
              {related.map((r) => (
                <BlogCard key={r.slug} {...r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default BlogPost;
