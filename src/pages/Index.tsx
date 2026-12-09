import harishHeadshot from "@/assets/harish-headshot-clean.jpg.asset.json";
import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import BookPromo from "@/components/BookPromo";
import { blogPosts } from "@/data/blogPosts";
import { getWeeklyQuote } from "@/lib/weeklyQuote";
import { newsArticles, leadershipQuotes } from "./NewsAndViews";
import { Link } from "react-router-dom";
import { TrendingUp, Bookmark, Flame, ArrowUpRight, Quote } from "lucide-react";
import harishCasual from "@/assets/harish-formal-bench.jpg";
import harishPortrait from "@/assets/harish-portrait-tux.png";

const Index = () => {
  const [featured] = blogPosts;
  const trending = blogPosts.slice(0, 4);
  const editorial = blogPosts.slice(4);
  const weeklyQuote = getWeeklyQuote(leadershipQuotes);

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      <main className="container mx-auto px-6">
        {/* Author tagline */}
        <div className="pt-8 pb-4 flex items-center justify-center gap-3">
          <p className="font-body text-sm tracking-widest uppercase text-muted-foreground">
            <span className="text-foreground font-semibold">Harish Gupta</span> · Trusted Advisor to CxOs on AI and Digital Transformation
          </p>
        </div>


        {/* Hero — full-bleed featured post */}
        <section className="py-8">
          <BlogCard {...featured} featured />
        </section>

        <BookPromo />


        {/* Leadership Voice of the Week */}
        <section className="py-10">
          <div className="relative bg-gradient-to-br from-primary/5 via-accent/30 to-primary/5 border-y-2 border-primary/30 px-6 md:px-12 py-10 md:py-14">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-px bg-primary" />
              <span className="font-body text-xs font-bold uppercase tracking-widest text-primary">
                Leadership Voice of the Week
              </span>
              <div className="w-10 h-px bg-primary" />
            </div>

            <div className="max-w-4xl mx-auto text-center">
              <Quote className="w-10 h-10 text-primary/40 mx-auto mb-4" />
              <blockquote className="font-display text-2xl md:text-3xl lg:text-4xl font-medium leading-snug text-foreground mb-6">
                &ldquo;{weeklyQuote.quote}&rdquo;
              </blockquote>
              <div className="flex items-center justify-center gap-3 mt-6">
                <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center text-primary font-display font-bold text-lg">
                  {weeklyQuote.author.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="font-body text-sm font-semibold text-foreground">{weeklyQuote.author}</p>
                  <p className="font-body text-xs text-muted-foreground">{weeklyQuote.role}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main grid: content + WSJ-style sidebar */}
        <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-10 lg:gap-12 py-4">
          {/* Main column */}
          <div className="min-w-0">
            <section className="py-6">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-1 bg-primary rounded-full" />
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
                  Trending
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {trending.map((post) => (
                  <BlogCard key={post.slug} {...post} compact />
                ))}
              </div>
            </section>

            {editorial.length > 0 && (
              <section className="py-10 border-t border-border">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-1 bg-primary rounded-full" />
                  <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
                    Editorial Picks
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  {editorial.map((post) => (
                    <BlogCard key={post.slug} {...post} />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* WSJ-style Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start space-y-8 py-6">
            <div className="border-t-2 border-foreground pt-4">
              <div className="flex items-center gap-2 mb-4">
                <Flame className="w-4 h-4 text-primary" />
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                  What's News
                </h3>
              </div>
              <ul className="space-y-4">
                {newsArticles.slice(0, 5).map((article, idx) => (
                  <li key={article.title} className="flex gap-3 group">
                    <span className="font-display text-2xl font-bold text-primary leading-none w-6 flex-shrink-0">
                      {idx + 1}
                    </span>
                    <Link
                      to="/news-and-views"
                      className="font-body text-sm leading-snug text-foreground group-hover:text-primary transition-colors border-b border-border/60 pb-4 -mt-0.5 block"
                    >
                      {article.title}
                      <span className="block text-[0.65rem] uppercase tracking-widest text-muted-foreground mt-1 font-semibold">
                        {article.source}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/news-and-views"
                className="inline-flex items-center gap-1 mt-2 text-xs font-semibold uppercase tracking-wider text-primary hover:gap-2 transition-all"
              >
                See all news <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="border-t-2 border-foreground pt-4">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-primary" />
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                  Topics in Focus
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {Array.from(new Set(blogPosts.map((p) => p.category))).slice(0, 10).map((cat) => (
                  <span
                    key={cat}
                    className="text-xs font-body uppercase tracking-wide px-3 py-1.5 border border-border bg-muted/40 text-foreground rounded-sm hover:bg-primary/10 hover:border-primary/40 hover:text-primary transition-colors cursor-default"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t-2 border-foreground pt-4">
              <div className="flex items-center gap-2 mb-4">
                <Bookmark className="w-4 h-4 text-primary" />
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                  Editor's Pick
                </h3>
              </div>
              {(() => {
                const pick = blogPosts[1] ?? blogPosts[0];
                return (
                  <Link to={`/blog/${pick.slug}`} className="group block">
                    <div className="aspect-[16/10] overflow-hidden mb-3 rounded-sm">
                      <img
                        src={pick.image}
                        alt={pick.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="text-[0.65rem] uppercase tracking-widest text-primary font-semibold mb-2">
                      {pick.category}
                    </p>
                    <h4 className="font-display text-base font-semibold leading-tight text-foreground group-hover:text-primary transition-colors mb-2">
                      {pick.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {pick.excerpt}
                    </p>
                  </Link>
                );
              })()}
            </div>

            <div className="border-t-2 border-foreground pt-4">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={harishHeadshot.url}
                  alt="Harish Gupta"
                  loading="lazy"
                  className="w-11 h-11 rounded-full object-cover object-top border border-border"
                />
                <h3 className="font-display text-lg font-bold uppercase tracking-wider text-foreground">
                  From the Author
                </h3>
              </div>
              <p className="font-display italic text-sm text-foreground leading-relaxed mb-3">
                "AI is no longer a tool for the IT team. It is the operating system for how modern enterprises think, decide, and compete."
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-primary hover:gap-2 transition-all"
              >
                Read more <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </aside>
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default Index;
