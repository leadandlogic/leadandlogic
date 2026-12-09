import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import bookWinningDigitalAge from "@/assets/book-winning-digital-age.jpg";
import bookYouCanWin from "@/assets/book-you-can-win.jpg";
import bookAnatomyOfPeace from "@/assets/book-anatomy-of-peace.jpg";
import bookCredibility from "@/assets/book-credibility.jpg";
import bookTopPerformer from "@/assets/book-top-performer.jpg";
import bookWhoMovedMyCheese from "@/assets/book-who-moved-my-cheese.jpg";
import innerLeadershipCover from "@/assets/inner-leadership-cover.jpg.asset.json";

interface Book {
  number: string;
  title: string;
  author: string;
  tags: string[];
  coverUrl: string;
  description: string;
  harishTake: string;
  amazonUrl: string;
  authoredByMe?: boolean;
  publishedMeta?: string;
  paperbackUrl?: string;
  kindleUrl?: string;
}

const books: Book[] = [
  {
    number: "01",
    title:
      "Inner Leadership A to Z: 26 Principles to Lead Yourself Before You Lead Others",
    author: "Harish Gupta",
    tags: ["Leadership", "Self-Leadership", "Daily Practice"],
    coverUrl: innerLeadershipCover.url,
    authoredByMe: true,
    publishedMeta:
      "Lead & Logic · October 2026 (Kindle October 20; paperback October 25) · 60 pages, 6×9 paperback · ISBN-13: 979-8982302717",
    description:
      "26 short principles from Awareness to Zenith, each with a story (many featuring my dog Chiku), The Trap, and a Micro-Practice. Read one letter a day for a 26-day inner audit.",
    harishTake:
      "I wrote this one, so I will be honest about what it is: the daily inner audit I wish I had run decades earlier. Each principle is short enough to read with your morning coffee, and the Micro-Practice is meant to be done, not just read. Start with Awareness, and give it 26 days.",
    amazonUrl: "https://www.amazon.com/dp/B0HNN4NZQM",
    paperbackUrl: "https://www.amazon.com/dp/B0HP75X6K5",
    kindleUrl: "https://www.amazon.com/dp/B0HNN4NZQM",
  },
  {
    number: "02",
    title: "Winning in the Digital Age",
    author: "Nitin Seth",
    tags: ["Digital", "Technology", "Leadership"],
    coverUrl: bookWinningDigitalAge,
    description:
      "Nitin Seth, a veteran corporate leader, provides a roadmap for navigating the shifts brought on by the digital revolution. The book goes beyond tools and trends — it addresses the mindset shift leaders must make to thrive in an era of disruption, rapid change, and algorithmic complexity.",
    harishTake:
      "Essential reading for any business leader navigating digital transformation. Seth speaks from deep experience — the insights feel earned, not theoretical.",
    amazonUrl: "https://www.amazon.in/s?k=Winning+in+the+Digital+Age+Nitin+Seth",
  },
  {
    number: "03",
    title: "The Anatomy of Peace",
    author: "The Arbinger Institute",
    tags: ["Conflict Resolution", "Leadership", "Relationships"],
    coverUrl: bookAnatomyOfPeace,
    description:
      "The Anatomy of Peace explores the roots of conflict — in families, organizations, and communities. Through a compelling narrative, the Arbinger Institute reveals how our own self-deceptions fuel the very problems we try to solve. The book shows that lasting peace begins not with changing others, but with transforming how we see them — moving from a heart at war to a heart at peace.",
    harishTake:
      "One of the most profound books I've read on human dynamics. It fundamentally changed how I approach disagreements — both at work and at home. A must-read for any leader serious about building trust.",
    amazonUrl: "https://www.amazon.com/s?k=Anatomy+of+Peace+Arbinger+Institute",
  },
  {
    number: "04",
    title: "You Can Win",
    author: "Shiv Khera",
    tags: ["Self-Help", "Mindset", "Success"],
    coverUrl: bookYouCanWin,
    description:
      "You Can Win is a transformative guide that reveals how attitude — not talent alone — is the foundation of lasting success. Shiv Khera shows that 85% of job success comes from well-developed people skills, and that a positive mindset turns thoughts into tangible results.",
    harishTake:
      "A timeless classic that resonates at every stage of your career. The principles here are universal — whether you are just starting out or leading an organisation. Clear, engaging, and genuinely motivating.",
    amazonUrl: "https://www.amazon.com/s?k=You+Can+Win+Shiv+Khera",
  },
  {
    number: "05",
    title: "Credibility",
    author: "James Kouzes & Barry Posner",
    tags: ["Leadership", "Trust", "Management"],
    coverUrl: bookCredibility,
    description:
      "Kouzes and Posner make a compelling case that credibility is the foundation of leadership. Drawing on extensive research, they reveal that people willingly follow leaders they find honest, forward-looking, inspiring, and competent. The book provides a practical framework for earning and sustaining the trust that drives organizational performance.",
    harishTake:
      "This book crystallizes what every leader intuitively knows but rarely articulates — without credibility, nothing else matters. The research is rigorous, and the actionable insights make it a reference I return to often.",
    amazonUrl: "https://www.amazon.com/s?k=Credibility+Kouzes+Posner",
  },
  {
    number: "06",
    title: "Top Performance",
    author: "Zig Ziglar",
    tags: ["Performance", "Motivation", "Leadership"],
    coverUrl: bookTopPerformer,
    description:
      "Zig Ziglar's classic guide reveals the qualities and habits that separate top performers from the rest. Drawing on decades of experience in motivational speaking and corporate training, Ziglar shows how the right attitude, goal-setting discipline, and people skills create a foundation for sustained excellence — in any role, at any level.",
    harishTake:
      "Ziglar's energy leaps off the page. This book is a reminder that performance isn't just about skills — it's about character, consistency, and genuinely caring about the people around you.",
    amazonUrl: "https://www.amazon.com/s?k=Top+Performance+Zig+Ziglar",
  },
  {
    number: "07",
    title: "Who Moved My Cheese?",
    author: "Spencer Johnson",
    tags: ["Change Management", "Mindset", "Self-Help"],
    coverUrl: bookWhoMovedMyCheese,
    description:
      "A deceptively simple parable about four characters in a maze looking for cheese — a metaphor for what we want in life. Spencer Johnson's classic reveals how we respond to change, why we resist it, and how embracing it early leads to less stress and more success. It's one of the best-selling business books of all time for a reason.",
    harishTake:
      "I've gifted this book more than any other. In fifteen minutes, it delivers a truth most leadership books take three hundred pages to reach: change is inevitable, but suffering is optional. Every professional going through a transition — career, organisational, or personal — needs this on their shelf.",
    amazonUrl: "https://www.amazon.com/s?k=Who+Moved+My+Cheese+Spencer+Johnson",
  },
];

