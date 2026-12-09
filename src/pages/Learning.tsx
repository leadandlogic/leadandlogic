import { useState } from "react";
import { BookOpen, Users, Brain, Cpu, ArrowRight, Clock, BarChart3, Target, Lightbulb, Zap, ExternalLink } from "lucide-react";
import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import learningLeadership from "@/assets/learning-leadership.jpg";
import learningManagement from "@/assets/learning-management.jpg";
import learningTeambuilding from "@/assets/learning-teambuilding.jpg";
import learningAi from "@/assets/learning-ai.jpg";
import learningDigital from "@/assets/learning-digital.jpg";

interface LearningLesson {
  text: string;
  url?: string;
}

interface LearningModule {
  title: string;
  description: string;
  duration: string;
  level: string;
  courseUrl: string;
  courseSource: string;
  lessons: LearningLesson[];
  keyTakeaways: string[];
}

interface LearningTopic {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  color: string;
  modules: LearningModule[];
  recommendedReading: { title: string; author: string; url: string }[];
}

const learningTopics: LearningTopic[] = [
  {
    id: "leadership",
    title: "Leadership",
    subtitle: "Lead with Purpose, Inspire with Authenticity",
    description:
      "True leadership isn't about titles or authority — it's about influence, empathy, and the courage to make hard decisions. This track explores the human side of leadership, from emotional intelligence to strategic vision, preparing you to lead in uncertainty and inspire teams toward a shared purpose.",
    image: learningLeadership,
    icon: <Target className="w-6 h-6" />,
    color: "bg-primary/10 text-primary",
    modules: [
      {
        title: "The Foundations of Authentic Leadership",
        description: "Understand what separates managers from leaders. Explore leadership styles, self-awareness, and the role of values in guiding decisions.",
        duration: "4 hours",
        level: "Foundation",
        courseUrl: "https://www.udemy.com/course/authentic-leadership-practices-and-examples/",
        courseSource: "Udemy",
        lessons: [
          { text: "Defining leadership beyond hierarchy", url: "https://www.linkedin.com/learning/leadership-foundations-2022" },
          { text: "The 5 levels of leadership (John Maxwell framework)", url: "https://www.udemy.com/course/the-5-levels-of-leadership/" },
          { text: "Self-assessment: Discovering your leadership style", url: "https://www.linkedin.com/learning/discovering-your-leadership-style" },
          { text: "Leading with values: Building your leadership compass", url: "https://www.coursera.org/learn/leadership-identity" },
          { text: "Case study: Satya Nadella's cultural transformation at Microsoft", url: "https://hbr.org/2023/01/satya-nadellas-transformation-of-microsoft" },
        ],
        keyTakeaways: [
          "Identify your natural leadership style and blind spots",
          "Build a personal leadership philosophy",
          "Understand the difference between authority and influence",
        ],
      },
      {
        title: "Emotional Intelligence for Leaders",
        description: "Master the four pillars of EI — self-awareness, self-regulation, empathy, and social skills — to build trust and navigate complex interpersonal dynamics.",
        duration: "3 hours",
        level: "Intermediate",
        courseUrl: "https://www.linkedin.com/learning/leading-with-emotional-intelligence-19884915",
        courseSource: "LinkedIn Learning",
        lessons: [
          { text: "The neuroscience of emotional intelligence", url: "https://www.coursera.org/learn/emotional-intelligence-leadership" },
          { text: "Self-awareness: Reading your own emotional patterns", url: "https://www.linkedin.com/learning/developing-self-awareness" },
          { text: "Self-regulation: Managing reactions under pressure", url: "https://www.udemy.com/course/emotional-intelligence-eq-practitioner-certification/" },
          { text: "Empathy in action: Understanding what others need", url: "https://www.linkedin.com/learning/communicating-with-empathy" },
          { text: "Social skills: Influencing without authority", url: "https://www.linkedin.com/learning/influencing-others-2019" },
        ],
        keyTakeaways: [
          "Develop a personal EI improvement plan",
          "Navigate high-stakes conversations with composure",
          "Build deeper trust with teams and stakeholders",
        ],
      },
      {
        title: "Leading Through Crisis and Uncertainty",
        description: "When the playbook fails, leadership instinct takes over. Learn frameworks for decision-making under pressure, communicating during crisis, and maintaining team morale when the path forward is unclear.",
        duration: "3.5 hours",
        level: "Advanced",
        courseUrl: "https://www.linkedin.com/learning/leading-in-uncertain-times",
        courseSource: "LinkedIn Learning",
        lessons: [
          { text: "The anatomy of a crisis: Recognition, response, recovery", url: "https://www.udemy.com/course/strategic-leadership-and-crisis-management/" },
          { text: "Decision-making frameworks for ambiguous situations", url: "https://www.coursera.org/learn/decision-making" },
          { text: "Communication strategies: Transparency vs. reassurance", url: "https://www.linkedin.com/learning/crisis-communication" },
          { text: "Maintaining team morale in prolonged uncertainty", url: "https://www.linkedin.com/learning/leading-in-uncertain-times" },
          { text: "Post-crisis learning: Building organizational resilience", url: "https://www.coursera.org/learn/resilience" },
          { text: "Case study: How Jacinda Ardern led New Zealand through crisis", url: "https://hbr.org/2020/04/what-good-leadership-looks-like-during-this-pandemic" },
        ],
        keyTakeaways: [
          "Apply structured decision-making in ambiguous situations",
          "Communicate effectively when you don't have all the answers",
          "Build resilience systems that prepare teams for future disruption",
        ],
      },
    ],
    recommendedReading: [
      { title: "Leaders Eat Last", author: "Simon Sinek", url: "https://www.amazon.com/s?k=Leaders+Eat+Last+Simon+Sinek" },
      { title: "Dare to Lead", author: "Brené Brown", url: "https://www.amazon.com/s?k=Dare+to+Lead+Brene+Brown" },
      { title: "The Hard Thing About Hard Things", author: "Ben Horowitz", url: "https://www.amazon.com/s?k=The+Hard+Thing+About+Hard+Things+Ben+Horowitz" },
    ],
  },
  {
    id: "management",
    title: "Management",
    subtitle: "From Execution to Excellence",
    description:
      "Great management is the backbone of every successful organization. This track covers the essential skills of modern management — from strategic planning and performance management to stakeholder communication and operational excellence. Learn to translate vision into results.",
    image: learningManagement,
    icon: <BarChart3 className="w-6 h-6" />,
    color: "bg-accent text-accent-foreground",
    modules: [
      {
        title: "Strategic Planning and Execution",
        description: "Bridge the gap between strategy and execution. Learn to set OKRs, build action plans, and create accountability systems that drive measurable outcomes.",
        duration: "4 hours",
        level: "Foundation",
        courseUrl: "https://www.udemy.com/course/goal-crushing-write-strong-metric-driven-okrs/",
        courseSource: "Udemy",
        lessons: [
          { text: "From vision to execution: The strategy cascade", url: "https://www.coursera.org/learn/strategy-execution" },
          { text: "Setting OKRs that actually work", url: "https://www.udemy.com/course/goal-crushing-write-strong-metric-driven-okrs/" },
          { text: "Building quarterly action plans with clear ownership", url: "https://www.linkedin.com/learning/strategic-planning-foundations" },
          { text: "The art of prioritization: Eisenhower Matrix meets OKR", url: "https://www.udemy.com/course/time-management-prioritization/" },
          { text: "Tracking and reviewing: Weekly rhythms that drive results", url: "https://www.linkedin.com/learning/managing-team-performance" },
        ],
        keyTakeaways: [
          "Create a strategy-to-execution framework for your team",
          "Set meaningful OKRs with measurable key results",
          "Build accountability systems that don't feel like micromanagement",
        ],
      },
      {
        title: "Performance Management and Feedback",
        description: "Move beyond annual reviews to continuous performance enablement. Learn to give feedback that changes behavior, conduct meaningful 1:1s, and manage underperformance with empathy.",
        duration: "3 hours",
        level: "Intermediate",
        courseUrl: "https://www.linkedin.com/learning/paths/develop-the-skills-for-effective-performance-management",
        courseSource: "LinkedIn Learning",
        lessons: [
          { text: "The death of the annual review: Continuous feedback models", url: "https://www.linkedin.com/learning/performance-management-improving-employee-performance" },
          { text: "The SBI framework: Situation, Behavior, Impact", url: "https://www.linkedin.com/learning/giving-and-receiving-feedback" },
          { text: "Running effective 1:1 meetings that people value", url: "https://www.udemy.com/course/one-on-one-meetings/" },
          { text: "Managing underperformance: Tough conversations, done right", url: "https://www.linkedin.com/learning/having-difficult-conversations-2018" },
          { text: "Recognizing and rewarding high performance", url: "https://www.linkedin.com/learning/motivating-and-engaging-employees-2020" },
        ],
        keyTakeaways: [
          "Deliver feedback that is specific, timely, and actionable",
          "Build a 1:1 meeting structure that drives growth",
          "Handle performance issues early and constructively",
        ],
      },
      {
        title: "Stakeholder Management and Influence",
        description: "Navigate complex organizational dynamics. Learn to manage up, across, and down — building coalitions, managing expectations, and influencing decisions without formal authority.",
        duration: "3 hours",
        level: "Advanced",
        courseUrl: "https://www.udemy.com/course/stakeholder-management/",
        courseSource: "Udemy",
        lessons: [
          { text: "Stakeholder mapping: Power, interest, and influence grids", url: "https://www.udemy.com/course/stakeholder-management/" },
          { text: "Managing up: Aligning with executive expectations", url: "https://www.linkedin.com/learning/managing-up" },
          { text: "Cross-functional collaboration: Breaking silos effectively", url: "https://www.linkedin.com/learning/collaboration-principles-and-process" },
          { text: "The art of the pre-meeting: Building consensus before the room", url: "https://www.linkedin.com/learning/organizational-thought-leadership" },
          { text: "Navigating organizational politics with integrity", url: "https://www.linkedin.com/learning/navigating-organizational-politics" },
        ],
        keyTakeaways: [
          "Map and prioritize stakeholders systematically",
          "Build influence across functions without formal authority",
          "Navigate organizational complexity with strategic clarity",
        ],
      },
    ],
    recommendedReading: [
      { title: "High Output Management", author: "Andy Grove", url: "https://www.amazon.com/s?k=High+Output+Management+Andy+Grove" },
      { title: "The Effective Executive", author: "Peter Drucker", url: "https://www.amazon.in/s?k=The+Effective+Executive+Peter+Drucker" },
      { title: "Measure What Matters", author: "John Doerr", url: "https://www.barnesandnoble.com/w/?ean=9780525536222" },
    ],
  },
  {
    id: "team-building",
    title: "Team Building",
    subtitle: "Build Teams That Outperform, Not Just Perform",
    description:
      "High-performance teams don't happen by accident. They're intentionally designed, carefully nurtured, and constantly evolved. This track teaches you how to build psychological safety, foster collaboration, resolve conflict, and create a team culture where everyone brings their best work.",
    image: learningTeambuilding,
    icon: <Users className="w-6 h-6" />,
    color: "bg-primary/10 text-primary",
    modules: [
      {
        title: "Building Psychological Safety",
        description: "Google's Project Aristotle proved that psychological safety is the #1 predictor of team effectiveness. Learn to create environments where people feel safe to take risks, speak up, and make mistakes.",
        duration: "3 hours",
        level: "Foundation",
        courseUrl: "https://www.udemy.com/course/safe-team-environment/",
        courseSource: "Udemy",
        lessons: [
          { text: "What is psychological safety and why it matters", url: "https://www.goskills.com/course/creating-psychological-safety" },
          { text: "The 4 stages of psychological safety (Timothy Clark)", url: "https://www.udemy.com/course/safe-team-environment/" },
          { text: "Leader behaviors that build (and destroy) safety", url: "https://www.linkedin.com/learning/psychological-safety-clear-blocks-to-innovation-collaboration-and-risk-taking" },
          { text: "Creating safe-to-fail experiments in your team", url: "https://www.coursera.org/learn/team-culture" },
          { text: "Measuring psychological safety: Surveys and signals", url: "https://www.linkedin.com/learning/measuring-team-performance" },
        ],
        keyTakeaways: [
          "Assess your team's current psychological safety level",
          "Implement 5 daily behaviors that build team trust",
          "Create a safe-to-fail experimentation culture",
        ],
      },
      {
        title: "Conflict Resolution and Healthy Debate",
        description: "Conflict isn't the enemy — unresolved conflict is. Learn to facilitate productive disagreement, mediate disputes, and channel tension into better decisions.",
        duration: "3 hours",
        level: "Intermediate",
        courseUrl: "https://www.linkedin.com/learning/conflict-resolution-foundations",
        courseSource: "LinkedIn Learning",
        lessons: [
          { text: "Productive vs. destructive conflict: Knowing the difference", url: "https://www.linkedin.com/learning/conflict-resolution-foundations" },
          { text: "The Thomas-Kilmann conflict modes: When to use each", url: "https://www.udemy.com/course/conflict-management-with-emotional-intelligence/" },
          { text: "Facilitating structured debates for better decisions", url: "https://www.linkedin.com/learning/facilitating-and-leading-meetings-and-groups" },
          { text: "Mediation skills: When to step in and when to step back", url: "https://www.coursera.org/learn/negotiation-mediation-conflict-resolution" },
          { text: "Building a team charter for healthy disagreement", url: "https://www.linkedin.com/learning/creating-a-team-charter" },
        ],
        keyTakeaways: [
          "Diagnose the root cause of team conflicts quickly",
          "Facilitate disagreements that lead to better outcomes",
          "Build team norms that encourage constructive challenge",
        ],
      },
      {
        title: "Remote and Hybrid Team Excellence",
        description: "Managing distributed teams requires different muscles. Learn communication protocols, async collaboration, and trust-building strategies for teams that aren't always in the same room.",
        duration: "2.5 hours",
        level: "Intermediate",
        courseUrl: "https://www.linkedin.com/learning/managing-virtual-teams-2019",
        courseSource: "LinkedIn Learning",
        lessons: [
          { text: "The unique challenges of remote team dynamics", url: "https://www.linkedin.com/learning/managing-virtual-teams-2019" },
          { text: "Communication protocols: Sync vs. async decision framework", url: "https://www.udemy.com/course/remote-team-management/" },
          { text: "Building connection in distributed teams: Beyond virtual happy hours", url: "https://www.linkedin.com/learning/building-connection-and-engagement-in-virtual-teams" },
          { text: "Performance and accountability without micromanagement", url: "https://www.linkedin.com/learning/managing-team-performance" },
          { text: "Tools and rituals that high-performing remote teams use", url: "https://www.coursera.org/learn/remote-team-management" },
        ],
        keyTakeaways: [
          "Design a communication protocol for your hybrid team",
          "Build genuine connection across time zones and locations",
          "Maintain accountability and trust in distributed settings",
        ],
      },
    ],
    recommendedReading: [
      { title: "The Five Dysfunctions of a Team", author: "Patrick Lencioni", url: "https://www.amazon.com/s?k=Five+Dysfunctions+of+a+Team+Patrick+Lencioni" },
      { title: "Team of Teams", author: "Gen. Stanley McChrystal", url: "https://www.amazon.in/s?k=Team+of+Teams+Stanley+McChrystal" },
      { title: "Radical Candor", author: "Kim Scott", url: "https://www.barnesandnoble.com/w/?ean=9781250235374" },
    ],
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    subtitle: "Understand AI to Lead the AI Era",
    description:
      "You don't need to code to lead in the AI era — but you do need to understand what AI can and can't do, how it impacts your business, and how to build an AI strategy that creates real value. This track demystifies AI for business leaders and equips you to make confident, informed decisions.",
    image: learningAi,
    icon: <Brain className="w-6 h-6" />,
    color: "bg-accent text-accent-foreground",
    modules: [
      {
        title: "AI Fundamentals for Business Leaders",
        description: "Cut through the hype. Understand the core concepts of AI, machine learning, and generative AI — without needing a computer science degree.",
        duration: "3.5 hours",
        level: "Foundation",
        courseUrl: "https://www.coursera.org/learn/ai-for-business-leaders",
        courseSource: "Coursera",
        lessons: [
          { text: "AI, ML, Deep Learning, Gen AI: Untangling the terminology", url: "https://www.coursera.org/learn/ai-for-everyone" },
          { text: "How large language models actually work (simplified)", url: "https://www.coursera.org/learn/generative-ai-for-everyone" },
          { text: "The AI value chain: Data → Model → Application → Outcome", url: "https://www.coursera.org/learn/ai-for-business-leaders" },
          { text: "Identifying high-value AI use cases in your organization", url: "https://www.linkedin.com/learning/artificial-intelligence-for-business" },
          { text: "AI's limitations: What it can't do (yet)", url: "https://www.udemy.com/course/ai-for-business-leaders/" },
          { text: "Case study: How JPMorgan uses AI across the enterprise", url: "https://www.coursera.org/learn/ai-strategy" },
        ],
        keyTakeaways: [
          "Explain AI concepts confidently to your board and team",
          "Identify 3-5 high-value AI opportunities in your business",
          "Assess AI vendor claims with informed skepticism",
        ],
      },
      {
        title: "Building an AI Strategy",
        description: "Move from AI experimentation to AI at scale. Learn to build a roadmap that connects AI investments to business outcomes, not just technical milestones.",
        duration: "4 hours",
        level: "Intermediate",
        courseUrl: "https://www.coursera.org/learn/generative-ai-for-business-a-leaders-handbook",
        courseSource: "Coursera",
        lessons: [
          { text: "The AI strategy canvas: Vision, capability, data, talent, governance", url: "https://www.coursera.org/learn/ai-strategy" },
          { text: "Prioritizing AI initiatives: Impact vs. feasibility matrix", url: "https://www.linkedin.com/learning/artificial-intelligence-foundations-thinking-machines" },
          { text: "Building vs. buying AI capabilities", url: "https://www.coursera.org/learn/generative-ai-for-business-a-leaders-handbook" },
          { text: "The talent question: Hiring, reskilling, and partnerships", url: "https://www.linkedin.com/learning/building-an-ai-first-culture" },
          { text: "Governance and responsible AI: Frameworks that enable speed", url: "https://www.coursera.org/learn/responsible-ai" },
          { text: "Measuring AI ROI: Beyond accuracy metrics", url: "https://www.udemy.com/course/ai-strategy-and-governance/" },
        ],
        keyTakeaways: [
          "Create a 12-month AI roadmap for your organization",
          "Build a business case for AI investments that CFOs approve",
          "Establish AI governance without slowing innovation",
        ],
      },
      {
        title: "Generative AI in the Enterprise",
        description: "Practical applications of Gen AI across functions — from marketing and sales to operations and customer service. Learn what's working, what's hype, and how to deploy responsibly.",
        duration: "3.5 hours",
        level: "Advanced",
        courseUrl: "https://www.coursera.org/learn/generative-ai-for-executives-business-leaders",
        courseSource: "Coursera",
        lessons: [
          { text: "Gen AI use cases by function: Marketing, Sales, HR, Finance, Ops", url: "https://www.coursera.org/learn/generative-ai-for-executives-business-leaders" },
          { text: "Prompt engineering for business: Getting the best outputs", url: "https://www.coursera.org/learn/prompt-engineering" },
          { text: "Building internal Gen AI tools vs. using off-the-shelf solutions", url: "https://www.udemy.com/course/generative-ai-for-business-leaders/" },
          { text: "Data privacy and IP considerations with Gen AI", url: "https://www.linkedin.com/learning/ethics-in-the-age-of-generative-ai" },
          { text: "Agentic AI: The next frontier of enterprise automation", url: "https://www.coursera.org/learn/agentic-ai" },
          { text: "Case study: How Klarna replaced 700 customer service agents with AI", url: "https://www.linkedin.com/learning/generative-ai-for-business-leaders" },
        ],
        keyTakeaways: [
          "Deploy Gen AI in at least one function within 90 days",
          "Establish prompt engineering best practices for your team",
          "Navigate IP and privacy risks with clear policies",
        ],
      },
    ],
    recommendedReading: [
      { title: "Co-Intelligence", author: "Ethan Mollick", url: "https://www.amazon.com/s?k=Co-Intelligence+Ethan+Mollick" },
      { title: "The AI-First Company", author: "Ash Fontana", url: "https://www.amazon.in/s?k=The+AI-First+Company+Ash+Fontana" },
      { title: "Prediction Machines", author: "Ajay Agrawal et al.", url: "https://www.barnesandnoble.com/w/?ean=9781633695672" },
    ],
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    subtitle: "Transform the Business, Not Just the Technology",
    description:
      "Digital transformation fails when it's treated as a technology project. It succeeds when it's treated as a business transformation enabled by technology. This track gives you the frameworks, change management skills, and strategic thinking to lead transformation that delivers lasting results.",
    image: learningDigital,
    icon: <Cpu className="w-6 h-6" />,
    color: "bg-primary/10 text-primary",
    modules: [
      {
        title: "Digital Transformation Strategy",
        description: "Define your transformation vision, assess digital maturity, and build a roadmap that balances quick wins with long-term platform investments.",
        duration: "4 hours",
        level: "Foundation",
        courseUrl: "https://www.coursera.org/learn/leading-with-a-digital-strategy",
        courseSource: "Coursera",
        lessons: [
          { text: "What digital transformation really means (and what it doesn't)", url: "https://www.coursera.org/learn/digital-transformation" },
          { text: "Digital maturity assessment: Where are you today?", url: "https://www.linkedin.com/learning/digital-transformation-2018" },
          { text: "The transformation roadmap: Quick wins, capability builds, platform plays", url: "https://www.coursera.org/learn/leading-with-a-digital-strategy" },
          { text: "Customer experience as the north star of transformation", url: "https://www.linkedin.com/learning/customer-experience-leadership" },
          { text: "Building the business case: Quantifying transformation ROI", url: "https://www.udemy.com/course/digital-transformation-strategy-masterclass/" },
          { text: "Case study: DBS Bank's journey to World's Best Digital Bank", url: "https://www.linkedin.com/learning/digital-transformation-2018" },
        ],
        keyTakeaways: [
          "Assess your organization's digital maturity honestly",
          "Build a transformation roadmap with phased milestones",
          "Articulate a compelling transformation business case",
        ],
      },
      {
        title: "Change Management for Digital Leaders",
        description: "Technology is the easy part. People are the hard part. Master the change management frameworks and communication strategies that determine whether transformation succeeds or stalls.",
        duration: "3.5 hours",
        level: "Intermediate",
        courseUrl: "https://www.coursera.org/learn/change-management",
        courseSource: "Coursera",
        lessons: [
          { text: "Why 70% of transformations fail (and how to beat the odds)", url: "https://www.linkedin.com/learning/change-management-foundations" },
          { text: "The ADKAR model: Awareness, Desire, Knowledge, Ability, Reinforcement", url: "https://www.udemy.com/course/change-management-certification/" },
          { text: "Building a coalition of change champions", url: "https://www.coursera.org/learn/leading-change" },
          { text: "Communication strategies that overcome resistance", url: "https://www.linkedin.com/learning/communicating-change" },
          { text: "Managing the emotional journey of transformation", url: "https://www.linkedin.com/learning/change-management-foundations" },
          { text: "Sustaining change: From project to culture", url: "https://www.coursera.org/learn/change-management" },
        ],
        keyTakeaways: [
          "Apply ADKAR to your current transformation initiative",
          "Build a change champion network across the organization",
          "Design a communication plan that addresses resistance proactively",
        ],
      },
      {
        title: "Data-Driven Decision Making",
        description: "Transform your organization's relationship with data. From building data literacy to implementing analytics-driven decision frameworks, learn to make data your competitive advantage.",
        duration: "3 hours",
        level: "Advanced",
        courseUrl: "https://www.coursera.org/learn/data-driven-decision-making",
        courseSource: "Coursera",
        lessons: [
          { text: "Building a data-driven culture: Mindsets before tools", url: "https://www.linkedin.com/learning/creating-a-culture-of-analytics" },
          { text: "Data literacy for leaders: Reading dashboards, asking the right questions", url: "https://www.coursera.org/learn/data-literacy" },
          { text: "The decision framework: When to trust data, when to trust instinct", url: "https://www.linkedin.com/learning/data-driven-decision-making-for-business-leaders" },
          { text: "Key metrics that matter: Vanity metrics vs. value metrics", url: "https://www.udemy.com/course/data-driven-decision-making/" },
          { text: "Building your organization's analytics capability", url: "https://www.coursera.org/learn/analytics-for-business" },
        ],
        keyTakeaways: [
          "Improve data literacy across your leadership team",
          "Implement a data-informed decision-making framework",
          "Distinguish between metrics that matter and metrics that mislead",
        ],
      },
    ],
    recommendedReading: [
      { title: "Leading Digital", author: "George Westerman et al.", url: "https://www.amazon.com/s?k=Leading+Digital+George+Westerman" },
      { title: "The Digital Transformation Playbook", author: "David Rogers", url: "https://www.amazon.in/s?k=Digital+Transformation+Playbook+David+Rogers" },
      { title: "Competing in the Age of AI", author: "Marco Iansiti & Karim Lakhani", url: "https://www.barnesandnoble.com/w/?ean=9781633697638" },
    ],
  },
];

