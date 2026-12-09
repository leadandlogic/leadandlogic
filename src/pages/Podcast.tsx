import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, Headphones, ExternalLink, Quote, ArrowRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import cioGenaiRoleAudio from "@/assets/cio-genai-role.mp3.asset.json";
import sideNoteAiWorkAudio from "@/assets/side-note-ai-impact-on-work.mp3.asset.json";
import innerLeadershipAtoZAudio from "@/assets/inner-leadership-a-to-z.mp3.asset.json";

interface Episode {
  id: number;
  title: string;
  slug?: string;
  description: string;
  audioSrc: string;
  date: string;
  duration: string;
  highlights?: string[];
  bookLinks?: { label: string; url: string }[];
}

const episodes: Episode[] = [
  {
    id: 4,
    title: "Side Note: What AI Is Actually Doing to Work",
    slug: "side-note-ai-impact-on-work",
    description:
      "AI isn't mainly deleting jobs — it's unbundling them. This side-note episode walks through what the labor-market evidence actually shows: transformation over mass unemployment, highest exposure in high-skilled white-collar work, task redesign inside firms, new roles around the AI stack, and the management choices that decide whether AI complements people or surveils them.",
    audioSrc: sideNoteAiWorkAudio.url,
    date: "November 2026",
    duration: "3:32",
    highlights: [
      "AI as a general-purpose technology that transforms jobs more than it deletes them",
      "Highest exposure in educated white-collar cognitive work; humans still lead on creativity, social intelligence, and judgment under uncertainty",
      "Labor evidence so far: not mass unemployment — distribution and inequality risk",
      "Task unbundling: AI takes routine slices; new roles (trainers, explainers, sustainers)",
      "Practical takeaway: redesign work around AI as a complement; treat inequality and surveillance as management choices",
    ],
    bookLinks: [
      { label: "Get the Paperback ($4.99)", url: "https://www.amazon.com/dp/B0HP75X6K5" },
      { label: "Get the Kindle Edition ($2.99)", url: "https://www.amazon.com/dp/B0HNN4NZQM" },
    ],
  },
  {
    id: 3,
    title: "Leading From Within: Inner Leadership A to Z",
    slug: "26-day-inner-leadership-challenge",
    description:
      "A 90-second listen on leading yourself before you lead others. We walk through the difference between outer and inner leadership, then the 26-day system from Inner Leadership A to Z: one principle per letter, each with a trap, a reflection and a simple practice. You'll hear three of them: A for Awareness (the three-layer scan), C for Calm in Chaos (a calm anchor) and O for Ownership (swap \"they made me feel\" for naming your own feelings and choices).",
    audioSrc: innerLeadershipAtoZAudio.url,
    date: "October 2026",
    duration: "1:32",
    highlights: [
      "Outer leadership vs. inner leadership: the internal state behind every visible action.",
      "The 26-day system: one principle per letter, each with a trap, a reflection and a practice.",
      "A for Awareness: the three-layer scan of body, emotions and thoughts.",
      "C for Calm in Chaos: don't decide from fear; set a calm anchor like a 4-4-6 breath.",
      "O for Ownership: swap 'they made me feel' for naming your own feelings and choices.",
    ],
    bookLinks: [
      { label: "Get the Paperback ($4.99)", url: "https://www.amazon.com/dp/B0HP75X6K5" },
      { label: "Get the Kindle Edition ($2.99)", url: "https://www.amazon.com/dp/B0HNN4NZQM" },
    ],
  },
  {
    id: 2,
    title: "The CIO's Crucial Role in Navigating the Generative AI Landscape",
    slug: "cio-role-generative-ai-landscape",
    description:
      "Generative AI is rewriting how enterprises operate — and the CIO sits at the centre of that shift. In this narrated essay, Harish Gupta unpacks the three things every CIO must get right now: build a clear GenAI strategy tied to business outcomes, empower the workforce beyond simple productivity gains, and proactively manage the new risks around data, bias, and ethics. A short, focused listen for leaders being asked to turn GenAI hype into operating reality.",
    audioSrc: cioGenaiRoleAudio.url,
    date: "June 2026",
    duration: "",
    highlights: [
      "Why GenAI is a strategic shift, not just another IT upgrade.",
      "How to build a GenAI strategy aligned to real business outcomes.",
      "Empowering and transforming the workforce — beyond productivity.",
      "Proactively managing data, bias, and ethics risks before they become incidents.",
      "The CIO as the strategic partner turning GenAI hype into operating reality.",
    ],
  },
  {
    id: 1,
    title: "The New Economics of Intelligence: AI as a Strategic Asset",
    description:
      "In his blog post, Harish Gupta argues that artificial intelligence should be viewed as a strategic asset rather than a mere IT expense because raw cognitive power has become a cheap, accessible commodity. He emphasizes that the economic cost of intelligence has collapsed, allowing businesses to subscribe to high-level reasoning and analysis that previously required expensive human teams. By adopting an augmentation mindset, leaders can use AI to handle routine cognitive tasks, thereby freeing employees to focus on human-centric value like empathy and high-level judgment. Gupta warns that treating AI as a simple tool is a mistake; instead, it must be integrated into the business strategy to fundamentally change a company's unit economics and productivity. Ultimately, the text suggests that the future of work belongs to those who effectively buy intelligence to multiply their own capabilities and organizational output.",
    audioSrc: "/podcasts/episode-1.m4a",
    date: "April 2026",
    duration: "",
  },
];