const TheShelf = () => {
  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      <div className="text-center py-16 border-b border-border">
        <h1 className="font-display text-5xl md:text-6xl font-semibold text-foreground">
          The Shelf
        </h1>
        <p className="font-body text-muted-foreground mt-4 max-w-xl mx-auto">
          A handpicked collection of books that have shaped my thinking on
          leadership, business, and life. Each one earns its place on this shelf.
        </p>
      </div>

      <section className="container mx-auto px-6 py-16 md:py-24 max-w-4xl">
        <div className="space-y-16">
          {books.map((book) => (
            <article
              key={book.number}
              className="grid md:grid-cols-[140px_1fr] gap-8 items-start"
            >
              {/* Cover */}
              <div className="flex flex-col items-center gap-3">
                <img
                  src={book.coverUrl}
                  alt={book.title}
                  className="w-[120px] rounded shadow-md"
                />
                <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">
                  Book {book.number}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-foreground">
                    {book.title}
                  </h2>
                  <p className="font-body text-sm text-muted-foreground">
                    by {book.author}
                  </p>
                  {book.publishedMeta && (
                    <p className="font-body text-xs text-muted-foreground mt-1">
                      {book.publishedMeta}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {book.authoredByMe && (
                    <span className="font-body text-xs font-medium bg-primary text-primary-foreground px-2 py-1 rounded uppercase tracking-wide">
                      Authored by me
                    </span>
                  )}
                  {book.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-body text-xs bg-accent text-accent-foreground px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="font-body text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">What it's about:</strong>{" "}
                  {book.description}
                </p>

                <p className="font-body text-muted-foreground leading-relaxed border-l-2 border-primary pl-4 italic">
                  <strong className="text-foreground not-italic">
                    Harish's Take:
                  </strong>{" "}
                  {book.harishTake}
                </p>

                <div className="flex flex-wrap gap-3">
                  {book.paperbackUrl && (
                    <a
                      href={book.paperbackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block font-body text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded hover:opacity-90 transition-opacity"
                    >
                      Buy the Paperback ($4.99)
                    </a>
                  )}
                  {book.kindleUrl && (
                    <a
                      href={book.kindleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block font-body text-sm font-medium border border-primary text-primary px-4 py-2 rounded hover:bg-accent transition-colors"
                    >
                      Buy on Kindle ($2.99, free on Kindle Unlimited)
                    </a>
                  )}
                  {!book.paperbackUrl && !book.kindleUrl && (
                    <a
                      href={book.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block font-body text-sm font-medium text-primary hover:underline"
                    >
                      📦 Buy on Amazon →
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TheShelf;
