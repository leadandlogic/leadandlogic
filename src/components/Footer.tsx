import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div>
            <Link to="/" className="hover:opacity-80 transition-opacity">
              <img src="/logo.png" alt="Lead and Logic" className="h-8" />
            </Link>
            <p className="font-body text-sm text-muted-foreground mt-2">
              Thoughts on leadership, strategy, and intentional innovation.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-2">
            <span className="font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
              Explore
            </span>
            <Link to="/" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link>
            <Link to="/news-and-views" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">News & Views</Link>
            <Link to="/learning" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Learning</Link>
            <Link to="/the-shelf" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">The Shelf</Link>
            <Link to="/podcast" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Podcast</Link>
            <Link to="/about" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link>
          </div>

          {/* Info */}
          <div className="text-right md:text-right">
            <span className="font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground block mb-2">
              By Harish Gupta
            </span>
            <p className="font-body text-sm text-muted-foreground">
              Trusted Advisor to CxOs on AI and Digital Transformation
            </p>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center">
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} Lead and Logic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
