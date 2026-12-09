import { Link } from "react-router-dom";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
  compact?: boolean;
}

const BlogCard = ({ slug, title, excerpt, date, category, image, featured, compact }: BlogCardProps) => {
  // Full-bleed hero card (like 20five hero)
  if (featured) {
    return (
      <Link to={`/blog/${slug}`} className="group block relative">
        <article className="relative overflow-hidden rounded-xl h-[500px] md:h-[560px]">
          <img
            src={image}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <span className="inline-block text-xs font-body font-semibold uppercase tracking-[0.2em] text-primary-foreground bg-primary px-3 py-1 rounded mb-4">
              {category}
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight text-primary-foreground mb-3 max-w-2xl">
              {title}
            </h2>
            <p className="font-body text-primary-foreground/80 text-base md:text-lg leading-relaxed line-clamp-2 max-w-xl mb-3">
              {excerpt}
            </p>
            <time className="font-body text-sm text-primary-foreground/60 uppercase tracking-wider">{date}</time>
          </div>
        </article>
      </Link>
    );
  }

  // Compact horizontal card (for trending row)
  if (compact) {
    return (
      <Link to={`/blog/${slug}`} className="group block">
        <article className="flex gap-4 items-start">
          <div className="overflow-hidden rounded-lg shrink-0 w-[100px] h-[100px]">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="space-y-1 min-w-0">
            <span className="text-xs font-body font-semibold uppercase tracking-[0.15em] text-primary">
              {category}
            </span>
            <h4 className="font-display text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-3">
              {title}
            </h4>
            <time className="block font-body text-xs text-muted-foreground">{date}</time>
          </div>
        </article>
      </Link>
    );
  }

  // Standard card
  return (
    <Link to={`/blog/${slug}`} className="group block">
      <article className="space-y-4">
        <div className="overflow-hidden rounded-lg">
          <img
            src={image}
            alt={title}
            className="w-full h-[240px] object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-primary">
          {category}
        </span>
        <h3 className="font-display text-xl font-semibold leading-snug text-foreground group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <p className="font-body text-muted-foreground leading-relaxed line-clamp-2 text-sm">
          {excerpt}
        </p>
        <time className="block font-body text-sm text-muted-foreground">{date}</time>
      </article>
    </Link>
  );
};

export default BlogCard;