const Learning = () => {
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [expandedModule, setExpandedModule] = useState<string | null>(null);

  const toggleTopic = (id: string) => {
    setExpandedTopic(expandedTopic === id ? null : id);
    setExpandedModule(null);
  };

  const toggleModule = (key: string) => {
    setExpandedModule(expandedModule === key ? null : key);
  };

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      {/* Hero */}
      <div className="text-center py-16 md:py-20 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <BookOpen className="w-4 h-4" />
            <span className="font-body text-sm font-semibold uppercase tracking-wider">Learning Hub</span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-foreground mb-4">
            Learn. Lead. Transform.
          </h1>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Curated training tracks designed for current and aspiring leaders. Deep, practical content on the skills that matter most in today's business landscape.
          </p>
        </div>
      </div>

      {/* Stats */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "5", label: "Learning Tracks" },
              { value: "15", label: "Training Modules" },
              { value: "50+", label: "Hours of Content" },
              { value: "45+", label: "Practical Lessons" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-primary">{stat.value}</p>
                <p className="font-body text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topic Cards Overview */}
      <section className="container mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="font-display text-2xl font-semibold text-foreground">Learning Tracks</h2>
        </div>
        <div className="grid md:grid-cols-5 gap-4">
          {learningTopics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => {
                toggleTopic(topic.id);
                setTimeout(() => {
                  document.getElementById(topic.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }, 100);
              }}
              className={`group text-left rounded-xl overflow-hidden border transition-all duration-300 ${
                expandedTopic === topic.id
                  ? "border-primary shadow-lg"
                  : "border-border hover:border-primary/40"
              }`}
            >
              <div className="h-[120px] overflow-hidden">
                <img
                  src={topic.image}
                  alt={topic.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold mb-2 ${topic.color}`}>
                  {topic.icon}
                  {topic.title}
                </div>
                <p className="font-body text-xs text-muted-foreground line-clamp-2">{topic.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Expanded Topic Sections */}
      {learningTopics.map((topic) => (
        <section
          key={topic.id}
          id={topic.id}
          className={`border-t border-border transition-all duration-500 ${
            expandedTopic === topic.id ? "block" : "hidden"
          }`}
        >
          {/* Topic Hero */}
          <div className="relative h-[300px] md:h-[360px] overflow-hidden">
            <img
              src={topic.image}
              alt={topic.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-foreground/20" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold mb-3 bg-primary text-primary-foreground`}>
                {topic.icon}
                {topic.title}
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary-foreground mb-3">
                {topic.subtitle}
              </h2>
              <p className="font-body text-primary-foreground/80 max-w-2xl leading-relaxed">
                {topic.description}
              </p>
            </div>
          </div>

          {/* Modules */}
          <div className="container mx-auto px-6 py-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-1 bg-primary rounded-full" />
              <h3 className="font-display text-xl font-semibold text-foreground">Training Modules</h3>
            </div>
            <div className="space-y-4">
              {topic.modules.map((module, mi) => {
                const moduleKey = `${topic.id}-${mi}`;
                const isOpen = expandedModule === moduleKey;
                return (
                  <div
                    key={mi}
                    className={`border rounded-xl overflow-hidden transition-all duration-300 ${
                      isOpen ? "border-primary bg-card" : "border-border hover:border-primary/40"
                    }`}
                  >
                    <button
                      onClick={() => toggleModule(moduleKey)}
                      className="w-full text-left p-6 flex items-start gap-4"
                    >
                      <div className="shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-display font-bold text-sm mt-0.5">
                        {mi + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 flex-wrap mb-1">
                          <h4 className="font-display text-lg font-semibold text-foreground">
                            {module.title}
                          </h4>
                          <span className="text-xs font-body bg-accent/50 text-accent-foreground px-2.5 py-0.5 rounded-full">
                            {module.level}
                          </span>
                          <a
                            href={module.courseUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-xs font-body font-medium text-primary hover:underline bg-primary/5 px-2.5 py-0.5 rounded-full"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {module.courseSource}
                          </a>
                        </div>
                        <p className="font-body text-sm text-muted-foreground leading-relaxed">
                          {module.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="inline-flex items-center gap-1.5 font-body text-xs text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" /> {module.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-body text-xs text-muted-foreground">
                            <BookOpen className="w-3.5 h-3.5" /> {module.lessons.length} lessons
                          </span>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 mt-1 ${
                          isOpen ? "rotate-90" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-0">
                        <div className="ml-14 grid md:grid-cols-2 gap-8">
                          {/* Lessons */}
                          <div>
                            <h5 className="font-display text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                              <Lightbulb className="w-4 h-4 text-primary" />
                              Lesson Plan
                            </h5>
                            <ol className="space-y-2">
                              {module.lessons.map((lesson, li) => (
                                <li key={li} className="flex items-start gap-3">
                                  <span className="shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center mt-0.5">
                                    {li + 1}
                                  </span>
                                  {lesson.url ? (
                                    <a
                                      href={lesson.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="font-body text-sm text-primary hover:underline"
                                    >
                                      {lesson.text}
                                    </a>
                                  ) : (
                                    <span className="font-body text-sm text-foreground/80">{lesson.text}</span>
                                  )}
                                </li>
                              ))}
                            </ol>
                          </div>

                          {/* Key Takeaways */}
                          <div>
                            <h5 className="font-display text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                              <Zap className="w-4 h-4 text-primary" />
                              Key Takeaways
                            </h5>
                            <ul className="space-y-3">
                              {module.keyTakeaways.map((takeaway, ti) => (
                                <li key={ti} className="flex items-start gap-3">
                                  <div className="shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                                  <span className="font-body text-sm text-foreground/80">{takeaway}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Recommended Reading */}
            <div className="mt-10 p-6 bg-accent/20 rounded-xl">
              <h4 className="font-display text-base font-semibold text-foreground mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" />
                Recommended Reading
              </h4>
              <div className="grid sm:grid-cols-3 gap-4">
                {topic.recommendedReading.map((book, bi) => (
                  <a
                    key={bi}
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-background border border-border rounded-lg p-4 hover:border-primary/40 hover:shadow-sm transition-all duration-200 group block"
                  >
                    <p className="font-display text-sm font-semibold text-primary group-hover:underline flex items-center gap-1.5">
                      {book.title}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </p>
                    <p className="font-body text-xs text-muted-foreground mt-1">by {book.author}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA when no topic expanded */}
      {!expandedTopic && (
        <section className="container mx-auto px-6 pb-16">
          <div className="bg-card border border-border rounded-xl p-8 md:p-12 text-center">
            <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
              Ready to start learning?
            </h3>
            <p className="font-body text-muted-foreground max-w-lg mx-auto mb-6">
              Select any learning track above to explore detailed modules, lesson plans, and practical takeaways designed for real-world leadership.
            </p>
            <div className="flex items-center justify-center gap-2 text-primary font-body font-medium">
              <ArrowRight className="w-4 h-4" />
              Click a track to begin
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Learning;
