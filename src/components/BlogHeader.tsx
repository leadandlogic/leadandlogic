import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import UserMenu from "@/components/UserMenu";
import harishHeader from "@/assets/harish-headshot-clean.jpg.asset.json";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/news-and-views", label: "News & Views" },
  { to: "/learning", label: "Learning" },
  { to: "/podcast", label: "Podcast" },
  { to: "/the-shelf", label: "The Shelf" },
  { to: "/about", label: "About" },
];

const BlogHeader = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-border relative z-50">
      <div className="container mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo + Brand name — left */}
        <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-4 flex-shrink-0">
          <img src={harishHeader.url} alt="Harish Gupta" className="h-16 w-16 md:h-20 md:w-20 rounded-full object-cover border-2 border-primary/20" style={{ objectPosition: "50% 20%" }} />
          <h1 className="hidden md:block font-display text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            Lead <span className="bg-gradient-to-b from-yellow-300 via-yellow-500 to-yellow-700 bg-clip-text text-transparent drop-shadow-lg">&</span> Logic
          </h1>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 font-body text-sm tracking-wide">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={
                location.pathname === link.to
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground transition-colors"
              }
            >
              {link.label}
            </Link>
          ))}
          <UserMenu />
        </nav>

        {/* Mobile: brand name + toggle */}
        <div className="md:hidden flex items-center gap-3">
          <span className="font-display text-lg font-bold text-foreground">
            Lead <span className="bg-gradient-to-b from-yellow-300 via-yellow-500 to-yellow-700 bg-clip-text text-transparent drop-shadow-lg">&</span> Logic
          </span>
          <UserMenu />
          <button
            className="p-2 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-border bg-background absolute inset-x-0 top-full shadow-lg">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`font-body text-base py-3 px-2 rounded-md transition-colors ${
                  location.pathname === link.to
                    ? "text-foreground font-medium bg-accent/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/20"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default BlogHeader;