const formatTime = (seconds: number) => {
  if (!seconds || isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

const AudioPlayer = ({ src }: { src: string }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => setDuration(audio.duration);
    const onEnd = () => setPlaying(false);
    const onErr = () => setError(true);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("error", onErr);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("error", onErr);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) audio.pause();
    else audio.play();
    setPlaying(!playing);
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Number(e.target.value);
    setCurrentTime(audio.currentTime);
  };

  const skip = (delta: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + delta));
  };

  return (
    <div className="rounded-2xl bg-card border border-border p-6 md:p-8 shadow-sm">
      <audio ref={audioRef} src={src} preload="metadata" muted={muted} />

      {error ? (
        <p className="text-sm text-muted-foreground text-center py-4">
          Audio file not found. Please upload <code className="text-primary">{src}</code> to the public folder.
        </p>
      ) : (
        <>
          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mb-6">
            <button onClick={() => skip(-15)} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Rewind 15s">
              <SkipBack className="w-5 h-5" />
            </button>

            <button
              onClick={toggle}
              className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors shadow-lg"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </button>

            <button onClick={() => skip(15)} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Forward 15s">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs text-muted-foreground font-mono w-10 text-right">{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              value={currentTime}
              onChange={seek}
              className="flex-1 h-1.5 accent-primary cursor-pointer"
            />
            <span className="text-xs text-muted-foreground font-mono w-10">{formatTime(duration)}</span>
          </div>

          {/* Volume */}
          <div className="flex justify-end">
            <button onClick={() => setMuted(!muted)} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Toggle mute">
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

const Podcast = () => {
  const episode = episodes[0];
  const previousEpisodes = episodes.slice(1);

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      <main className="container mx-auto px-6 py-12 max-w-5xl">
        {/* Page heading */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Play className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-medium text-primary bg-primary/5 px-3 py-1 rounded-full uppercase tracking-wider">
              Featured Episode
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight mb-3">
            {episode.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            By <span className="text-foreground font-medium">Harish Gupta</span> · {episode.date}
          </p>
        </div>

        {/* Audio Player */}
        <div className="mb-10">
          <AudioPlayer src={episode.audioSrc} />
        </div>

        {/* Show Notes */}
        <section>
          <h2 className="font-display text-xl font-semibold text-foreground mb-4">Show Notes</h2>
          <div className="prose prose-stone dark:prose-invert max-w-none">
            <p className="text-muted-foreground leading-relaxed">{episode.description}</p>

            {episode.highlights && episode.highlights.length > 0 && (
              <>
                <h3 className="font-display text-lg font-semibold text-foreground mt-8 mb-3">What you'll hear</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {episode.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </>
            )}

            {episode.bookLinks && episode.bookLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {episode.bookLinks.map((link, i) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      i === 0
                        ? "inline-flex items-center rounded-md bg-primary px-5 py-3 font-body text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                        : "inline-flex items-center rounded-md border-2 border-primary px-5 py-3 font-body text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
                    }
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}

            {episode.slug && (
              <p className="mt-6">
                <Link
                  to={`/blog/${episode.slug}`}
                  className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                >
                  Read the full essay <ArrowRight className="w-4 h-4" />
                </Link>
              </p>
            )}
          </div>
        </section>

        {/* Previous Episodes */}
        {previousEpisodes.length > 0 && (
          <section className="pt-16 mt-16 border-t border-border">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-1 bg-primary rounded-full" />
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
                Previous Episodes
              </h2>
            </div>
            <div className="space-y-6">
              {previousEpisodes.map((ep) => (
                <article key={ep.id} className="rounded-2xl border border-border p-6 md:p-8 bg-card">
                  <div className="flex items-center gap-2 mb-3">
                    <Headphones className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{ep.date}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">{ep.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                    {ep.description}
                  </p>
                  <AudioPlayer src={ep.audioSrc} />
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Podcasts Worth Your Commute */}
        <section className="pt-16 mt-16 border-t border-border">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-1 bg-primary rounded-full" />
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
              Podcasts Worth Your Commute
            </h2>
          </div>
          <p className="text-muted-foreground mb-10 ml-16 max-w-2xl">
            Hand-picked episodes and shows on leadership, AI, strategy, and transformation — perfect for learning on the go.
          </p>


          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: "The AI-Driven Leader",
                host: "Geoff Woods",
                topic: "AI & Leadership",
                description: "Learn the CRIT framework — Context, Role, Interview, Task — and why most leaders are using AI wrong. Essential for CXOs navigating the AI revolution.",
                harishTake: "I've seen too many boardrooms treat AI as a tool for the IT team. Geoff nails it — if you're a leader and you're not rethinking how you prompt, decide, and delegate with AI, you're already behind. This podcast changed how I frame AI conversations with my CXO clients.",
                url: "https://podcasts.apple.com/us/podcast/the-leadership-podcast/id1124942958",
                color: "from-blue-900/80 to-stone-900/90",
              },
              {
                title: "Innovating Leadership",
                host: "Maureen Metcalf",
                topic: "Leadership Trends 2026",
                description: "The end of command-and-control — AI fluency is now a core leadership capability. Conversations with global thought leaders on resilient organizations.",
                harishTake: "Command-and-control is dead — I've watched entire transformation programs fail because leaders couldn't let go. Maureen's conversations remind me why the best leaders I've worked with lead through trust, not authority. If you're still managing by control, start here.",
                url: "https://innovativeleadershipinstitute.com/podcast/",
                color: "from-violet-900/80 to-stone-900/90",
              },
              {
                title: "WorkLife with Adam Grant",
                host: "Adam Grant",
                topic: "Diverse Teams & Culture",
                description: "How to build psychologically safe, high-performing diverse teams — from team dynamics and inclusion to creative collaboration across cultures.",
                harishTake: "Managing diverse teams across India, the US, and Europe taught me one thing: psychological safety isn't a buzzword — it's the difference between a team that ships and a team that hides. Adam Grant articulates what I've learned the hard way over two decades.",
                url: "https://www.ted.com/podcasts/worklife",
                color: "from-teal-900/80 to-stone-900/90",
              },
              {
                title: "The Knowledge Project",
                host: "Shane Parrish",
                topic: "Servant Leadership",
                description: "Mental models and servant leadership wisdom — putting your people first, making better decisions, and leading with humility and empathy.",
                harishTake: "Servant leadership isn't soft — it's the hardest leadership style to master. Shane's guests consistently reinforce what I tell every leader I mentor: your team's growth IS your KPI. The episode on decision-making under uncertainty is one I've replayed three times.",
                url: "https://fs.blog/knowledge-project-podcast/",
                color: "from-amber-900/80 to-stone-900/90",
              },
              {
                title: "Lex Fridman Podcast",
                host: "Lex Fridman",
                topic: "AI & Technology",
                description: "Deep conversations with AI pioneers on agentic AI, AGI, robotics, and the future of technology — the conversations shaping 2026 and beyond.",
                harishTake: "When I need to understand where AI is actually headed — not the hype, but the engineering reality — Lex is where I go. His conversations with researchers like Yann LeCun and Demis Hassabis have shaped how I advise enterprises on their AI strategy. This is homework for any tech leader.",
                url: "https://lexfridman.com/podcast/",
                color: "from-stone-800/80 to-stone-900/90",
              },
              {
                title: "HBR IdeaCast",
                host: "Harvard Business Review",
                topic: "Strategy & Management",
                description: "Weekly insights on leading diverse global teams, navigating AI disruption, and building inclusive organizations that outperform.",
                harishTake: "HBR IdeaCast is my Monday morning ritual. In 30 minutes, I get the frameworks I wish I'd had earlier in my career. Their episodes on inclusive leadership directly influenced how I restructured advisory engagements for global clients with multi-geography teams.",
                url: "https://hbr.org/2018/01/podcast-ideacast",
                color: "from-red-900/80 to-stone-900/90",
              },
              {
                title: "LeaderSHOP",
                host: "Jeetu Patel & guests",
                topic: "AI Era Leadership",
                description: "Cisco's Jeetu Patel on clarity, courage, and competing in the AI era — real talk on platform shifts and leading through massive transformation.",
                harishTake: "Jeetu's clarity on platform shifts mirrors what I see in the SAP ecosystem — the leaders who win aren't the ones with the best tech, they're the ones with the courage to bet on transformation before the ROI is obvious. This podcast is for leaders who build, not wait.",
                url: "https://podcast.leadershop.net/",
                color: "from-cyan-900/80 to-stone-900/90",
              },
              {
                title: "Exponential View",
                host: "Azeem Azhar",
                topic: "Digital Transformation",
                description: "The exponential forces reshaping business — agentic AI, GenAI platforms, climate tech, and what it means for leaders navigating 2026.",
                harishTake: "Azeem thinks in systems, and so do I. His framing of exponential gaps — where technology outpaces institutions — is exactly the tension I navigate with clients daily. If you're leading a digital transformation and not listening to this, you're flying blind.",
                url: "https://www.exponentialview.co/podcast",
                color: "from-orange-900/80 to-stone-900/90",
              },
              {
                title: "Masters of Scale",
                host: "Reid Hoffman",
                topic: "Innovation & Growth",
                description: "How companies scale from zero to a gazillion — Reid Hoffman's conversations with founders on AI-first strategies and bold leadership moves.",
                harishTake: "Reid's storytelling makes scaling feel intuitive, but the real value is in the counterintuitive lessons. His episode on 'doing things that don't scale' changed how I advise startups and enterprises alike — sometimes the best strategy is the one that doesn't look efficient.",
                url: "https://mastersofscale.com/",
                color: "from-emerald-900/80 to-stone-900/90",
              },
            ].map((podcast) => (
              <a
                key={podcast.title}
                href={podcast.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${podcast.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative p-6 flex flex-col h-full min-h-[320px]">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-primary/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                        <Headphones className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-xs font-medium text-primary/80 group-hover:text-white/70 bg-primary/5 group-hover:bg-white/10 px-2.5 py-1 rounded-full transition-colors">
                        {podcast.topic}
                      </span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-white/60 opacity-0 group-hover:opacity-100 transition-all" />
                  </div>

                  <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-white transition-colors mb-1">
                    {podcast.title}
                  </h3>
                  <p className="text-sm text-muted-foreground group-hover:text-white/60 mb-3 transition-colors">
                    by {podcast.host}
                  </p>

                  <div className="mt-1 mb-3 flex gap-2 flex-1">
                    <Quote className="w-4 h-4 text-primary/40 group-hover:text-white/30 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground/70 group-hover:text-white/50 leading-relaxed italic">
                      {podcast.harishTake}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center gap-2 text-primary group-hover:text-white text-sm font-medium transition-colors">
                    <Play className="w-4 h-4" />
                    <span>Listen now</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Podcast;
