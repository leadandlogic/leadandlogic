import harishHeadshot from "@/assets/harish-headshot-clean.jpg.asset.json";
import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";

const expertise = [
  "Digital Transformation",
  "AI Strategy & Integration",
  "Business Growth Strategy",
  "Fortune 500 Advisory",
  "Operational Enhancement",
  "CXO Executive Coaching",
];

const differentiators = [
  {
    icon: "🏆",
    title: "Fortune 500 Trusted Advisor",
    description:
      "Consistently sought by the world's most demanding organizations to architect transformations that deliver measurable, board-level results.",
  },
  {
    icon: "🚀",
    title: "AI-First Growth Mindset",
    description:
      "A pioneer in embedding Artificial Intelligence into core business operations as a sustainable engine for competitive advantage.",
  },
  {
    icon: "🌐",
    title: "Cross-Industry Expertise",
    description:
      "Deep experience spanning Financial Services, Healthcare, Retail, Technology & Manufacturing — enabling uniquely holistic perspectives.",
  },
  {
    icon: "⚙️",
    title: "Operational Excellence",
    description:
      "Translating high-level vision into tangible operational frameworks that drive efficiency, reduce waste, and unlock new revenue streams.",
  },
  {
    icon: "🧠",
    title: "Analytical Rigor",
    description:
      "Data-driven decision frameworks married with creative problem-solving to ensure technology investments align with business objectives.",
  },
  {
    icon: "🤝",
    title: "Visionary Collaboration",
    description:
      "Eager to partner with leaders redefining their industries — bringing strategic clarity and implementation discipline to get there.",
  },
];

const pillars = [
  {
    num: "01",
    title: "Strategic Innovation",
    description:
      "Transforming emerging technologies into boardroom-ready growth strategies that create lasting competitive moats.",
  },
  {
    num: "02",
    title: "Digital Transformation",
    description:
      "End-to-end digital evolution — from culture and processes to infrastructure and AI-powered intelligence layers.",
  },
  {
    num: "03",
    title: "Analytical Precision",
    description:
      "Rigorous data analysis paired with business intuition to surface the decisions that truly matter.",
  },
  {
    num: "04",
    title: "Operational Excellence",
    description:
      "Building the systems, teams, and cultures that don't just perform — they consistently outperform.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      {/* Page Title */}
      <div className="text-center py-16 border-b border-border">
        <h1 className="font-display text-5xl md:text-6xl font-semibold text-foreground">
          About
        </h1>
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-[360px_1fr] gap-12 items-start">
          {/* Profile Card */}
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-lg">
              <img
                src={harishHeadshot.url}
                alt="Harish Gupta - Trusted Advisor to CxOs on AI and Digital Transformation"
                className="w-full aspect-[3/4] object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-primary/90 text-primary-foreground text-center py-2 font-body text-xs font-semibold uppercase tracking-[0.15em]">
                Trusted Advisor to CxOs on AI and Digital Transformation
              </div>
            </div>
            <div className="flex justify-center gap-8 font-display text-center">
              <div>
                <span className="block text-2xl font-bold text-primary">25+</span>
                <span className="text-xs font-body uppercase tracking-wider text-muted-foreground">Years</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-primary">F500</span>
                <span className="text-xs font-body uppercase tracking-wider text-muted-foreground">Clients</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-primary">AI</span>
                <span className="text-xs font-body uppercase tracking-wider text-muted-foreground">Pioneer</span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div>
                <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-primary block mb-2">
                  The Author
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground">
                  Harish Gupta
                </h2>
                <p className="font-body text-muted-foreground mt-2">
                  Trusted Advisor to CxOs on AI and Digital Transformation
                </p>
                <div className="w-16 h-0.5 bg-primary mt-4" />
              </div>
            </div>

            <p className="font-body text-lg font-medium text-foreground leading-relaxed">
              I help CXOs and executive teams turn technological complexity into their most powerful competitive advantage.
            </p>

            <p className="font-body text-muted-foreground leading-relaxed">
              With a remarkable 25-year career dedicated to propelling business growth through strategic technological innovation, I specialize in turning challenges into lucrative opportunities by aligning cutting-edge tech solutions with business strategy — enhancing both competitiveness and operational efficiency.
            </p>

            <p className="font-body text-muted-foreground leading-relaxed">
              Backed by a stellar track record of advising Fortune 500 companies, I thrive in environments that expect nothing short of excellence. My holistic approach fuses analytical rigor with creative problem-solving, guaranteeing that technology investments harmoniously propel business objectives.
            </p>

            {/* Expertise Grid */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {expertise.map((item) => (
                <div
                  key={item}
                  className="font-body text-sm text-foreground border-l-2 border-primary pl-3 py-1"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Quote */}
      <section className="bg-accent/30 py-16 md:py-20">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-primary block mb-6">
            Leadership Philosophy
          </span>
          <blockquote className="font-display text-2xl md:text-3xl italic leading-relaxed text-foreground">
            "Technology without strategy is just noise. Strategy without technology is just theory. The magic happens when both move in perfect harmony — and that is exactly what I dedicate my career to creating."
          </blockquote>
          <p className="font-body text-muted-foreground mt-6">— Harish Gupta</p>
        </div>
      </section>

      {/* What Sets Me Apart */}
      <section className="container mx-auto px-6 py-16 md:py-24">
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-16">
          What Sets Me Apart
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentiators.map((item) => (
            <div
              key={item.title}
              className="border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
            >
              <span className="text-3xl block mb-4">{item.icon}</span>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                {item.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Four Pillars */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-16">
            My Four Pillars of Leadership
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar) => (
              <div key={pillar.num} className="space-y-3">
                <span className="font-display text-4xl font-bold text-primary/30">
                  {pillar.num}
                </span>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent/30 py-16">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-4">
            Let's Redefine What's Possible Together
          </h3>
          <p className="font-body text-muted-foreground leading-relaxed">
            Whether navigating digital transformation, scaling with AI, or repositioning for the next decade — let's connect.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
