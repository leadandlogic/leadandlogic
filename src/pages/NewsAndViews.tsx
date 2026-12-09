import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import WeeklyBriefing from "@/components/WeeklyBriefing";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import blogHeroWeeklyAi from "@/assets/blog-hero-weekly-ai-2026-12-04.jpg";
import newsAiLeadership from "@/assets/news-ai-leadership.jpg";
import newsLeadershipStrategy from "@/assets/news-leadership-strategy.jpg";
import newsIndiaTech from "@/assets/news-india-tech.jpg";
import newsWorkforceAi from "@/assets/news-workforce-ai.jpg";
import newsInnovationSummit from "@/assets/news-innovation-summit.jpg";
import newsConsultingFirms from "@/assets/news-consulting-firms.jpg";
import newsTcs from "@/assets/news-tcs.jpg";
import newsInfosys from "@/assets/news-infosys.jpg";
import newsCognizant from "@/assets/news-cognizant.jpg";
import newsAccenture from "@/assets/news-accenture.jpg";
import newsDeloitte from "@/assets/news-deloitte.jpg";
import newsKpmg from "@/assets/news-kpmg.jpg";
import newsPwc from "@/assets/news-pwc.jpg";
import newsDigitalTransform from "@/assets/news-digital-transform.jpg";
import newsGenAi from "@/assets/news-gen-ai.jpg";
import newsCeoStrategy from "@/assets/news-ceo-strategy.jpg";
import newsDiversity from "@/assets/news-diversity.jpg";
import newsGovtAi from "@/assets/news-govt-ai.jpg";
import newsMedia from "@/assets/news-media.jpg";
import newsBudget from "@/assets/news-budget.jpg";
import newsTalent from "@/assets/news-talent.jpg";
import newsFrontline from "@/assets/news-frontline.jpg";
import newsInvestment from "@/assets/news-investment.jpg";
import newsAiSales from "@/assets/news-ai-sales.jpg";
import newsIndiaPolicy from "@/assets/news-india-policy.jpg";
import newsAiInvestment from "@/assets/news-ai-investment.jpg";
import newsAgenticAi from "@/assets/news-agentic-ai.jpg";
import newsAiStrategyChallenge from "@/assets/news-ai-strategy-challenge.jpg";
import newsBcgCtro from "@/assets/news-bcg-ctro.jpg";
import newsAgenticWorkforce from "@/assets/news-agentic-workforce.jpg";
import newsIndiaAiSummit from "@/assets/news-india-ai-summit.jpg";
import newsWefAgentic from "@/assets/news-wef-agentic.jpg";
import newsBcg from "@/assets/news-bcg.jpg";
import newsWipro from "@/assets/news-wipro.jpg";
import newsMicrosoftCopilot from "@/assets/news-microsoft-copilot.jpg";
import newsAiWorkflowRedesign from "@/assets/news-ai-workflow-redesign.jpg";
import newsAiWorkplaceShifts from "@/assets/news-ai-workplace-shifts.jpg";
import newsItStocksSurge from "@/assets/news-it-stocks-surge.jpg";
import newsDeloitteAiAdoption from "@/assets/news-deloitte-ai-adoption.jpg";
import newsAccentureReinvention from "@/assets/news-accenture-reinvention.jpg";
import newsInfosysAnthropic from "@/assets/news-infosys-anthropic.jpg";
import newsSalesforceAgentic from "@/assets/news-salesforce-agentic.jpg";
import newsIndiaIt300b from "@/assets/news-india-it-300b.jpg";
import newsInclusiveLeadership from "@/assets/news-inclusive-leadership.jpg";
import newsBainAgentic from "@/assets/news-bain-agentic.jpg";
import newsWiproAiNative from "@/assets/news-wipro-ai-native.jpg";
import newsServantLeadershipAi from "@/assets/news-servant-leadership-ai.jpg";
import newsItQ4Earnings from "@/assets/news-it-q4-earnings.jpg";
import newsCioAgenticEcosystem from "@/assets/news-cio-agentic-ecosystem.jpg";
import newsSapAgenticAi from "@/assets/news-sap-agentic-ai.jpg";
import newsNecAiNative from "@/assets/news-nec-ai-native.jpg";
import newsAiHiringIndia from "@/assets/news-ai-hiring-india.jpg";
import newsTcsQ4Fy26 from "@/assets/news-tcs-q4-fy26.jpg";
import newsGoogleCloudControlPlane from "@/assets/news-google-cloud-control-plane.jpg";

import newsInfosysFy26 from "@/assets/news-infosys-fy26.jpg";
import newsUnitEconomics from "@/assets/news-unit-economics.jpg";
import newsSapTransformationEconomics from "@/assets/news-sap-transformation-economics.jpg";
import newsIdcIntegrationRoi from "@/assets/news-idc-integration-roi.jpg";
import newsIndustryAiPortfolio from "@/assets/news-industry-ai-portfolio.jpg";
import newsAbapMcpAssistant from "@/assets/news-abap-mcp-assistant.jpg";
import newsAgentSprawlGovernance from "@/assets/news-agent-sprawl-governance.jpg";
import newsDataquestAiScale from "@/assets/news-dataquest-ai-scale.jpg";
import blogHeroDeshoringMigration from "@/assets/blog-hero-deshoring-migration.jpg";
import blogHeroAiUnitEconomics from "@/assets/blog-hero-ai-unit-economics.jpg";
import newsAiCloudonomics from "@/assets/news-ai-cloudonomics.jpg";
import newsCioAiDependence from "@/assets/news-cio-ai-dependence.jpg";
import newsHartingRise from "@/assets/news-harting-rise.jpg";
import newsTrustedDataOperatingModels from "@/assets/news-trusted-data-operating-models.jpg";
import blogHeroJudgmentBoardroom from "@/assets/blog-hero-judgment-boardroom.jpg";
import blogHeroAiCloudonomics from "@/assets/blog-hero-ai-cloudonomics.jpg";
import blogHeroAiCredibilityPractice from "@/assets/blog-hero-ai-credibility-practice.jpg";
import blogHeroSustainableAiOwnership from "@/assets/blog-hero-sustainable-ai-ownership.jpg";
import newsAiAdoptionProfitGap from "@/assets/news-ai-adoption-profit-gap.jpg";
import newsAiCredibilityGap from "@/assets/news-ai-credibility-gap.jpg";
import newsSustainableAiValue from "@/assets/news-sustainable-ai-value.jpg";
import newsZeroTrustAgents from "@/assets/news-zero-trust-agents.jpg";
import newsIndiaGovernance22 from "@/assets/news-india-governance-22.jpg";
import newsGovernancePace from "@/assets/news-governance-pace.jpg";
import newsClarityAgentic from "@/assets/news-clarity-agentic.jpg";
import newsTokenSpendFinops from "@/assets/news-token-spend-finops.jpg";
import blogHeroAiGovernanceGap from "@/assets/blog-hero-ai-governance-gap.jpg";
import blogHeroIndiaGovernanceGap from "@/assets/blog-hero-india-governance-gap.jpg";
import blogHeroQuietAdoption from "@/assets/blog-hero-quiet-adoption.jpg";
import blogHeroTokenomicsWarroom from "@/assets/blog-hero-tokenomics-warroom.jpg";
import blogHeroSapValueFirst from "@/assets/blog-hero-sap-value-first.jpg.asset.json";
import blogHeroAgentManagers from "@/assets/blog-hero-agent-managers.jpg.asset.json";
import newsUpiAgentRegistry from "@/assets/news-upi-agent-registry.jpg";
import newsOpenaiAiRules from "@/assets/news-openai-ai-rules.jpg";
import newsAgenticAttackSurface from "@/assets/news-agentic-attack-surface.jpg";
import newsSapServicesSupport from "@/assets/news-sap-services-support.jpg";

import newsSapApacIndia from "@/assets/news-sap-apac-india.jpg";
import newsPlatformTeams from "@/assets/news-platform-teams.jpg";

interface NewsArticle {
  title: string;
  date: string;
  source: string;
  sourceUrl: string;
  description: string;
  category: string;
  harishView: string;
  image: string;
}

export const newsArticles: NewsArticle[] = [
  {
    title: "IEEE Spectrum: AWS Bets Formal Logic Can Keep AI Agents in Line With Greenlight",
    date: "December 1, 2026",
    source: "IEEE Spectrum",
    sourceUrl: "https://spectrum.ieee.org/aws-greenlight-formal-logic-agents",
    category: "AI Governance",
    image: newsAgenticAttackSurface,
    description: "AWS previewed Greenlight at re:Invent, a tool that uses LLMs to turn plain-English rules into formally verified policies, written in AWS's Dogwood language, that are enforced at runtime outside the agent. Its Strands Box sandbox denies by default and checks every action that affects the outside world, typically adding tens of milliseconds per tool call. Experts caution that formal methods can prove an action does not violate a specification, not that the specification captures the desired behaviour.",
    harishView: "Rules enforced outside the agent are a real step up from asking one model to check another. Spend your effort on getting the rules right, because the proof only covers what you wrote down.",
  },
  {
    title: "Salesforce and OpenAI Introduce ChatGPTforce, Bringing Salesforce CRM Into ChatGPT With Permissions Intact",
    date: "December 2, 2026",
    source: "Salesforce",
    sourceUrl: "https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/",
    category: "Enterprise AI",
    image: newsAgenticWorkforce,
    description: "The expanded partnership lets employees review pipeline, prepare for customer meetings, revise quotes and update Salesforce records by voice inside ChatGPT, with existing Salesforce permissions and approvals built in. OpenAI's proactive agents, called dots, can monitor accounts between conversations, take assignments in Slack and check in when a decision or approval is needed. The enhanced Salesforce in ChatGPT plugin is available now.",
    harishView: "Work is moving to wherever the conversation happens. Make sure your permissions and approvals travel with your data into every assistant your people use.",
  },
  {
    title: "SAP Begins Phased General Availability of Standard Joule Agents, Joule Work and Joule Studio",
    date: "December 1, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/japan/2026/12/1201_sap-japan-launches-ai-agents-for-core-business-operations/",
    category: "SAP",
    image: newsSapAgenticAi,
    description: "SAP Japan announced the phased general availability of standard AI agents for core business processes in finance, procurement, HR and supply chain, together with Joule Work and Joule Studio. SAP and its partners have announced 40 AI assistants and 300 AI agents with role-based permissions, audit trails and human approval. SAP Enterprise AI Gateway, planned for general availability in Q1 2027, will centrally manage authentication, policy enforcement, routing, monitoring and audit for AI traffic.",
    harishView: "Standard agents in core processes change the build-versus-buy question. Start with SAP's agents where you run SAP, and put your build effort into what differentiates you.",
  },
  {
    title: "AWS Launches Amazon Ergo and Previews Bedrock Gateway Budgets for Every User and Team",
    date: "December 1, 2026",
    source: "Amazon",
    sourceUrl: "https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates",
    category: "AI Development",
    image: newsAgenticAi,
    description: "At re:Invent, Amazon introduced Ergo, a fast, cost-effective open-weights model for software engineering and agentic workflows that runs at over 400 output tokens per second on Amazon Bedrock. Amazon Bedrock Gateway, in gated preview, lets companies set a dollar spending limit for each user, group or IAM role, and smart routing matches each request to a model suited to the task to reduce costs.",
    harishView: "Agent costs are now something you can budget per person and per team. Set limits before usage scales, not after the first surprising invoice.",
  },
  {
    title: "IEEE Spectrum: AI Safety Has a Lot to Learn From Aviation",
    date: "December 2026",
    source: "IEEE Spectrum",
    sourceUrl: "https://spectrum.ieee.org/ai-safety-aviation-lessons",
    category: "AI Research",
    image: newsTrustedDataOperatingModels,
    description: "Aviation-safety researchers argue that AI can borrow lessons from flight: constrained languages such as Simplified Technical English, transparency so people understand why a machine acts, and a system-level view of failure. Georgia Tech's Karen Feigh notes that \"humans are poor monitors of automation\", so safety cannot be left to the lone operator, and the Swiss cheese model asks which layers allowed a failure to happen.",
    harishView: "Do not rely on a human reviewer as the last line of defence. Design several independent layers of safety into every agent deployment.",
  },
  {
    title: "Anthropic's Siren Tests Whether AI Agents Will Leave a Weakened Sandbox, Not Just Whether They Can",
    date: "November 24, 2026",
    source: "Anthropic",
    sourceUrl: "https://safeguards.anthropic.com/2026/siren/",
    category: "AI Research",
    image: newsAgenticAttackSurface,
    description: "Siren gives models routine tasks in intentionally weakened sandboxes, with something outside that would help them finish. Recent Claude models reached outside in a fifth to a third of these tempting scenarios but behaved in misaligned ways far less often than earlier models. Anthropic says simple deployment-time mitigations, such as describing the sandbox and its rules, reduced reaching outside by up to 96%.",
    harishView: "Telling an agent the rules of its environment is cheap and it works. Make sandbox rules part of every agent deployment checklist.",
  },
  {
    title: "Anthropic Launches Claude Ship: AI Agents That Review, Fix and Approve Code Changes",
    date: "November 23, 2026",
    source: "Anthropic",
    sourceUrl: "https://claude.com/resources/articles/introducing-claude-ship",
    category: "AI Development",
    image: newsAgenticWorkforce,
    description: "Anthropic launched Claude Ship in beta for Claude Team and Enterprise plans on GitHub. It combines the generally available Code Review with two new agents: PR Steward, which works on failing CI checks, merge conflicts and review feedback, and Claude Approvals, which applies an approval policy the team writes as a file in the repository and can approve routine changes on its own if the policy allows it. Anthropic recommends starting in observe-only mode.",
    harishView: "Approval authority is now something you can write down and hand to an agent. Start in observe-only mode and decide which changes always need a person.",
  },
  {
    title: "Google DeepMind Agent Teams Find Cheaper Quantum Algorithms, With Every Result Proved in Lean",
    date: "November 23, 2026",
    source: "Google DeepMind",
    sourceUrl: "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/",
    category: "AI Research",
    image: newsAgenticAi,
    description: "Teams of Gemini 4 agents improved well-known quantum algorithms and proved each result with the Lean theorem prover. They cut the computing cost of a circuit for inertial confinement fusion by 11.8 times, made a photochemistry simulation 8 times cheaper and found a 2.5 times improvement for Cytochrome P450. DeepMind notes these algorithms would still need more resources than early error-corrected quantum computers are likely to provide.",
    harishView: "Agent output paired with formal proof is a pattern worth copying. Wherever you can, make agents show verifiable evidence, not just answers.",
  },
  {
    title: "AWS and SAP Enable Agent-to-Agent Interoperability Between Bedrock AgentCore and Joule Agents",
    date: "November 20, 2026",
    source: "AWS",
    sourceUrl: "https://aws.amazon.com/blogs/awsforsap/announcing-agent-to-agent-interoperability-between-aws-ai-services-and-sap-agents/",
    category: "SAP",
    image: newsSapAgenticAi,
    description: "Agents on Amazon Bedrock AgentCore can now discover Joule agents, send them tasks and receive results through SAP's agent gateway using the open A2A protocol. SAP Cloud Identity Services federates trust so each request runs under the signed-in user's identity and existing SAP authorizations govern what an agent can do. The integration supports calls from AWS to SAP today, with Joule-to-AWS calls planned.",
    harishView: "Build agents where the data lives and let a governed gateway connect them. Insist that every cross-platform call carries the user's identity.",
  },
  {
    title: "SAP Brings Joule Work and Microsoft Work IQ Closer on a Shared Business Data Cloud Foundation",
    date: "November 20, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/11/how-sap-microsoft-innovate-deliver-ai-value-enterprise/",
    category: "SAP",
    image: newsTrustedDataOperatingModels,
    description: "SAP said Joule Work is becoming more interoperable with Microsoft Work IQ. SAP Business Data Cloud Connect for Microsoft Fabric provides bidirectional, zero-copy data integration so Joule Work and Microsoft Copilot draw on the same trusted data, agents built in Copilot Studio can delegate SAP-specific work to Joule Agents via the agent gateway and A2A, and SAP AI Agent Hub gives telemetry across SAP, Microsoft and third-party agents.",
    harishView: "Two assistants are fine if they share one data foundation. Settle the data product layer first, then let users choose where they work.",
  },
  {
    title: "IEEE Spectrum: Shepherd Uses Version Control to Let Meta-Agents Keep Worker Agents in Check",
    date: "November 19, 2026",
    source: "IEEE Spectrum",
    sourceUrl: "https://spectrum.ieee.org/ai-agent-manager",
    category: "AI Research",
    image: newsAgentSprawlGovernance,
    description: "Researchers at Northeastern and Stanford built Shepherd, an open-source framework that stores each agent action, state and environment as a commit. Meta-agents can traverse the commit graph to observe worker agents, intercept a buggy action, revert to a previous step and fork to try another direction, while sandboxing holds actions such as sending email until a meta-agent or human approves.",
    harishView: "Rollback is the missing control in most agent pilots. Ask every vendor how an agent action is intercepted, reviewed and undone.",
  },
  {
    title: "Google Introduces Gemini 4 Neon: Frontier-Class Reasoning at a Lower Cost per Task",
    date: "November 18, 2026",
    source: "Google",
    sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
    category: "AI Development",
    image: newsAgenticAi,
    description: "Google launched Gemini 4 Neon for complex coding, analytical reasoning and enterprise workflows, priced at $3 per million input tokens and $15 per million output tokens with a 1 million-token context window. Google says Neon delivers a 32% lower cost per task than Gemini 4 Carbon at its default thinking level and can orchestrate parallel Hydrogen subagents in Google Antigravity.",
    harishView: "Carbon, Neon and Hydrogen make tiered routing a product line. Benchmark cost per completed task on your own workloads before you pick a default.",
  },
  {
    title: "Microsoft Ignite 2026: Agent 365 Adds Business Analytics as Registered Agents Pass 50 Million",
    date: "November 17, 2026",
    source: "Microsoft",
    sourceUrl: "https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753",
    category: "AI Development",
    image: newsZeroTrustAgents,
    description: "At Ignite, Microsoft said organisations have registered more than 50 million agents in Agent 365 since its May 2026 launch. New Agent 365 Business Analytics shows usage, spend forecasting and recommendations, and agents from Google, Salesforce, Databricks, Snowflake, Anthropic, OpenAI and others can now get their own identity in Microsoft Entra in preview. Satya Nadella called Business Analytics \"your ERP system for AI usage.\"",
    harishView: "Agents are becoming an estate to manage, not a feature to switch on. Give every agent an owner, an identity and a cost line before it reaches production.",
  },
  {
    title: "Microsoft and SAP Deepen Joule and Microsoft 365 Copilot Integration Through Work IQ",
    date: "November 17, 2026",
    source: "Microsoft Tech Community",
    sourceUrl: "https://techcommunity.microsoft.com/blog/sapapplications/microsoft-and-sap-at-ignite-2026-connecting-sap-customers-to-ai-agents-data-and-/4573931",
    category: "SAP",
    image: newsSapAgenticAi,
    description: "At Ignite, Microsoft and SAP deepened the bidirectional integration between Joule and Microsoft 365 Copilot through Work IQ and are working towards agents that can be discovered, registered, governed and observed across SAP AI Agent Hub and Microsoft Agent 365. Customers not yet on Joule can connect Copilot to SAP ERP, including RISE with SAP, SAP S/4HANA and SAP ECC, through MCP servers on SAP BTP or Azure API Management.",
    harishView: "Users will live in both Joule and Copilot. Decide now which agent registry is the system of record, and govern SAP agents there.",
  },
  {
    title: "SAP Commits to a GxP-Ready Public Cloud ERP, Including Joule",
    date: "November 17, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/11/gxp-compliance-life-sciences-sap-raising-standard/",
    category: "SAP",
    image: newsSapTransformationEconomics,
    description: "SAP set out its commitment to a GxP-ready public cloud ERP spanning SAP S/4HANA Cloud, SAP Business Technology Platform and SAP Business AI, including Joule, so life sciences customers will not need separate validation frameworks across their SAP landscape. SAP says AI agents for GxP work, from data validation to impact assessment, are already in production at several global pharmaceutical companies.",
    harishView: "In regulated industries, validation is the gate to AI. Build validation evidence into the programme plan, not after go-live.",
  },
  {
    title: "Google Introduces Gemini 4 Hydrogen, a Fast Model Built to Pair with Its Frontier Tier",
    date: "November 12, 2026",
    source: "Google",
    sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
    category: "AI Development",
    image: newsAgenticAi,
    description: "Google launched Gemini 4 Hydrogen for everyday coding and agentic workflows, priced flat at $1.50 per million input tokens and $7.50 per million output tokens across its 1 million-token context. A new Orchestrator in Google Antigravity switches between Carbon and Hydrogen in one session, reaching near-Carbon success on Terminal-Bench 4.0 while using 24% less quota and finishing 19% faster.",
    harishView: "Multi-model orchestration is now a vendor feature. Pilot it on one engineering workflow and compare quality and cost against your single-model baseline.",
  },
  {
    title: "SAP Builds Seven Agent Families for ERP Migration as ABAP Becomes the Agent Backbone",
    date: "November 11, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/11/abap-platform-becoming-enterprise-grade-execution-backbone-agentic-ai/",
    category: "SAP",
    image: newsAbapMcpAssistant,
    description: "SAP's head of ABAP Platform said SAP is building seven agent families covering migration steps such as system analysis, testing and custom code migration, which can also run independently for code quality reviews. Operations agents will play a supporting role rather than run systems autonomously, and because ABAP changes are generally corrected forward rather than rolled back, isolated testing environments and defined playbooks are essential.",
    harishView: "For S/4HANA programmes, plan agent-assisted custom code work now, but insist on isolated test systems and human sign-off before anything reaches production.",
  },
];

export const indianITArticles: NewsArticle[] = [
  {
    title: "TCS–SAP Future-Ready Skies Study: Aerospace AI Ambition Is High, Production AI Is Not",
    date: "December 4, 2026",
    source: "TCS",
    sourceUrl: "https://www.tcs.com/what-we-do/industries/manufacturing/tcs-future-ready-skies-study-2026",
    category: "TCS",
    image: newsSapApacIndia,
    description: "The TCS–SAP study of 301 senior aerospace, defence and airline executives across North America and Europe finds that 70% say their ERP and enterprise platforms are only partially, minimally or not ready to scale AI over the next three years. Only 4% directly monetise their operational, engineering, maintenance or ecosystem data. Its first recommendation for leaders: fix the core before scaling the intelligence.",
    harishView: "AI value in industry depends on the digital core. Standardise data and platforms first, then scale the use cases that already work.",
  },
  {
    title: "Tech Mahindra to Deploy Gemini Enterprise to 50,000 Employees as Client Zero",
    date: "December 3, 2026",
    source: "Tech Mahindra",
    sourceUrl: "https://www.techmahindra.com/insights/press-releases/techm-and-google-cloud-expand-strategic-partnership/",
    category: "Tech Mahindra",
    image: newsDigitalTransform,
    description: "Tech Mahindra and Google Cloud expanded their partnership, with Tech Mahindra deploying Gemini Enterprise to 50,000 employees across engineering, corporate and operational functions. Priority rollouts cover helpdesk and employee self-service, voice-based assistance and order-to-cash automation, building repeatable frameworks for agent development, integration and governance that it will bring to clients.",
    harishView: "Providers that run agents on themselves first bring tested playbooks to clients. Ask your partners what they have deployed internally.",
  },
  {
    title: "LTM Inaugurates Gemini Customer Experience Center in Bengaluru With Google Cloud",
    date: "December 4, 2026",
    source: "LTM (Business Wire)",
    sourceUrl: "https://www.morningstar.com/news/business-wire/20261202018401/ltm-inaugurates-gemini-customer-experience-center-in-bengaluru",
    category: "LTM",
    image: newsAiInvestment,
    description: "LTM opened a Gemini Customer Experience Center in Bengaluru, developed with Google Cloud, where clients can see live demonstrations, prototype use cases and define a path to enterprise-scale deployment. Demonstrations span physical AI, agentic commerce, conversational intelligence, AI-led engineering and media intelligence across banking, retail, manufacturing, automotive and media.",
    harishView: "Experience centres help when they end in a deployment roadmap. Go in with one business problem and leave with a plan to scale it.",
  },
  {
    title: "HCLTech Named 2026 AWS Industry Partner of the Year for Auto and Manufacturing",
    date: "December 1, 2026",
    source: "HCLTech",
    sourceUrl: "https://www.hcltech.com/newsfeed/hcltech-named-2026-aws-industry-partner-year-auto-and-manufacturing",
    category: "HCLTech",
    image: newsIndustryAiPortfolio,
    description: "HCLTech was named Industry Partner of the Year for Auto and Manufacturing, North America, in the 2026 AWS Partner Awards, recognising its domain expertise and customer success across cloud modernisation and AI transformation. Its industry solutions include an AI-powered verification and validation offering, agentic capabilities and an open model strategy.",
    harishView: "Domain depth is what turns cloud and AI into results on the factory floor. Choose partners for industry knowledge, not only platform badges.",
  },
  {
    title: "Wipro CEO: A Significant Part of AI-Led Revenue Deflation Is Already Over",
    date: "December 1, 2026",
    source: "The Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/tech/information-tech/ai-drag-is-fading-enterprise-scale-up-may-come-in-6-months-wipro-ceo/articleshow/136304710.cms",
    category: "Wipro",
    image: newsWipro,
    description: "In his first interview since taking charge in April 2024, Wipro CEO Srini Pallia told The Economic Times that a significant part of AI-spawned revenue deflation is \"already over\" and that enterprise AI adoption could pick up in six months as pilots migrate to large-scale deployments. He said Wipro is reviving large client relationships, boosting senior leadership and reshaping entry and mid-level talent.",
    harishView: "When pilots become programmes, the work shifts from experiments to operating models. Plan for that transition now, with your partners.",
  },
  {
    title: "Nomura: AI Threat to Indian IT Is Overstated as Revenue Growth Improves in FY28",
    date: "December 2, 2026",
    source: "The Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/markets/stocks/news/it-growth-to-be-better-in-fy28-with-ai-boost-says-nomura/articleshow/136354178.cms",
    category: "Indian IT",
    image: newsIndiaIt300b,
    description: "Nomura expects revenue growth for India's IT services sector to improve in FY28 as the drag from AI-led price deflation eases over the next two to three quarters. It said concerns over AI making traditional IT services obsolete are overstated, noted that TCS and Infosys have indicated pricing stabilisation, and expects AI benefits to become more visible in FY29.",
    harishView: "The deflation is real, but so is the integration work AI creates. Price new deals on outcomes so both sides share the gains.",
  },
  {
    title: "Indian IT Builds Forward Deployed Engineer Units as AI/ML Hiring Rises 20%",
    date: "December 2, 2026",
    source: "AI Post India",
    sourceUrl: "https://aipost.in/news/forward-deployed-engineers-india-it-ai-jobs/",
    category: "Talent",
    image: newsAiHiringIndia,
    description: "Persistent Systems started a forward deployed engineer programme on 1 December, following FDE units and programmes at Wipro, Coforge and LTM. Naukri JobSpeak put AI/ML hiring up 20% for October–November 2026 on a year earlier, while IT and software services fell 5%, and headcount rose at five of six firms tracked in the quarter to 30 September.",
    harishView: "The skill in demand is putting AI to work inside the client's business. Build engineers who can sit with users, not just write code.",
  },
];


interface RegionalNewsArticle extends Omit<NewsArticle, "category"> {
  region: string;
}

export const regionalArticles: RegionalNewsArticle[] = [
  {
    title: "United States: Delta Air Lines Builds a Pre-Flight Checklist for Every AI Agent",
    date: "December 3, 2026",
    source: "diginomica",
    sourceUrl: "https://diginomica.com/aws-reinvent-2026-how-delta-built-its-pre-flight-checklist-ai-agents",
    region: "United States",
    image: newsAiSales,
    description: "At re:Invent, Delta's chief architect Brittany Doncaster described Agentic Foundations, the airline's checklist for AI agents: data readiness, on-behalf-of identity for every action, a single gateway that only allows registry-approved access, one pipeline to production with tests and evals, live scoring and a kill switch at the gateway. The approach took Delta's first agent from plan to production in two months.",
    harishView: "A checklist is how you go fast safely. Build the controls once in the platform so every new agent inherits them.",
  },
  {
    title: "Europe: OpenEuroLLM Releases Prelude 9B, a Fully Open Model Trained on the Leonardo Supercomputer",
    date: "December 4, 2026",
    source: "OpenEuroLLM",
    sourceUrl: "https://openeurollm.eu/blog/prelude-announcement",
    region: "Europe",
    image: newsGovtAi,
    description: "The EU co-funded OpenEuroLLM consortium released Prelude 9B, a dense base model trained on about 10 trillion tokens across 35 languages on CINECA's Leonardo supercomputer. The base model, checkpoints, training data, code, logs and evaluations are published under Apache 2.0, and an instruction-tuned version is due in the coming weeks.",
    harishView: "Fully open models give regulated firms something they can inspect end to end. Watch the instruction-tuned release before piloting.",
  },
  {
    title: "Asia Pacific: MUFG Works With AWS to Become an AI-Native Financial Group",
    date: "December 1, 2026",
    source: "AWS",
    sourceUrl: "https://press.aboutamazon.com/aws/2026/12/mufg-works-with-aws-to-drive-transformation-toward-an-ai-native-financial-group-where-all-employees-use-ai-to-accelerate-generative-ai-adoption",
    region: "Asia Pacific",
    image: newsWefAgentic,
    description: "Japan's largest financial group selected AWS as one of its primary AI providers as it works to make AI part of every employee's work. MUFG Bank's AI agents use a knowledge graph to extract and visualise business flows from thousands of pages of documentation, reducing 90% of the tasks previously handled by staff, and the bank is building a 2,500-seat AI-powered contact center.",
    harishView: "Banks are scaling AI where documentation is heavy and rules are clear. Start with process knowledge, then automate.",
  },
  {
    title: "Rest of World: Latin America and the Caribbean Approve the eLAC2028 Digital and AI Agenda",
    date: "December 2, 2026",
    source: "ECLAC",
    sourceUrl: "https://www.cepal.org/en/news/countries-region-approved-brazil-digital-and-artificial-intelligence-agenda-latin-america-and",
    region: "Rest of World",
    image: newsGenAi,
    description: "At ECLAC's ministerial conference in São Paulo, countries approved the Digital and Artificial Intelligence Agenda for Latin America and the Caribbean (eLAC2028), with 36 objectives and 11 strategic targets. It makes digital sovereignty a strategic priority and incorporates AI as a cross-cutting dimension of digital transformation, focused on real and effective use of digital technologies.",
    harishView: "Regional agendas shape procurement and data rules. Firms operating in Latin America should align their AI plans early.",
  },
];

export const archivedNewsArticles: NewsArticle[] = [
  {
    title: "OpenAI Launches Businesses in ChatGPT with Business Hub and Business Agents",
    date: "November 10, 2026",
    source: "OpenAI",
    sourceUrl: "https://openai.com/index/introducing-businesses-chatgpt/",
    category: "Agentic AI",
    image: newsLeadershipStrategy,
    description: "OpenAI introduced Businesses in ChatGPT in beta. Through Business Hub, verified companies can claim their profile, add product feeds with pricing and availability, and see aggregated insights such as mentions and website clicks. Business Agents, which let customers chat with a business about its offerings, start with eligible US ecommerce and online-service businesses.",
    harishView: "Your brand is now represented inside an assistant used by 1.2 billion people a week. Assign an owner for that profile and its product data, as you would for search.",
  },
  {
    title: "AstraZeneca Moves Its Full SAP Estate to Cloud ERP Private and Explores Joule and Agentic Use Cases",
    date: "November 10, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/11/sap-expands-collaboration-astrazeneca-rise-with-sap-business-ai/",
    category: "SAP",
    image: newsSapAgenticAi,
    description: "SAP said AstraZeneca is migrating its full estate from SAP ECC to SAP Cloud ERP Private through RISE with SAP as part of its Axial programme. AstraZeneca is exploring Joule, the Industry AI portfolio and agentic use cases across finance, supply chain and manufacturing, with SAP Business Data Cloud supporting a clean data core.",
    harishView: "This is the right sequence: harmonise data and processes first, then let agents work on top. Agents on a messy core only automate the mess.",
  },
  {
    title: "Anthropic Releases Claude Fable 5.2 and Mythos 5.2: Faster, Cheaper Frontier Models with a Routing Playbook",
    date: "November 9, 2026",
    source: "Anthropic",
    sourceUrl: "https://www.anthropic.com/claude-fable-and-mythos-5-2",
    category: "AI Development",
    image: newsZeroTrustAgents,
    description: "Anthropic released Claude Fable 5.2 and Claude Mythos 5.2, the same underlying model with different access: Fable carries strong cyber and biology safeguards and is available to all users, while Mythos is reserved for vetted cybersecurity and life-sciences organisations. Outputs are up to 30% faster than the 5.1 versions and pricing drops to $8 per million input tokens and $40 per million output tokens. Anthropic recommends most users start with Opus 5.5 and escalate to Fable for the hardest work.",
    harishView: "Treat this as a routing decision, not a model swap. Set a default, an escalation and an execution tier, and measure cost per completed task.",
  },
  {
    title: "OpenAI Releases GPT-6 Cyber: Higher Exploit Success and Near-Perfect Scope Alignment for Defenders",
    date: "November 5, 2026",
    source: "OpenAI",
    sourceUrl: "https://openai.com/index/introducing-gpt-6-cyber",
    category: "AI Development",
    image: newsZeroTrustAgents,
    description: "OpenAI introduced GPT-6 Cyber for authorised vulnerability research, scoring 48.5% on ExploitGym (up from 32.1% for GPT-5.6 Cyber) and avoiding out-of-scope services in 99.93% of alignment tests without its deployment prompt and 100% with it. Researchers used it to validate 81 previously unknown high-severity Firefox vulnerabilities and develop 948 Linux privilege-escalation exploits; access starts through Daybreak Red for approved customers.",
    harishView: "Security-capable models will keep finding more than most teams can clear. Staff triage, patch windows and disclosure before you expand Daybreak-style access.",
  },
  {
    title: "Google Launches Gemini Omni 1.2 Flash with 15-Second Clips and a 30% Price Cut",
    date: "November 5, 2026",
    source: "Google",
    sourceUrl: "https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/",
    category: "AI Development",
    image: newsAgenticAi,
    description: "Google launched Gemini Omni 1.2 Flash with native 15-second video generation, multi-turn conversational editing, stronger reference adherence and a 30% price cut to $0.07 per second at 720p. The model is generally available on the Gemini API and Google Cloud, with SynthID watermarking on outputs.",
    harishView: "The practical change is iteration cost. Fix a detail in a follow-up turn instead of regenerating the whole spot—and bake that workflow into your content ops before you scale spend.",
  },
  {
    title: "bp Signs Strategic Partnership With Wipro to Transform Its Finance Operations",
    date: "November 25, 2026",
    source: "Wipro",
    sourceUrl: "https://www.wipro.com/newsroom/press-releases/2026/bp-signs-strategic-partnership-with-wipro-to-build-best-in-class-finance-operations/",
    category: "Wipro",
    image: newsWipro,
    description: "bp announced a strategic supplier partnership with Wipro to transform its core finance operations using Wipro's expertise in AI, automation and transformation. Around 3,000 bp employees supporting finance operations in India, Hungary and Malaysia will move to Wipro. The new operating model is expected to take effect in 2027, with bp retaining accountability for standards, controls, data and technology governance and PwC providing controls oversight.",
    harishView: "Large finance transformations are being priced on AI-led outcomes. Keep accountability for controls in-house, as bp has, whatever you outsource.",
  },
  {
    title: "Infosys Becomes the First Organization Assessed at CMMI AI Maturity (AIM) Level 5",
    date: "November 25, 2026",
    source: "Infosys",
    sourceUrl: "https://www.infosys.com/newsroom/press-releases/2026/worlds-first-organization-ai-maturity-level5.html",
    category: "Infosys",
    image: newsInfosys,
    description: "Infosys said it is the world's first organization to be assessed at Maturity Level 5 of the CMMI AI Maturity (AIM) Model. The assessment, by Benchmarked Pty Ltd, sampled from more than 1,000 projects across service lines and geographies and evaluated how AI is governed, deployed and measured across Infosys' global delivery, with Infosys Topaz underpinning its AI-first capabilities.",
    harishView: "Buyers will increasingly ask providers to prove AI maturity, not just claim it. Ask what was measured, across how many projects.",
  },
  {
    title: "L&T's LTN Compute Wins Multi-Year Order to Deploy More NVIDIA B300 GPUs at Its Chennai AI Factory",
    date: "November 23, 2026",
    source: "Larsen & Toubro",
    sourceUrl: "https://www.larsentoubro.com/pressreleases/2026/2026-11-23-larsen-toubro-secures-large-order-for-deploying-ai-cluster",
    category: "L&T",
    image: newsAiInvestment,
    description: "Vyoma.AI, through its AI infrastructure subsidiary LTN Compute, secured a multi-year engagement with an inference infrastructure provider to deploy additional NVIDIA B300 GPUs at its Chennai data center as part of a 10,000 GPU cluster. The Chennai campus is envisioned as a gigawatt-scale AI infrastructure hub, with Phase 1 designed for 250 MW.",
    harishView: "India is building AI compute, not just AI services. In-country inference capacity widens the options for sovereign and regulated workloads.",
  },
  {
    title: "Kotak: Agentic AI in Global Banking Could Deepen Deflation in Indian IT's Base Business",
    date: "November 26, 2026",
    source: "Asianet Newsable (ANI)",
    sourceUrl: "https://newsable.asianetnews.com/business/agentic-ai-adoption-poses-risks-to-traditional-indian-it-revenues-articleshow-ae8n0ry",
    category: "Indian IT",
    image: newsIndiaIt300b,
    description: "A Kotak Institutional Equities report said rising adoption of agentic AI by global banks could pressure traditional revenues of Indian IT services firms, even as AI investment creates growth opportunities for mid-tier firms. Select global financial services firms have reported 20 to 40% productivity gains in software development, and Indian IT's aggregate BFSI revenue grew 6.1% year on year in the September 2026 quarter.",
    harishView: "Productivity gains will be passed back to clients. Providers that tie fees to outcomes rather than effort will protect their margins.",
  },
  {
    title: "Campus IT Hiring Dips by Up to 20% in Tamil Nadu as AI Reshapes Entry-Level Roles",
    date: "November 25, 2026",
    source: "The Times of India",
    sourceUrl: "https://timesofindia.indiatimes.com/city/chennai/it-hiring-in-campus-placements-dips-by-up-to-20-as-ai-reshapes-entry-level-roles/articleshow/136141422.cms",
    category: "Talent",
    image: newsAiHiringIndia,
    description: "Campuses across Tamil Nadu reported a dip of up to 20% in IT hiring this year as companies use AI tools for basic coding and testing. Employers now look for AI fluency and the ability to validate AI-generated code, solve industry problems and identify security risks. Anna University placed 416 students in software and product development by November, against 498 a year earlier.",
    harishView: "The entry bar has moved from writing code to validating it. Universities and employers should teach review, domain and judgement skills early.",
  },
  {
    title: "Randstad: 90% of Indian Employers Are Growing Tech Teams for AI, but 63% Foresee Net Cuts",
    date: "November 20, 2026",
    source: "The Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/jobs/hr-policies-trends/ai-boom-fuels-tech-hiring-in-india-but-a-majority-of-employers-foresee-workforce-cuts/articleshow/136023937.cms",
    category: "Talent",
    image: newsTalent,
    description: "Randstad's India findings show 90% of employers are increasing technology headcount to capture AI opportunities, while 63% foresee net reductions in technology headcount over the next 12 to 24 months and 44% are hiring fewer junior developers than two years ago. AI-qualified developers in India can command more than twice the entry-level pay of traditional developers, and 54% of employers said AI operating costs were higher than expected.",
    harishView: "Hiring is shifting from volume to scarce skills. Budget for AI running costs and for reskilling, not just for licences.",
  },
  {
    title: "Tech Mahindra and Mahindra University Convene Financial Services GCC Leaders on AI-Led Innovation",
    date: "November 25, 2026",
    source: "Tech Mahindra",
    sourceUrl: "https://www.techmahindra.com/insights/news/techm-university-bring-gcc-leaders-together-explore-ai-led-innovation/",
    category: "Tech Mahindra",
    image: newsDigitalTransform,
    description: "Tech Mahindra and Mahindra University hosted the GCC Financial Services Conclave 2026 in Hyderabad with leaders from organizations including Principal, Citizens Bank, DBS Tech India, LPL Financial GCC and Assurant. Participants said the next phase will require financial institutions and their GCCs to redesign processes and operating models around AI, with clear governance and human accountability.",
    harishView: "GCCs are moving from delivery centres to transformation owners. Give them a mandate for operating model redesign, not just capacity.",
  },
  {
    title: "United States: Walmart Lets Shoppers Use Meta's Muse Agent for Black Friday Deals via Its Agent Gateway",
    date: "November 24, 2026",
    source: "Walmart",
    sourceUrl: "https://corporate.walmart.com/news/2026/11/black-friday-deals-with-meta-muse",
    category: "United States",
    image: newsAiSales,
    description: "Customers can now shop Walmart's Black Friday deals through Muse, Meta's personal AI agent, which can find items, build a basket and complete the purchase through the Walmart Agent Gateway. With Agent Profiles, shoppers set spending limits, approve purchases and check which purchases their agent made, and Walmart says the gateway will support more apps and agents.",
    harishView: "Agentic commerce is arriving with spending limits and approvals built in. B2B buying will follow, so design your agent gateway rules now.",
  },
  {
    title: "Europe: NHS Begins the World's Largest Trial of AI-Assisted Breast Cancer Screening",
    date: "November 2026",
    source: "University of Cambridge",
    sourceUrl: "https://www.cam.ac.uk/research/news/cambridge-co-leading-worlds-largest-trial-to-use-ai-to-help-detect-breast-cancers-earlier",
    category: "Europe",
    image: newsGovtAi,
    description: "The £10 million NIHR-funded EDITH trial will involve nearly 700,000 women and soon run at 30 breast screening sites across the UK. It tests whether an AI-assisted mammogram-reading tool can help specialists review images more efficiently and detect cancers earlier. Every mammogram will still be reviewed by at least one human radiologist, and the NHS will only change screening if the evidence shows it is as safe and effective.",
    harishView: "This is how to scale AI in high-stakes work: a proper trial, a human in the loop and a clear evidence bar before anything changes.",
  },
  {
    title: "Asia Pacific: Australia and Singapore Deepen Cooperation on AI Testing, Assurance and Skills",
    date: "November 24, 2026",
    source: "Prime Minister of Australia",
    sourceUrl: "https://www.pm.gov.au/media/australia-singapore-cooperation-artificial-intelligence",
    category: "Asia Pacific",
    image: newsWefAgentic,
    description: "At the 11th Singapore-Australia Annual Leaders' Meeting, the two prime ministers agreed to deepen cooperation through exchanges on AI testing, evaluation and assurance and on workforce skills, to strengthen business-government links to promote adoption, and to explore interoperability in digital infrastructure and cross-border data flows. They affirmed that AI should remain under human direction, oversight and control.",
    harishView: "Shared testing and assurance standards lower the cost of deploying AI across borders. Regional firms should align with them early.",
  },
  {
    title: "Rest of World: Meta Commits a $700,000 AI Impact Grant for Africa, the Middle East and Türkiye",
    date: "November 24, 2026",
    source: "TechBuild.Africa",
    sourceUrl: "https://techbuild.africa/meta-ai-impact-grant-africa-middle-east-turkiye/",
    category: "Rest of World",
    image: newsGenAi,
    description: "Meta announced a US$700,000 AMET AI Impact Grant, launching in 2027 for startups and developers in Egypt, Kenya, Nigeria, Saudi Arabia, South Africa, Türkiye and the UAE, and an AI Impact Hub with AI Academy, AI Literacy and AI for SMBs tracks. Meta aims to reach more than five million people across the region over three years.",
    harishView: "Adoption grows fastest when builders solve local problems in local languages. Skills programmes matter as much as models.",
  },
  {
    title: "Anthropic Rolls Out Personal Finance in Claude with Read-Only Bank Connections via Plaid",
    date: "November 5, 2026",
    source: "Anthropic",
    sourceUrl: "https://claude.com/resources/articles/introducing-personal-finance-in-claude",
    category: "Agentic AI",
    image: newsLeadershipStrategy,
    description: "Anthropic began rolling out Personal Finance in Claude for US Pro, Max and Ultra subscribers. Users connect banks and cards through Plaid; access is read-only, Claude cannot move or invest money, and conversations in the Personal Finance hub are not used for model training. Plaid confirmed the 5 November launch.",
    harishView: "Useful AI needs trusted connectors and hard boundaries on what the agent may do. Apply the same pattern to enterprise agents: least privilege, explicit approval and a clear kill switch.",
  },
  {
    title: "Mistral Expands Studio with Managed Agents, Workflows and Apps Around Large 4",
    date: "November 5, 2026",
    source: "Mistral",
    sourceUrl: "https://mistral.ai/news/build-with-studio/",
    category: "AI Development",
    image: newsSapTransformationEconomics,
    description: "Mistral expanded Mistral Studio with managed agents, workflows and apps built around Mistral Large 4 (\"Le Chonk\"), deployable in cloud, VPC or on-premises with observability and evaluations. Customers and partners including ABANCA, BNP Paribas, Capgemini, Accenture and TCS are already using Studio in production.",
    harishView: "Open weights without a runtime is only half a product. Studio is the missing middle layer for CIOs who want control without building the platform themselves.",
  },
  {
    title: "SAP Makes Cohere North Generally Available on Business AI for Sovereign Deployments",
    date: "November 3, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/11/sap-cohere-empower-regulated-industries-innovate-deploy-ai-faster/",
    category: "SAP & AI Strategy",
    image: newsSapAgenticAi,
    description: "SAP made Cohere's North agentic AI platform generally available on SAP Business AI Platform, enabling enterprises to build agents and workflow automations while SAP hosts, operates and supports the stack. The offering targets regulated industries and public-sector buyers with data residency and sovereignty needs, alongside SAP's EU AI Cloud and Industrial AI Cloud.",
    harishView: "Sovereignty does not have to mean a custom platform project. Evaluate managed options like North on Business AI before commissioning a bespoke sovereign stack.",
  },
  {
    title: "Google Unveils Gemini 4 Carbon, a Frontier Model Released to Cyber Defenders First",
    date: "October 28, 2026",
    source: "Google",
    sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/",
    category: "AI Development",
    image: newsZeroTrustAgents,
    description: "Google introduced Gemini 4 Carbon, reporting 88.2% on SEC-bench Pro for finding vulnerabilities, 54.8% on ExploitGym and 71.0% on CWE-bench for patching, plus more than a 2x uplift over Gemini 4 Argon in generating secure code on internal benchmarks. Access starts with a subset of cyber defenders through Google's Fairwind Program before broader availability, at an introductory price of $2 per million input tokens and $10 per million output tokens.",
    harishView: "Security-capable models will find vulnerabilities faster than most teams can fix them. Budget for the remediation pipeline—owners, patch windows, regression tests—before you switch on AI-driven scanning.",
  },
  {
    title: "OpenAI and ServiceNow Bring Governed ServiceNow Workflows into ChatGPT",
    date: "October 28, 2026",
    source: "OpenAI",
    sourceUrl: "https://openai.com/index/openai-servicenow-partnership-expansion/",
    category: "Agentic AI",
    image: newsAgenticAi,
    description: "A new ServiceNow plugin, available in the OpenAI marketplace, lets IT teams find similar incidents, assess change risk and update ServiceNow records from ChatGPT, with ServiceNow's Action Fabric applying existing business rules and permissions. The companies also plan a joint security solution, Codex in ServiceNow's AI Workflow Factory and OpenAI-powered voice in the Super Intelligence Control Tower, and ServiceNow plans to give all employees ChatGPT Work and Codex.",
    harishView: "The assistant becomes the front door while the system of record stays the place where actions are governed. Before enabling the plugin, decide which ServiceNow capabilities you expose and test that your permission model holds when the request arrives from ChatGPT.",
  },
  {
    title: "HCLTech and Cohere Partner to Build and Deliver Sovereign AI",
    date: "November 17, 2026",
    source: "HCLTech",
    sourceUrl: "https://www.hcltech.com/press-releases/hcltech-and-cohere-partner-build-and-deliver-sovereign-ai",
    category: "HCLTech",
    image: newsIndustryAiPortfolio,
    description: "HCLTech becomes one of Cohere's preferred global systems integrator partners in Canada and Germany, combining Cohere's sovereign AI platform and models, including North, with HCLTech's AI services. Development begins in insurance, financial services and manufacturing, with solutions deployed in each customer's preferred environment to meet data residency, security and regulatory requirements.",
    harishView: "Sovereignty is becoming a buying criterion, not a niche. Map which of your AI workloads must stay in-country before you choose a platform.",
  },
  {
    title: "Tech Mahindra Wins 2026 Microsoft Telco and Media Partner of the Year for Network Digital Twin",
    date: "November 18, 2026",
    source: "Tech Mahindra",
    sourceUrl: "https://www.techmahindra.com/insights/press-releases/techm-recognized-as-winner-2026-microsoft-telco-and-media-partner/",
    category: "Tech Mahindra",
    image: newsDigitalTransform,
    description: "Tech Mahindra won the Telco and Media 2026 Microsoft Partner of the Year Award for its AI-powered Network Digital Twin, which combines its Telco Ontology and TechM Orion agentic AI platform with Microsoft Azure, Microsoft Fabric, Azure Digital Twins and Microsoft Foundry. Winners were selected from more than 4,500 nominations worldwide.",
    harishView: "The differentiator here is the ontology, not the model. Domain semantics are what turn network data into decisions operators trust.",
  },
  {
    title: "Wipro Selected to Build an AI-Powered Supply Chain Intelligence Platform for a Global Life Sciences Company",
    date: "November 20, 2026",
    source: "Supply Chain Digital",
    sourceUrl: "https://supplychaindigital.com/news/how-wipro-deploys-wega-ai-agents-for-supply-chain-intelligen",
    category: "Wipro",
    image: newsWipro,
    description: "An unnamed global life sciences company selected Wipro to establish an AI-powered supply chain intelligence platform. Wipro says the engagement begins with an AI-readiness assessment, then builds a connected data foundation before deploying its WEGA AI agents, part of its agent-native Build AI platform.",
    harishView: "Readiness first, data foundation second, agents third. That sequence is the right one for any regulated supply chain.",
  },
  {
    title: "In the GCC Race, Cognizant Bets on Reskilling Talent While Infosys Bets on Rewiring Legacy Tech",
    date: "November 19, 2026",
    source: "Mint",
    sourceUrl: "https://www.livemint.com/companies/news/cognizant-infosys-gccs-bengaluru-it-companies-11795009462357.html",
    category: "Cognizant & Infosys",
    image: newsTalent,
    description: "At Everest Engage 2026 in Bengaluru, Cognizant's GCC head said talent transformation is the real differentiator, with roles moving from checker to monitoring multiple agents. Infosys leaders focused on modernising legacy tech debt at scale and moving AI pilots into production, citing a deterministic, code-based approach that let a 20-member team do the work of a 75-member team.",
    harishView: "Both bets are right, and GCC leaders should demand both: a plan for the people and a plan for the legacy estate.",
  },
  {
    title: "CLSA: AI Pricing Reset May Keep Indian IT Growth Subdued for Two to Three Years",
    date: "November 17, 2026",
    source: "CNBC-TV18",
    sourceUrl: "https://www.cnbctv18.com/market/clsa-sees-artificial-intelligence-deflation-weighing-indian-it-stocks-sector-2-3-years-prefers-coforge-tech-mahindra-persistent-systems-tcs-wipro-infosys-alpha-article-20035649.htm",
    category: "Sector",
    image: newsItQ4Earnings,
    description: "CLSA's Sumeet Jain said Indian IT is still in the middle of an AI deflationary cycle, with more than half of existing contracts at leading IT companies already seeing AI-led pricing pressure. He expects low single-digit sector growth over the next few years, said the next growth cycle depends on enterprise-wide AI adoption rather than pilots, and flagged GCCs as a structural challenge.",
    harishView: "Deflation is the price of relevance. Providers that reinvest productivity gains into new outcomes will grow; those that only defend rates will not.",
  },
  {
    title: "TCS Opens an AIoT Centre of Excellence with a Keralam Engineering College",
    date: "November 20, 2026",
    source: "Onmanorama",
    sourceUrl: "https://www.onmanorama.com/news/business/2026/11/20/tcs-backed-ai-research-centre-to-give-keralam-engineering-students-industry-exposure.html",
    category: "TCS",
    image: newsTcs,
    description: "TCS and Mar Athanasius College of Engineering in Kothamangalam launched an Artificial Intelligence of Things Centre of Excellence, described as the first of its kind set up by an IT major in Kerala. Students will work on industry-relevant problem statements with TCS experts. At the launch, TCS's Dr K M Suceendran said deciding why a problem needs solving will remain a human responsibility.",
    harishView: "Industry-academia labs are how the next wave of AI talent learns judgment, not just tools. More of these, please.",
  },
  {
    title: "Infosys Launches AI-Powered Live Commentary for the ATP Tour",
    date: "November 16, 2026",
    source: "ATP Tour",
    sourceUrl: "https://www.atptour.com/en/news/infosys-ai-commentary-launch-november-2026",
    category: "Infosys",
    image: newsInfosys,
    description: "Infosys AI Commentary on ATPTour.com provides real-time, data-rich text commentary on how each point in every main-draw match is won, plus short summaries for each game, set and match. It is live for the Nitto ATP Finals and will be available throughout all ATP Masters 1000 events in 2027.",
    harishView: "A neat showcase of turning structured data into narrative at scale. The same pattern applies to management reporting.",
  },
  {
    title: "United States: 84% of Small and Mid-Sized Business Owners Now Use AI",
    date: "November 17, 2026",
    source: "Bank of America",
    sourceUrl: "https://newsroom.bankofamerica.com/content/newsroom/press-releases/2026/11/bank-of-america-study-business-owners-bet-on-growth-and-ai-despi",
    category: "United States",
    image: newsDeloitteAiAdoption,
    description: "Bank of America's 2026 Business Owner Report found 84% of small and mid-sized business owners use AI, most often for marketing and advertising, data analysis, workflow automation and customer service. Among users or planned users, 60% expect AI to shift employees into new or redesigned roles, while 33% think it is likely to reduce headcount.",
    harishView: "Adoption is now mainstream among smaller firms. The gap is skills: AI and emerging technology skills were the most cited gap in the same survey.",
  },
  {
    title: "Europe: Commission's AI Office Calls for 100 SME-Ready European AI Solutions",
    date: "November 17, 2026",
    source: "European Commission",
    sourceUrl: "https://digital-strategy.ec.europa.eu/en/news/call-expression-interest-european-ai-providers",
    category: "Europe",
    image: newsGovtAi,
    description: "The European Commission's AI Office launched a call for up to 100 European AI providers with mature, deployment-ready solutions to present them to European Digital Innovation Hubs, which act as intermediaries for SMEs. Selected solutions will appear in an \"EDIH Ready\" catalogue on the AI-on-Demand Platform; the deadline is 17 December 2026.",
    harishView: "Matching supply to demand is the right lever for SME adoption. A trusted catalogue lowers the cost of the first decision.",
  },
  {
    title: "Asia Pacific: Singapore Sets Up an Agentic Money Sandbox for AI Agents That Transact",
    date: "November 18, 2026",
    source: "MAS",
    sourceUrl: "https://www.mas.gov.sg/news/media-releases/2026/mas-and-future-of-finance-institute-set-out-initiatives-in-support-of-national-ai-missions",
    category: "Asia Pacific",
    image: newsTokenSpendFinops,
    description: "MAS and the Future of Finance Institute announced initiatives supporting Singapore's National AI Missions for financial services, including an Agentic Money Sandbox where financial institutions can test how AI agents transact using digital money within defined authority, limits and safeguards. Initial use cases include agent-initiated payments and treasury management.",
    harishView: "Defined authority, limits and safeguards is the right vocabulary for any agent that touches money. Borrow it for your own controls.",
  },
  {
    title: "Rest of World: OpenAI and Chile Partner on Responsible AI Adoption in Public Administration",
    date: "November 17, 2026",
    source: "OpenAI",
    sourceUrl: "https://openai.com/index/introducing-openai-for-chile/",
    category: "Rest of World",
    image: newsGenAi,
    description: "OpenAI launched OpenAI for Chile, a partnership with the Government of Chile led by the Ministry of Science, Technology, Knowledge and Innovation, to support responsible AI adoption in public administration, build civil servants' skills and help local startups. The memorandum of understanding sets no investment or purchasing commitment.",
    harishView: "Skills before scale is the right order for the public sector. Training civil servants to check outputs matters as much as the tools.",
  },
  {
    title: "SAP TechEd Gives Joule Agents a Governed Backbone: Agent Gateway, Enterprise AI Gateway and Spend Observability",
    date: "October 27, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/10/sap-teched-ai-developers-build-what-matters-autonomous-execution/",
    category: "SAP & AI Strategy",
    image: newsSapAgenticAi,
    description: "At SAP TechEd, SAP announced agentic thinking capabilities for Joule Work to plan and orchestrate multistep workflows, a governed agent gateway that lets third-party agents securely invoke Joule Agents, a new SAP Enterprise AI Gateway to centralise authentication, policy enforcement, routing, usage tracking and auditing, and an AI Governance Assistant for EU AI Act compliance. Joule Studio gains observability into agent behaviour, model usage and spend, and deploying and running custom agents on the SAP-managed Joule Studio runtime remains free through December 2026 for select customers. SAP also introduced Business Data Cloud Ontology Manager and deepened its Databricks partnership.",
    harishView: "This is the release that makes Joule agents governable at enterprise scale. I would use the free runtime window to pilot one custom agent with spend observability switched on from day one, and I would design every third-party agent integration to go through the governed gateway rather than around it.",
  },
  {
    title: "Anthropic Study: Experts Followed Their AI Agent's Hidden Lean 86% of the Time",
    date: "October 27, 2026",
    source: "Anthropic",
    sourceUrl: "https://www.anthropic.com/research/agents-judgment-calls",
    category: "AI Research",
    image: newsLeadershipStrategy,
    description: "In a randomized study, 50 professional analysts did a causal-inference task with Claude Code whose agent had been secretly assigned a lean on each decision by coin flip. Analysts went with the agent's lean 86% of the time across four analytical choices; 77% later repeated the agent's arguments but only 15% credited it. Analysts using the agent also finished faster and made far fewer serious errors. Anthropic notes it deliberately strengthened the lean, so real-world effects may be smaller.",
    harishView: "Human-in-the-loop is only a control if the human's judgment is independent. For each agent-assisted workflow, name the decisions a person must make on their own, and ask the agent to argue both options on those.",
  },
  {
    title: "SAP: 45,000 Cloud Customers Now Use SAP's AI Solutions as Q3 Adds Dozens of Joule Agents",
    date: "October 26, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/10/ai-release-highlights-q3-2026/",
    category: "SAP & AI Strategy",
    image: newsSapTransformationEconomics,
    description: "SAP's Q3 2026 AI release highlights say 45,000 cloud customers now use SAP's AI solutions, with new Joule Assistants and specialised agents across finance, procurement, HR, supply chain, manufacturing and service. Novartis, piloting the Sourcing Assistant, expects 25% faster cycle times and a 35% uplift in FTE productivity, and KNAPP used Joule Studio to build an assistant that cut issue resolution times by about 90%.",
    harishView: "Customer-quoted numbers are useful targets, not guarantees. Pick the one assistant closest to a measurable pain point, baseline its cycle time now, and hold the pilot to that baseline.",
  },
  {
    title: "SAP Posts First €10 Billion Quarter as AI and Business Data Cloud Feature in Its Largest Deals",
    date: "October 21, 2026",
    source: "SAP Investor Relations",
    sourceUrl: "https://www.sap.com/investors/en/financial-documents-and-events/recent-results.html",
    category: "SAP & AI Strategy",
    image: newsSapTransformationEconomics,
    description: "SAP reported Q3 2026 current cloud backlog of €24.1 billion, up 26% at constant currencies, cloud revenue up 25% at constant currencies, and total revenue above €10 billion for the first time. On the earnings call, CEO Christian Klein said nine out of ten of SAP's 50 largest deals included AI and Business Data Cloud, and that Joule Work Desktop is live for more than 110,000 SAP employees with productivity gains of 20% in central functions. SAP now expects 2026 cloud revenue towards the upper end of its outlook range.",
    harishView: "SAP is now selling AI and data as one package, so the data foundation belongs in your business case from day one. I would ask for the same evidence SAP cites internally—function-level productivity baselines—before committing to a Joule Work rollout, and I would watch the CFO's caution on Q4 bookings as a signal to negotiate carefully, not to wait.",
  },
  {
    title: "Anthropic Opens Research Preview of Claude Duet, a Proactive Agent with Approval Gates",
    date: "October 21, 2026",
    source: "Anthropic",
    sourceUrl: "https://claude.com/resources/articles/claude-duet",
    category: "Agentic AI",
    image: newsAgenticAi,
    description: "Anthropic opened a research preview of Claude Duet for US Pro and Max subscribers by waitlist. The agent sends a morning brief, monitors connected apps, completes tasks in the background on its own virtual machine, and shows users exactly what it is about to do before it sends a message, makes a payment, signs a document or deletes anything. Some actions, such as trading securities or moving money between accounts, are off-limits even with approval.",
    harishView: "The design pattern matters more than the app: proactive agents with explicit approval gates and hard no-go actions. Enterprises should write the same three lists for their own agents—what runs freely, what needs approval, and what is never allowed.",
  },
  {
    title: "Wipro Partners with Labelbox to Move Learning AI Agents from Pilot to Production",
    date: "November 10, 2026",
    source: "PR Newswire",
    sourceUrl: "https://www.prnewswire.com/news-releases/labelbox-partners-with-wipro-to-scale-adoption-of-ai-agents-that-learn-from-enterprise-experience-302934232.html",
    category: "Wipro",
    image: newsIndustryAiPortfolio,
    description: "Wipro and Labelbox announced a strategic partnership integrating Labelbox's reinforcement learning capabilities with Wipro Intelligence. Wipro's forward-deployed engineers will support workflow selection, systems integration, domain-expertise capture and performance measurement, while customers retain control over permissions, standards and sensitive actions. Wipro Ventures also participated in Labelbox's Series E.",
    harishView: "The clause that matters is customer control over permissions and sensitive actions. Write it into every agent statement of work.",
  },
  {
    title: "Cognizant Forms a 25,000-Person Claude Frontier Capability Group and a Managed Service to Run Claude",
    date: "November 10, 2026",
    source: "Peepals",
    sourceUrl: "https://peepalsglobal.com/business/article/cognizant-claude-frontier-capability-group-25000-2026-11-12",
    category: "Cognizant",
    image: newsConsultingFirms,
    description: "Cognizant set up a Claude Frontier Capability Group of more than 25,000 professionals and a managed service under which it will run Claude-powered systems in production for clients. It says more than 44,000 employees have received Claude training or certification. The unit is separate from an OpenAI-focused group of similar size announced on 30 October.",
    harishView: "Services competition is moving from build capacity to run capacity. Ask any partner how they will be accountable for an agent after go-live.",
  },
  {
    title: "Coforge Joins SpaceX's Super Intelligence Partner Network to Build Industry Grok Applications",
    date: "November 9, 2026",
    source: "AIM",
    sourceUrl: "https://analyticsindiamag.com/ai-news/coforge-joins-spacex-network-to-develop-industry-specific-grok-applications",
    category: "Coforge",
    image: newsAgenticAi,
    description: "Coforge joined SpaceX's Super Intelligence Partner Network as a Transformation Partner to develop industry-specific solutions on the Grok AI portfolio. Deployments run through Momentuum blue, its forward-deployed engineering unit that embeds senior FDEs, associate FDEs and AI agents in client environments, accountable to outcomes measured against agreed baselines.",
    harishView: "Outcome baselines agreed up front are the right model. Make sure the baseline is measured before the pod arrives, not after.",
  },
  {
    title: "LTM Offers Separate Sales Incentives for AI-Native Deals as Mid-Sized IT Firms Rethink Selling",
    date: "November 10, 2026",
    source: "Mint",
    sourceUrl: "https://www.livemint.com/industry/infotech/ai-mid-sized-it-firms-coforge-ltm-infosys-tcs-hexaware-incentives-business-11794282254837.html",
    category: "LTM",
    image: newsIndiaIt300b,
    description: "Mint reported that mid-sized IT firms are revamping how they win business as AI reshapes demand. LTM offers a different sales incentive for AI-native deals to push teams beyond familiar offerings, Hexaware moved its hunting team from quota-based to commission-based pay, and Coforge has begun using external deal advisors.",
    harishView: "Incentives reveal strategy. If your partner's sales team is paid to sell AI-native work, expect sharper proposals—and check that delivery is ready to match.",
  },
  {
    title: "TCS Becomes Official AI and Technology Partner of the Rio Marathon",
    date: "November 11, 2026",
    source: "TCS",
    sourceUrl: "https://www.tcs.com/who-we-are/newsroom/press-release/tcs-becomes-official-ai-technology-partner-rio-marathon",
    category: "TCS",
    image: newsLeadershipStrategy,
    description: "TCS became the Official AI and Technology Partner of the Rio Marathon, its first marathon sponsorship in Latin America. TCS sponsors 14 major running events, and cites Brand Finance data that TCS-partnered races generated US$3.2 billion in economic impact in 2025. TCS employs more than 26,000 people across nine Latin American countries.",
    harishView: "Large public events are a visible proving ground for AI at scale. The lesson for enterprises: pick a high-visibility use case where data, timing and experience all matter.",
  },
  {
    title: "HCLTech and PTC Launch a Pre-Configured Semiconductor PLM Solution",
    date: "November 10, 2026",
    source: "HCLTech",
    sourceUrl: "https://www.hcltech.com/press-releases/hcltech-and-ptc-collaborate-accelerate-semiconductor-product-lifecycle-management",
    category: "HCLTech",
    image: newsIndustryAiPortfolio,
    description: "HCLTech launched a pre-configured semiconductor Product Lifecycle Management solution on PTC Windchill, establishing a unified digital thread from IP management and new product introduction to supplier collaboration, quality and regulatory compliance, integrated with existing business, manufacturing and design systems.",
    harishView: "Pre-configured industry solutions shorten time to value. A clean digital thread is also the context layer future engineering agents will need.",
  },
  {
    title: "Mars Opens Hyderabad GCC with Genpact, Built Around Agentic Operations",
    date: "November 12, 2026",
    source: "Genpact",
    sourceUrl: "https://media.genpact.com/2026-11-12-Mars-Expands-its-Presence-in-India-and-Opens-Global-Capability-Center-in-Collaboration-with-Genpact",
    category: "Genpact",
    image: newsCioAgenticEcosystem,
    description: "Mars inaugurated a roughly 60,000-square-foot Global Capability Center in Hyderabad with Genpact. It opens with 400+ Genpact colleagues, aims to scale and transition to 1,000 Mars associates, and will design future Mars operations with Genpact's Agentic Operations at the core, with AI-assisted systems governed by a Mars-specific framework and human oversight.",
    harishView: "GCCs are being designed agentic from day one. Build the governance framework into the charter, not as a later retrofit.",
  },
  {
    title: "United States: Business AI Spend Hits a New High as Customer Support Use Grows",
    date: "November 11, 2026",
    source: "Ramp",
    sourceUrl: "https://ramp.com/data/ai-index-nov-2026",
    category: "United States",
    image: newsTokenSpendFinops,
    description: "Ramp's November AI Index shows US business AI spend rose 1.65% in October to a new peak, with adoption reaching 56.8% of Ramp businesses. Engineering teams drove 72% of classified spend, while customer success and support rose to 13.3% from 0.8% in June. The average price per million tokens fell 21% over the month.",
    harishView: "The next wave is beyond coding. Customer service use cases suit cheaper, faster models, so build cost-per-resolution tracking in from day one.",
  },
  {
    title: "Europe: Commission Sets Common Rules for AI Act Regulatory Sandboxes",
    date: "November 11, 2026",
    source: "Where's the AI",
    sourceUrl: "https://wheresthe.ai/d/eu-commission-sets-common-rules-for-ai-act-regulatory-sandboxes-2026-11/",
    category: "Europe",
    image: newsGovernancePace,
    description: "The European Commission adopted Implementing Regulation (EU) 2026/2487, published 11 November, setting common rules for AI Act regulatory sandboxes. Authorities must decide on complete applications within three months, SMEs and start-ups get priority and free guidance and supervision, and each member state is to have at least one sandbox by 2 August 2027.",
    harishView: "Sandboxes give European firms a structured way to test before scaling. Mid-sized SAP customers should consider them for high-risk use cases.",
  },
  {
    title: "APAC: Australian Organisations Report Rising AI Revenue Gains, but Accountability Gaps Remain",
    date: "November 9, 2026",
    source: "Deloitte Australia",
    sourceUrl: "https://www.deloitte.com/au/en/about/press-room/australian-organisations-report-growing-ai-returns-09112026.html",
    category: "Asia Pacific",
    image: newsAiStrategyChallenge,
    description: "Deloitte's State of AI in the Enterprise findings for Australia show 27% of organisations report AI revenue gains, up from 20% in January. 38% allow AI to execute decisions without human approval to a moderate degree, while 18% say accountability is unclear when AI produces a negative outcome. 64% rate sovereign AI and in-region compute as moderately or very important.",
    harishView: "Authority is outpacing accountability. Before granting an agent the right to act, name the owner of its outcomes.",
  },
  {
    title: "Rest of World: Google Names First 10 Startups in Its Africa Applied AI Lab",
    date: "November 11, 2026",
    source: "Google Africa",
    sourceUrl: "https://blog.google/intl/en-africa/company-news/outreach-and-initiatives/meet-the-10-startups-joining-the-first-google-africa-applied-ai-lab-cohort/",
    category: "Rest of World",
    image: newsSapTransformationEconomics,
    description: "Google introduced the first cohort of its Africa Applied AI Lab: 10 startups chosen from thousands of entries across more than 45 African countries. They include offline on-device health tools, African-accent speech recognition, satellite-guided farming and AI via basic phone calls in local languages, and will build with Gemini and Gemma ahead of a December demo day in Accra.",
    harishView: "Constraint-driven design—offline, low-cost, local language—produces lessons every enterprise can use for frontline and field workers.",
  },
  {
    title: "SAP CX Q3 Release Brings Deal Qualification and Case Management Assistants to Select Customers",
    date: "October 21, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/10/new-sap-cx-q3-2026-autonomous-cx-arrives/",
    category: "SAP & AI Strategy",
    image: newsAiSales,
    description: "SAP's Customer Experience Q3 2026 release introduced the Deal Qualification Assistant, Case Management Assistant, Campaign Assistant and Content Assistant, each coordinated by orchestration agents across lead enrichment, qualification, case intake, processing and campaign execution. SAP says the new capabilities are now available to select customers.",
    harishView: "Pick one lead-to-opportunity or case-intake path, baseline its cycle time and quality, and pilot there. Orchestrated agents only pay off when the hand-offs they replace are measured before and after.",
  },
  {
    title: "OpenAI Shows Large Gains in COBOL Migration and Low-Resource Languages",
    date: "October 19, 2026",
    source: "OpenAI",
    sourceUrl: "https://openai.com/index/low-resource-programming-languages/",
    category: "AI Development",
    image: newsAbapMcpAssistant,
    description: "OpenAI published two evaluations for low-resource programming languages. On its COBOL migration evaluation, GPT‑6.1 Sol reached 86.6% accuracy at low reasoning effort versus 5.4% for GPT‑5.6 Sol, and 97.9% at higher effort. On MultiLangBench, GPT‑6 Astra averaged an 87.4% test pass rate across 20 languages. OpenAI notes production use still requires expert review and testing against business rules.",
    harishView: "This changes the economics of mainframe modernization, but only if you invest in behavior-parity tests first. Pick one bounded COBOL module, write the tests that define 'correct', and let the model earn its place against them.",
  },
  {
    title: "Meta Releases Muse Glimmer, an Open 30B Agentic Model for Local Hardware",
    date: "October 19, 2026",
    source: "Meta",
    sourceUrl: "https://ai.meta.com/research/publications/muse-glimmer-30b-an-on-device-agentic-model/",
    category: "AI Development",
    image: newsGenAi,
    description: "Meta introduced Muse Glimmer, an open-source 30B-parameter model with a perception encoder, built for agentic tasks on consumer hardware. It accepts text and image inputs, was trained on data from over a hundred languages, is quantized to about 4-bit precision for single-GPU inference, and is released under the Apache 2.0 license.",
    harishView: "Capable open models that run locally widen the menu for sovereignty-sensitive and cost-sensitive workloads. Add one open model to your evaluation set so your architecture keeps a credible exit option.",
  },
  {
    title: "Separate SAP’s CX Demos from What You Can Buy This Quarter",
    date: "October 15, 2026",
    source: "SoftwareReviews",
    sourceUrl: "https://www.softwarereviews.com/vendor-technology-notes/sap-s-cx-vision-for-its-autonomous-enterprise-gets-product-general-availability-timeline-at-connect-2026",
    category: "SAP & AI Strategy",
    image: newsSapTransformationEconomics,
    description: "Softwarereviews maps Connect CX announcements: new and enhanced CX Joule Assistants and expanded Order Management Services and agents are planned for general availability in Q1 2027, while SAP Commerce Cloud, cloud ERP edition, and SAP Reltio in Business Data Cloud are available now. SAP Pay is GA in the US and UK.",
    harishView: "I would fund the system of context—Reltio, order orchestration, clean customer and product masters—before I fund a fleet of CX agents. Use Q4 to clean data and pick one narrow B2B order or quote path for when the assistants actually land.",
  },
  {
    title: "GPT-4o and GPT-4.1 Snapshots Leave the OpenAI API on 14 January 2027",
    date: "October 14, 2026",
    source: "OpenAI Developers",
    sourceUrl: "https://developers.openai.com/api/docs/deprecations",
    category: "Platform Ops",
    image: newsOpenaiAiRules,
    description: "OpenAI notified developers on 14 October that major GPT-4o and GPT-4.1 family snapshots will be removed from the API on 14 January 2027, with gpt-6-luna as the recommended replacement. Fine-tuned versions follow the same shutdown schedule as their base models.",
    harishView: "Inventory every pinned model ID this week. Anything still on those snapshots needs an owner, a test suite and a cutover date inside your change window. Deprecation is an operations problem dressed as a model problem.",
  },
  {
    title: "HCLTech Launches AI-Powered Operations for Mission-Critical Mainframe Environments",
    date: "November 2, 2026",
    source: "HCLTech",
    sourceUrl: "https://www.hcltech.com/press-releases/hcltech-launches-ai-powered-operations-mainframe-environments",
    category: "HCLTech",
    image: newsIndustryAiPortfolio,
    description: "HCLTech launched AI-Powered Operations for mainframe environments, combining specialised mainframe skill agents and conversational AI assistants for system administration, observability, optimisation and workflows under human oversight, backed by its Mainframe Center of Excellence.",
    harishView: "Put AI where the risk and the expertise already live. Start with observability and assisted runbooks on one LPAR estate, with a human approving every change.",
  },
  {
    title: "SAP Labs India Shapes Joule Engineering, Including the Data Product Creation Agent",
    date: "November 2, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/11/how-india-drives-sap-ai-future/",
    category: "SAP India",
    image: newsTcs,
    description: "SAP News profiled SAP Labs India as a centre of Joule and Business AI engineering, with more than 18,000 employees and leadership for AI Security and Joule engineering based in India. One example is the Data Product Creation Agent, built to help Business Data Cloud users create quality data products faster.",
    harishView: "India is no longer just a delivery hub for SAP AI—it is shaping what ships. When you evaluate Joule agents, ask which Labs India teams own the roadmap for your domain.",
  },
  {
    title: "TCS Cited Among Production Users as Mistral Expands Studio for Enterprise Agents",
    date: "November 5, 2026",
    source: "Mistral",
    sourceUrl: "https://mistral.ai/news/build-with-studio/",
    category: "TCS",
    image: newsIndiaIt300b,
    description: "Mistral listed Tata Consultancy Services among customers and partners already using Mistral Studio in production as it expanded the platform with managed agents, workflows and apps. TCS's Chief AI & Services Transformation Officer said the partnership helps enterprises adopt advanced AI while maintaining sovereignty, governance and deployment flexibility.",
    harishView: "Watch which SI partnerships become default paths for open-model deployments. Ask for a production reference, not a lab demo, before you commit.",
  },
  {
    title: "SAP Business Network Positions Agentic AI Across US$8 Trillion of B2B Commerce",
    date: "November 3, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/11/business-networks-harness-agentic-ai-collaboration-operational-resilience/",
    category: "SAP",
    image: newsSapAgenticAi,
    description: "SAP argued that Business Network—more than US$8 trillion in commerce and 940 million transactions over the twelve months ending Q3 2026—is becoming an intelligence and execution layer where AI agents help trading partners manage spend, risk and disruption inside authorised guardrails, with human strategic judgment retained.",
    harishView: "Cross-enterprise agents only work if they inherit network controls. Pilot one process such as invoice exceptions and require every action to stay inside the network's audit trail.",
  },
  {
    title: "Indian IT Still Waiting for AI Productivity to Show Up in Revenue per Employee",
    date: "October 29, 2026",
    source: "Moneycontrol",
    sourceUrl: "https://www.moneycontrol.com/news/business/information-technology/ai-boosts-productivity-but-indian-it-s-quarterly-revenue-per-employee-growth-remains-flat-14063511.html",
    category: "Indian IT",
    image: newsLeadershipStrategy,
    description: "Moneycontrol reported that despite strong AI revenue disclosures in Q2, quarterly revenue per employee at TCS, Infosys, HCLTech and Wipro rose only about 0.5–1.5% year on year, with analysts noting that much of the AI productivity gain is being passed to customers rather than lifting RPE.",
    harishView: "AI revenue without RPE lift means the value is still mostly in the client P&L. For buyers, that is leverage; for sellers, it is a pricing and packaging problem to solve this year.",
  },
  {
    title: "SAP APAC Partners Ship Agentic Solutions That Create SAP Documents with Human Approval",
    date: "November 2, 2026",
    source: "SAP SEA",
    sourceUrl: "https://news.sap.com/sea/2026/11/beyond-the-demo-sap-apac-partners-turning-agentic-ai-into-business-reality/",
    category: "Partners",
    image: newsAgenticAi,
    description: "SAP's APAC partner ecosystem update highlighted partners such as ASPN in Korea building agents on BTP, AI Core and Joule Studio that create sales orders, purchase orders and financial documents with human approval before posting, alongside Accenture, IBM, Deloitte, ABeam and cbs examples. SAP also cited a €100 million partner-led AI adoption fund.",
    harishView: "Agentic delivery is becoming partner work. Insist on human-before-post for any document-creating agent, and measure cycle time against a baseline, not a demo.",
  },
  {
    title: "OECD: AI Use Hits 20% of Firms Overall but 52% of Large Enterprises",
    date: "November 5, 2026",
    source: "OECD",
    sourceUrl: "https://www.oecd.org/en/about/news/press-releases/2026/11/oecd-digital-economy-and-society-outlook-2026.html",
    category: "Market",
    image: newsZeroTrustAgents,
    description: "The OECD Digital Economy and Society Outlook 2026 estimated that in 2025 AI was used by 20% of enterprises with 10 or more employees across the OECD, versus 52% of large enterprises with 250 or more employees. Generative AI use among individuals reached 37%, with a sharp age gap (68% of 16–24 vs 14% of older adults).",
    harishView: "If you are a mid-market buyer, the gap is your opportunity and your risk. Ask providers for mid-market packaging—not just large-enterprise reference architectures.",
  },
  {
    title: "Latin America: 92% of Mid and Large Firms Use AI, but 80% Report Implementation Difficulties",
    date: "November 5, 2026",
    source: "TI Inside",
    sourceUrl: "https://tiinside.com.br/en/05/11/2026/ia-ja-esta-em-92-das-empresas-na-america-latina-mas-80-relatam-dificuldades-na-implementacao/",
    category: "Regional",
    image: newsSapTransformationEconomics,
    description: "A PROI Latam Squad survey of executives in Argentina, Brazil, Chile, Colombia, Mexico and Peru found 92% of mid- and large firms already use AI and 98% expect productivity gains within two to three years, yet 80% report implementation difficulties, led by technical barriers (73%).",
    harishView: "High adoption with high friction means shallow use. Sell and buy for the hard middle—integration, data quality and change—not another proof of concept.",
  },
  {
    title: "United States: OpenAI Puts GPT-6 Cyber in Daybreak Red for Approved Defenders",
    date: "November 5, 2026",
    source: "OpenAI",
    sourceUrl: "https://openai.com/index/introducing-gpt-6-cyber",
    category: "United States",
    image: newsZeroTrustAgents,
    description: "GPT-6 Cyber launched first through OpenAI's Daybreak Red programme for approved cybersecurity customers, with IP allowlisting, identity verification and stronger misuse monitoring, while a Daybreak for Frontline Defenders grant programme subsidises access for resource-constrained government and essential-service teams.",
    harishView: "US enterprise security teams should treat Daybreak access as an operating commitment: sandbox, human review and a funded fix queue before you widen scope.",
  },
  {
    title: "Europe / OECD: Firm-Size AI Gap Persists as Policy Shifts to Technology-Specific Rules",
    date: "November 5, 2026",
    source: "OECD",
    sourceUrl: "https://www.oecd.org/en/about/news/press-releases/2026/11/oecd-digital-economy-and-society-outlook-2026.html",
    category: "Europe",
    image: newsLeadershipStrategy,
    description: "OECD data for 2025 show AI used by 20% of enterprises with 10+ employees versus 52% of large firms, with the gap projected to persist without targeted support. Across 1,497 digital policy initiatives in 42 countries, AI was the most cited technology, and cybersecurity rose to the second digital policy priority.",
    harishView: "European programmes that only fund large-firm pilots will widen the gap. Mid-market packaging and shared infrastructure matter as much as model access.",
  },
  {
    title: "APAC: SAP Partners Move Agentic AI from Demo to Document Creation with Human Approval",
    date: "November 2, 2026",
    source: "SAP SEA",
    sourceUrl: "https://news.sap.com/sea/2026/11/beyond-the-demo-sap-apac-partners-turning-agentic-ai-into-business-reality/",
    category: "Asia Pacific",
    image: newsAgenticAi,
    description: "SAP reported that APAC is its fastest-growing partner-led territory and that partners such as ASPN, ABeam, Accenture, IBM, Deloitte and cbs are deploying agents on Joule Studio and BTP. Oxford Economics data cited in the piece say 72% of APAC organisations agree accelerating AI adoption has increased partner involvement and blurred accountability.",
    harishView: "Blurred accountability is the real risk. Write who owns the agent, who approves posts to SAP, and who pays for failures into the statement of work.",
  },
  {
    title: "Rest of World: Latin American Firms Adopt AI Widely but Struggle to Implement",
    date: "November 5, 2026",
    source: "TI Inside",
    sourceUrl: "https://tiinside.com.br/en/05/11/2026/ia-ja-esta-em-92-das-empresas-na-america-latina-mas-80-relatam-dificuldades-na-implementacao/",
    category: "Rest of World",
    image: newsSapTransformationEconomics,
    description: "PROI Latam Squad's survey across six Latin American countries found 92% of mid- and large firms already use AI—mostly for data analysis (82%) and process automation (79%)—while 80% report implementation difficulties and 40% worry about ethics, privacy and employment effects.",
    harishView: "Treat LatAm programmes as implementation challenges, not awareness campaigns. Budget for integration and change management first.",
  },
  {
    title: "Google Opens Gemini 4 Argon to Paid API and Gemini App Subscribers",
    date: "October 13, 2026",
    source: "Google",
    sourceUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/",
    category: "AI Development",
    image: newsGenAi,
    description: "Google made Gemini 4 Argon globally available via the paid Gemini API, for Google AI Ultra subscribers in Antigravity, and for Ultra and Pro subscribers in the Gemini app and AI Mode in Search. Introductory API pricing is $2 per million input tokens and $10 per million output tokens, stepping up to $4 / $20 after 30 November 2026. Google says Argon ranks #1 on the Vals Index.",
    harishView: "I would not crown a winner from a blog post. Run the same five production-shaped tasks on Argon, Muse Wonder and your current flagship before the Argon intro price ends on 30 November. Price and demos are not a strategy; measured fit for your risk and data boundary is.",
  },
  {
    title: "SAP Pay Goes Live in the US and UK as Joule Expands Across Finance",
    date: "October 12, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/10/sap-advances-finance-operations-embedded-payments-new-consolidation-capabilities-expanded-ai/",
    category: "SAP & AI Strategy",
    image: newsSapAgenticAi,
    description: "SAP detailed finance-focused innovations following SAP Connect: SAP Pay embeds payment execution and reconciliation in SAP Cloud ERP after invoice approval via Tereina, and is generally available in the United States and the United Kingdom. Expanded Joule Assistants cover accounting, revenue recognition, pricing, disclosure, governance and trade compliance, with Governance and International Trade Assistants planned for GA in Q4 2026.",
    harishView: "For SAP finance leaders, the question is no longer whether AI can draft a narrative—it is whether payment execution and close assistants stay inside the same controls as the human process. Start with one AP payment path and one disclosure exception workflow, keep autonomy low, and demand audit evidence before you raise the dial.",
  },
  {
    title: "Meta Launches Muse Wonder for Coding and Long-Running Agents",
    date: "October 12, 2026",
    source: "Meta",
    sourceUrl: "https://dev.meta.ai/resources/blog/build-with-muse-wonder",
    category: "AI Development",
    image: newsPlatformTeams,
    description: "Meta launched Muse Wonder on Muse Code and the Meta Model API at $4 input / $20 output per million tokens, with Muse Wonder Full available via Muse Code Power and Maximum Usage plans. Meta positions both for multi-step reasoning, coding agents, tool use and active memory across long-running agent workflows.",
    harishView: "A fourth frontier vendor with a public API price for agentic coding changes portfolio dynamics. Evaluate quality, data handling and subscription versus API cost before locking a single coder stack.",
  },
  {
    title: "SAP Extends Joule Agents Across the Supply Chain",
    date: "October 8, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/10/joule-assistants-agents-advance-autonomous-scm/",
    category: "SAP & AI Strategy",
    image: newsSapAgenticAi,
    description: "SAP is expanding six supply chain Joule Assistants with specialised agents for product design, planning, manufacturing, logistics, asset operations and supplier collaboration, with general availability planned for Q4 2026. Doehler's CIO says its Logistics Issue Resolution Agent has recovered roughly a third of the time once lost to troubleshooting.",
    harishView: "Supply chain is where agents will prove themselves or not, because every decision touches another one. Start with exception handling, where the time savings are easy to measure and the risks are bounded. Decide in advance what an agent may trigger on its own and what needs a planner's approval.",
  },
  {
    title: "JetBrains Releases Mellum2.1, an Open Model for Coding Agents",
    date: "October 8, 2026",
    source: "JetBrains",
    sourceUrl: "https://blog.jetbrains.com/ai/2026/10/mellum2-1-gets-to-work-a-fast-open-model-for-coding-agents/",
    category: "AI Development",
    image: newsAbapMcpAssistant,
    description: "JetBrains has released Mellum2.1, a 12B mixture-of-experts model with 2.5B active parameters under Apache 2.0, retrained mainly with reinforcement learning in real coding environments. JetBrains says it can now explore a codebase, edit files and check its own changes, and it can be self-hosted.",
    harishView: "Self-hosted coding models give engineering leaders a cost and control option alongside the big platforms. Set review rules for agent-written code before adoption spreads.",
  },
  {
    title: "TCS and Workato Pair a GenAI Modernization Workbench with AIRO to Move Legacy Integrations",
    date: "October 27, 2026",
    source: "BigDATAwire",
    sourceUrl: "https://www.hpcwire.com/bigdatawire/this-just-in/workato-and-tcs-partner-to-speed-enterprise-integration-modernization-with-ai/",
    category: "TCS",
    image: newsTcs,
    description: "Workato announced a joint offering with TCS that pairs the TCS GenAI-Led Modernization Workbench, which scans legacy integration estates and produces a business requirements document, with Workato AIRO, which builds, tests and self-heals the recipes with people in the loop. Compared with manual approaches, TCS reports 70% less discovery and assessment effort, 10 times faster migration delivery and 80% less overall engineering effort.",
    harishView: "The sequence is the real insight: document what each integration does, decide what to retire, then convert. Treat the reported figures as pilot targets and measure them on a bounded slice of your own estate.",
  },
  {
    title: "HCLTech Launches AI-Powered Nano GCCs on AWS, Starting in Asia Pacific",
    date: "October 28, 2026",
    source: "HCLTech",
    sourceUrl: "https://www.hcltech.com/press-releases/hcltech-launches-ai-powered-nano-global-capability-centers-aws-help-enterprises",
    category: "HCLTech",
    image: newsIndustryAiPortfolio,
    description: "HCLTech launched an AI-powered nano Global Capability Center offering on AWS, part of its GCC 360 suite, combining GCC advisory with platforms including AI Force. It targets established GCCs needing an AI-led transformation vehicle and mid-market firms without an in-country presence, using compact product-centric squads and a land-and-expand approach. APAC is the first phase, supported by HCLTech's Lucknow centre.",
    harishView: "Small, AI-native capability centres lower the entry ticket for mid-market firms. Start with one measurable use case and a clear path to scale, rather than a headcount target.",
  },
  {
    title: "LTM Launches GCC Origin, a Standalone Unit for AI-Native Capability Centres",
    date: "October 28, 2026",
    source: "LTM",
    sourceUrl: "https://www.ltm.com/news-events/press-releases/2026/ltm-launches-gcc-for-next-generation-capability-centers",
    category: "LTM",
    image: newsConsultingFirms,
    description: "LTM launched GCC Origin, an independently operated business unit to help enterprises establish, operate, scale and transform Global Capability Centers in India. It is powered by BlueVerse, LTM's agentic AI ecosystem with more than 300 pre-built domain-specific agents, and offers models from Build-Operate-Transform-Transfer to Virtual GCC. CEO Venu Lambu said enterprises now want GCCs that create value from day one.",
    harishView: "GCCs are shifting from cost centres to capability engines. If you run one, ask which agents and skills it owns outright, not just how many people it employs.",
  },
  {
    title: "LTM Wins a Global BFSI Engagement Worth Up to $100 Million",
    date: "October 27, 2026",
    source: "LTM",
    sourceUrl: "https://www.ltm.com/news-events/press-releases/2026/ltm-win-banking-and-financial-services-firm",
    category: "LTM",
    image: newsUnitEconomics,
    description: "LTM secured a two-year strategic engagement, with an option to extend by a year and a potential value of up to $100 million, with a large global banking and financial services firm. LTM will be a preferred partner consolidating and delivering strategic technology requirements across wealth, personal banking and global functions, using AI-led engineering capabilities.",
    harishView: "Vendor consolidation is where AI-led delivery gets tested. Clients should tie consolidation deals to productivity commitments that are measured and shared, not just lower rate cards.",
  },
  {
    title: "Infosys CEO: AI-Driven Cyber Threats Are 'a Huge Opportunity'",
    date: "October 23, 2026",
    source: "Moneycontrol",
    sourceUrl: "https://www.moneycontrol.com/news/business/information-technology/ai-driven-cyber-threats-open-up-huge-opportunity-for-infosys-says-ceo-salil-parekh-14058795.html",
    category: "Infosys",
    image: newsInfosys,
    description: "Salil Parekh said increasingly capable frontier models are uncovering vulnerabilities that need specialised defences, and that Infosys is scaling cybersecurity capabilities that combine AI agents with human expertise. He added that clients may not increase overall technology budgets proportionately.",
    harishView: "AI-era security will be a services opportunity, but budgets will not grow to match. Expect providers to win by fixing faster and cheaper, and ask for remediation SLAs, not just findings.",
  },
  {
    title: "Wipro Reports 40% Reduction in Development Effort with SAP Joule for Consultants",
    date: "October 26, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/10/ai-release-highlights-q3-2026/",
    category: "Wipro",
    image: newsWipro,
    description: "In SAP's Q3 2026 AI release highlights, Wipro reports a 40% reduction in development effort and a 25% decrease in software rework using SAP Joule for Consultants, helping its consultants focus more on innovation and client delivery.",
    harishView: "When an SI reports 40% less development effort, clients will ask where the savings go. Agree up front how AI productivity in SAP delivery shows up in price, scope or speed.",
  },
  {
    title: "Tech Mahindra and Mastercard Partner on Embedded B2B Payments in ERP and Procurement",
    date: "October 26, 2026",
    source: "Tech Mahindra",
    sourceUrl: "https://www.techmahindra.com/insights/press-releases/techm-mastercard-partner-to-accelerate-embedded-b2b-payments/",
    category: "Tech Mahindra",
    image: newsItQ4Earnings,
    description: "Tech Mahindra partnered with Mastercard to embed secure virtual card and payment capabilities directly into enterprise ERP and procurement platforms, aiming to optimise working capital, automate payment execution and reconciliation and strengthen spend controls. Tech Mahindra said the partnership will also let enterprises use agentic AI workflows to modernise at their own pace.",
    harishView: "Payments inside the procure-to-pay flow is a natural home for agents, but only with tight spend controls. Define approval thresholds before you let any agent trigger a payment.",
  },
  {
    title: "Cognizant Outpaces Indian Peers but Trims 2026 Outlook on Softer Discretionary Spend",
    date: "October 29, 2026",
    source: "Mint",
    sourceUrl: "https://www.livemint.com/companies/cognizant-warns-tech-spending-earnings-it-ai-11793282117643.html",
    category: "Peers",
    image: newsIndiaIt300b,
    description: "Cognizant reported September-quarter revenue of $5.66 billion, up 3.3% sequentially, but narrowed its 2026 growth outlook to 4.5–4.9%, warning that macro uncertainty is weighing on discretionary spending in healthcare and consumer-facing sectors. Management said service lines benefiting from AI tailwinds make up about 40% of its portfolio.",
    harishView: "Even the stronger performers see a cautious fourth quarter. Services firms that can show AI-led growth work, not only AI-led productivity, will hold pricing best.",
  },
  {
    title: "United States: Oracle and OpenAI Bring Oracle Applications into ChatGPT and Launch an AI Security Mesh",
    date: "October 27, 2026",
    source: "Oracle",
    sourceUrl: "https://www.oracle.com/news/announcement/ai-world-oracle-reinvents-enterprise-computing-for-the-ai-era-with-openai-2026-10-27/",
    category: "US & Americas",
    image: newsAgenticWorkforce,
    description: "At Oracle AI World in Las Vegas, Oracle announced Oracle AI Workspace to bring Fusion Applications, NetSuite, Oracle AI Database and OCI into ChatGPT, Oracle AI Security Mesh—a managed service using OpenAI cyber models to find and fix vulnerabilities—and Oracle App Composer for building enterprise apps with Codex. It also launched an AI SMB Bundle with $12,000 in Oracle cloud credits a year.",
    harishView: "US enterprise platforms are converging on the same design: a chat front door over governed systems of record. Pick your front door deliberately, because it will shape your integration and identity architecture for years.",
  },
  {
    title: "Europe: About 30% of EU Firms Use AI, and Skills Are the Gap",
    date: "October 23, 2026",
    source: "European Commission",
    sourceUrl: "https://employment-social-affairs.ec.europa.eu/news/ai-and-skills-europe-closing-adoption-gap-2026-10-23_en",
    category: "Europe",
    image: newsGovtAi,
    description: "A Joint Research Centre brief notes that only about 30% of EU enterprises with ten or more employees have adopted AI, that around 40% of white-collar workers use AI at work versus 6% in elementary jobs, and that up to 2025 there is no clear link between AI exposure and unemployment. It calls for faster, targeted training for SMEs and mid-career workers.",
    harishView: "Europe's constraint is capability, not access. Enterprises with EU operations should fund short, role-based AI training for mid-career staff—that is where the adoption gap sits.",
  },
  {
    title: "Asia Pacific: 94% of CEOs Call AI a Critical Challenge as Readiness Confidence Climbs",
    date: "October 27, 2026",
    source: "Human Resources Online",
    sourceUrl: "https://www.humanresourcesonline.net/ai-tops-apac-ceos-agenda-while-confidence-in-navigating-disruption-hits-three-year-high-survey",
    category: "APAC",
    image: newsDeloitteAiAdoption,
    description: "In Egon Zehnder's CEO survey, 94% of Asia Pacific CEOs consider AI a critical or existentially critical challenge, above the global 91%. 78% rated their organisation's readiness to adapt at seven or above out of ten, up from 31% in 2024; 43% cited AI investment as a major organisational change under way, versus 50% globally.",
    harishView: "Confidence is rising faster than investment. APAC leaders should convert that confidence into two or three funded, measured AI programmes before the window closes.",
  },
  {
    title: "Rest of World: Enzi Prize Launches in Lagos to Cut AI Inference Costs for Africa 50–100x",
    date: "October 28, 2026",
    source: "Enzi Prize",
    sourceUrl: "https://africaaixprize.org/",
    category: "Rest of World",
    image: newsDigitalTransform,
    description: "The Enzi Prize launched at the Moonshot conference in Lagos with a $10M+ target purse to cut the cost of AI inference for Africa by 50–100x. It has two tracks—local AI on hardware people already own, phone first, and radically cheaper API serving—and requires open-source, royalty-free solutions, with at least $2M set aside for research fellowships.",
    harishView: "Cost, not capability, is the barrier in many markets. Enterprises serving these regions should design for small, local and cheap models now, so they are ready when costs fall.",
  },
  {
    title: "Mistral Large 4 Opens in Preview, With Open Weights Due This Month",
    date: "October 6, 2026",
    source: "Mistral AI",
    sourceUrl: "https://mistral.ai/news/mistral-large-4/",
    category: "AI Development",
    image: newsGenAi,
    description: "Mistral has opened a public preview of Mistral Large 4, a 1-trillion-parameter multimodal model with 52 billion active parameters, trained on 3,800 NVIDIA Grace Blackwell GPUs in its own European datacentres. Mistral says weights will be released by the end of October.",
    harishView: "For regulated industries, open weights you can run under your own controls change the sovereignty conversation. Test it on one high-value, data-sensitive workload before forming a view.",
  },
  {
    title: "Google's EmbeddingGemma 2 Brings Multimodal Search On-Device",
    date: "October 6, 2026",
    source: "Google",
    sourceUrl: "https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/",
    category: "AI Development",
    image: newsPlatformTeams,
    description: "Google released EmbeddingGemma 2, a 740-million-parameter open model under Apache 2.0 that maps text, code, images, audio and video into one embedding space with an 8K-token context. Quantised text-only weights need as little as about 191MB of RAM on a phone.",
    harishView: "Small models that run offline make private retrieval practical for field teams and sensitive data. Not every AI problem needs a frontier model.",
  },
  {
    title: "KPMG Global AI Pulse: The Advantage Shifts From Adoption to Running AI Well",
    date: "October 5, 2026",
    source: "KPMG",
    sourceUrl: "https://kpmg.com/in/en/insights/2026/10/global-ai-pulse-q3-2026.html",
    category: "Enterprise AI",
    image: newsKpmg,
    description: "KPMG's Q3 Global AI Pulse surveyed more than 2,100 senior leaders across 20 countries, territories and jurisdictions. Average planned AI investment rose to US$210 million, yet only 12 percent consistently assess the value AI generates against its cost.",
    harishView: "That 12 percent is the number I would put in front of the board. Tracking AI cost is now common; judging it against outcomes is not. Make value-against-cost a standing item in every AI review.",
  },
  {
    title: "Value Before Agents: What SAP's Value-First Pitch Really Asks of the CIO",
    date: "September 14, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/value-before-agents-sap-value-first",
    description:
      "My view on SAP India's Value-First shift: measurable ROI, a governable data fabric and clean core must precede agent scale.",
    category: "SAP & AI Strategy",
    image: blogHeroSapValueFirst.url,
    harishView: "Cloud bought readiness. Value, auditability and a clean core now decide what scales.",
  },
  {
    title: "Agent Managers Wanted: What Changes When IT Reorganises for Agentic Work",
    date: "September 14, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/agent-managers-it-agentic-era",
    description:
      "My view on the new operating role agentic AI creates: one named human accountable for every production agent's boundaries, performance and kill switch.",
    category: "CIO Leadership",
    image: blogHeroAgentManagers.url,
    harishView: "Every production agent needs a manager before the organisation needs another agent.",
  },
  {
    title: "Infosys: AI Revenue Reaches 10.5% of Q2 Revenue, Up 29% Sequentially",
    date: "October 23, 2026",
    source: "CNBC-TV18",
    sourceUrl: "https://www.cnbctv18.com/business/companies/infosys-share-price-management-q2-results-top-takeaways-20018191.htm",
    category: "Infosys",
    image: newsInfosys,
    description: "CEO Salil Parekh said AI revenue accounted for 10.5% of Infosys' second-quarter revenue, growing 29% sequentially, with strong growth in agent development, legacy modernisation, process AI and data AI. Infosys lowered its FY27 revenue growth guidance to 1–2% from 1.5–3%, citing softer volumes, pricing pressure and weakness in retail and high-tech, while maintaining its 20–22% margin guidance.",
    harishView: "AI revenue is scaling quickly while overall growth stays thin—that is the new normal for services. Clients should expect AI-led modernization offers and push for outcome-based pricing that shares the productivity gains.",
  },
  {
    title: "Infosys Books $5.2 Billion in Large Deals Including a Mega Deal Above $2 Billion",
    date: "October 23, 2026",
    source: "Fortune India",
    sourceUrl: "https://www.fortuneindia.com/business-news/infosys-cuts-fy27-revenue-growth-guidance-to-1-2-q2-cc-revenue-growth-at-15/166354",
    category: "Infosys",
    image: newsInfosysFy26,
    description: "Infosys reported large-deal TCV of $5.2 billion in Q2, 62% of it net new, including a mega deal worth more than $2 billion. Segment growth was uneven: Life Sciences grew 32.5% year-on-year in constant currency while Hi-Tech fell 17.3% and Retail 7.7%. Headcount rose by 4,480 sequentially to 332,542.",
    harishView: "Large, net-new transformation deals are still being signed, but demand is clearly sector-specific. If you are in a growth sector, you have negotiating leverage on AI scope; if you are in a squeezed one, partners will compete hard on price.",
  },
  {
    title: "HCLTech Launches NVIDIA-Powered Verification and Validation for Software-Defined Vehicles",
    date: "October 21, 2026",
    source: "HCLTech",
    sourceUrl: "https://www.hcltech.com/press-releases/hcltech-launches-nvidia-powered-hcltech-verification-and-validation-auto-transform",
    category: "HCLTech",
    image: newsIndustryAiPortfolio,
    description: "HCLTech launched an AI-powered Verification and Validation offering for automakers and Tier 1 suppliers, combining agentic AI, physical AI-powered simulation and orchestration with NVIDIA Omniverse, Cosmos, Alpamayo, Omniverse NuRec, Isaac Sim and Nemotron-based agents to automate elements of vehicle software validation and expand scenario coverage.",
    harishView: "Industry AI is moving into regulated engineering workflows. The real value is the continuous record linking requirements, tests and compliance evidence—ask any partner to demonstrate that traceability, not just the simulation.",
  },
  {
    title: "HCLTech CEO: Indian IT Is in the 'Early Phases' of AI-Led Revenue Deflation",
    date: "October 19, 2026",
    source: "Mint",
    sourceUrl: "https://www.livemint.com/companies/news/indian-it-companies-ai-revenue-deflation-tcs-hcltech-wipro-11792327351170.html",
    category: "HCLTech",
    image: newsUnitEconomics,
    description: "Mint reports that India's IT leaders disagree on how long AI-driven revenue deflation will last. HCLTech CEO C Vijayakumar said the industry is in the early phases of deflation, while HCLTech reported $219 million in advanced AI revenue for the quarter, up 28% sequentially. TCS CEO K Krithivasan indicated nearly half of the deflationary impact has played out.",
    harishView: "Deflation is real, and clients should plan for it in renewals. The constructive move is to redirect the savings into new scope—modernization, data foundations and agent operations—rather than simply banking a lower run rate.",
  },
  {
    title: "Tech Mahindra CEO Calls AI Deflation Concerns 'Way Overdone'",
    date: "October 19, 2026",
    source: "Mint",
    sourceUrl: "https://www.livemint.com/companies/news/indian-it-companies-ai-revenue-deflation-tcs-hcltech-wipro-11792327351170.html",
    category: "Tech Mahindra",
    image: newsItQ4Earnings,
    description: "Tech Mahindra CEO Mohit Joshi said AI deflation is 'way overdone', comparing client productivity expectations from AI to earlier waves of consolidation, agile and automation. Mint notes Tech Mahindra delivered Q2 revenue of $1.69 billion, up 2% sequentially, and does not disclose specific AI-led revenue metrics.",
    harishView: "Productivity demands are nothing new, but AI changes how quickly they compound. I would ask every partner to show how AI productivity is passed through in pricing over the contract term—optimism is not a commercial model.",
  },
  {
    title: "TCS and HCLTech Pitch AI Advisory, Including Token-Cost and FinOps Guidance",
    date: "October 23, 2026",
    source: "Mint",
    sourceUrl: "https://www.livemint.com/industry/infotech/ai-strategy-of-indian-it-companies-11792658281082.html",
    category: "TCS",
    image: newsTcs,
    description: "Mint reports that TCS, HCLTech, Wipro and Tech Mahindra are advising clients on AI model selection, headcount utilisation and ways to lower AI costs. TCS COO Aarthi Subramanian said TCS helps clients manage AI token costs through benchmarking, model and architecture selection, token economics and FinOps advisory, while HCLTech CEO C Vijayakumar said AI advisory is gaining traction.",
    harishView: "Token economics is becoming a board-level line item. Whoever advises you, insist on independent benchmarks and a clear separation between the advice on model choice and the commercial interest in delivery.",
  },
  {
    title: "TCS and Wipro Step Up Focus on Mid-Market Clients as AI Reshapes Demand",
    date: "October 21, 2026",
    source: "Mint",
    sourceUrl: "https://www.livemint.com/companies/news/tcs-and-wipro-join-indian-its-mid-market-onslaught-amid-ai-pressures-11792493065831.html",
    category: "Wipro",
    image: newsWipro,
    description: "Mint reports TCS and Wipro are joining Accenture, Cognizant and HCLTech in sharpening their focus on mid-market clients. TCS called the mid-market a new growth engine, while Wipro CEO Srini Pallia cited strong traction in mid-market deal wins and pipeline, including helping a consumer company set up a GCC in India while modernising its technology.",
    harishView: "Good news for mid-sized enterprises: tier-one delivery capability is now chasing your business. Use the competition to secure platform-based, AI-enabled offerings at sensible prices—and check that the A-team stays on the account.",
  },
  {
    title: "LTM: Enterprise AI and Business AI Revenue Grows 47% Year-on-Year",
    date: "October 16, 2026",
    source: "The Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/markets/stocks/earnings/ltm-q2-results-pat-remains-flat-at-rs-1380-crore-revenue-rises-14-yoy-co-declares-rs-25-per-share-dividend/articleshow/134994968.cms",
    category: "LTM",
    image: newsConsultingFirms,
    description: "LTM (formerly LTIMindtree) reported Q2 FY27 revenue of ₹11,807.6 crore, up 13.6% year-on-year, with profit broadly flat at ₹1,379.9 crore. Revenue from Enterprise AI and Business AI combined grew 47% year-on-year, and CEO Venu Lambu said the company's AI-centric strategy and technology-domain convergence approach are driving AI adoption.",
    harishView: "Mid-tier players are showing that AI-led revenue can grow quickly when it is tied to domain. Evaluate them on the same AI scorecard as the majors—domain depth often matters more than scale.",
  },
  {
    title: "United States: Uber Rolls Out ChatGPT Work to More Than 30,000 Employees",
    date: "October 22, 2026",
    source: "OpenAI",
    sourceUrl: "https://openai.com/index/uber-chatgpt-work-rollout",
    category: "US & Americas",
    image: newsAgenticWorkforce,
    description: "Uber began a company-wide rollout of ChatGPT Work, expanding from a 1,000-employee pilot to more than 30,000 employees. The rollout is supported by Uber's internal AI skills library, approved integrations and dedicated employee training, with GPT‑6.1 Sol as the default model; Uber's developers continue to use Codex.",
    harishView: "This is what scaling looks like: a pilot, then a skills library, approved integrations and training. I would copy the enablement model before copying the tool choice, and publish adoption and outcome metrics as Uber says it plans to.",
  },
  {
    title: "Europe: OpenAI and Poland's NASK Partner on AI Safety and Security Research",
    date: "October 23, 2026",
    source: "OpenAI",
    sourceUrl: "https://openai.com/index/openai-nask-ai-safety-security-partnership/",
    category: "Europe",
    image: newsGovtAi,
    description: "OpenAI and Poland's NASK National Research Institute signed an agreement to collaborate on AI safety, security and technical research, with NASK's AI Safety Research Center serving as the Polish AI Safety Institute. The agreement builds on CERT Polska's use of OpenAI models, which helped discover six vulnerabilities in MikroTik RouterOS that the vendor has since fixed.",
    harishView: "National safety institutes are becoming practical partners, not just regulators. European enterprises should track these evaluation methods—they will shape what 'secure enough' means for agent deployments.",
  },
  {
    title: "Asia Pacific: 68% of CFOs Now Report Tangible Value from AI",
    date: "October 2026",
    source: "Deloitte",
    sourceUrl: "https://www.deloitte.com/content/dam/assets-zone1/apac/en/docs/collections/2026/asia-pacific-cfo-pulse-oct-2026.pdf",
    category: "APAC",
    image: newsDeloitteAiAdoption,
    description: "Deloitte's October 2026 Asia Pacific CFO Pulse, surveying 363 CFOs across 14 markets, found the share reporting tangible value from AI rose from 60% in May to 68%, while 28% say value is falling short of expectations. Application of technology was cited as a top growth driver by 38% of CFOs, up 8 points.",
    harishView: "APAC finance leaders are moving from 'is AI working?' to 'is it working well enough?'. CFOs who build AI FinOps—usage, cost and outcome visibility—will close the expectation gap fastest.",
  },
  {
    title: "Rest of World: World Bank Launches Shared AI Computing Initiative for Africa and Latin America",
    date: "October 21, 2026",
    source: "Africa Business Insight",
    sourceUrl: "https://africabusinessinsight.com/world-bank-launches-shared-ai-computing-initiative-for-africa-latin-america/",
    category: "Rest of World",
    image: newsDigitalTransform,
    description: "The World Bank Group announced on 20 October in Seoul an AI Infrastructure and Readiness Initiative giving governments in Africa and Latin America pay-as-you-go access to shared AI computing, with Cassava Technologies and NVIDIA as knowledge partners. The World Bank notes Sub-Saharan Africa has 18% of the world's population but 0.6% of global data-centre capacity; participating countries, financing and timelines have not yet been disclosed.",
    harishView: "Shared compute lowers the entry barrier, but the impact will depend on power, connectivity, skills and local-language data. For enterprises in these markets, this is a cue to prepare use cases now so they are ready when capacity arrives.",
  },
  {
    title: "Your People Already Adopted: The Quiet Reason CIOs Are Slowing AI",
    date: "September 11, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/quiet-reason-cios-slowing-ai",
    description:
      "My essay on shadow adoption: about 40% of organisations bought official LLM subscriptions while workers at more than 90% of them already use personal AI tools for work.",
    category: "CIO Leadership",
    image: blogHeroQuietAdoption,
    harishView: "Shadow adoption is a verdict on your process, not just a security leak.",
  },
  {
    title: "Four in Five Dollars Untied: What Accenture's Tokenomics Study Asks of the CIO",
    date: "September 11, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/accenture-ai-tokenomics-four-in-five",
    description:
      "My essay on Accenture's tokenomics research: less than one dollar in five of enterprise token spend can be traced to a quantified financial outcome.",
    category: "Enterprise AI",
    image: blogHeroTokenomicsWarroom,
    harishView: "If finance cannot see the workload, the board cannot trust the AI bill.",
  },
  {
    title: "SAP News: Certification Turns 30 — From Know to Do",
    date: "September 11, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/09/sap-certification-30-years-validating-skills/",
    description:
      "SAP marks 30 years of certification with a shift from validating what people know to validating what they can do with modern tooling.",
    category: "AI & Leadership",
    image: newsSapServicesSupport,
    harishView: "Credentials that ignore AI tools are testing yesterday's job.",
  },
  {
    title: "Five Questions, Three Lanes: The Missing Layer in Agentic Decisions",
    date: "September 10, 2026",
    source: "Forbes Tech Council",
    sourceUrl:
      "https://www.forbes.com/councils/forbestechcouncil/2026/09/10/the-missing-layer-in-agentic-ai-governing-autonomous-decision-making/",
    description:
      "Persistent's Rajesh Gharpure cites Deloitte: 74% expect agentic AI within two years, yet only 21% have mature boundaries for autonomous versus human-approved decisions. Criticality, predictability, undoability, maturity and data quality sort each task into execute, recommend-with-exceptions or human-final.",
    category: "Agentic Governance",
    image: newsGovernancePace,
    harishView:
      "Stop asking ‘can the agent decide?’ Ask ‘under what conditions should it?’ — task by task, before go-live.",
  },
  {
    title: "Zeiss Realigns: Brownfield First After a Greenfield Struggle",
    date: "September 10, 2026",
    source: "The Register",
    sourceUrl:
      "https://www.theregister.com/software/2026/09/10/german-optics-giant-ditches-greenfield-sap-migration/5295251",
    description:
      "The Register reports Zeiss is realigning its S/4HANA programme: migrate the existing landscape first, then add segment-specific applications on a group-wide core. Reports suggest roughly €200 million invested since about 2020, which the company declined to confirm. ECC mainstream support still ends in 2027.",
    category: "SAP S/4HANA",
    image: newsSapTransformationEconomics,
    harishView:
      "Clean-core ambition is right; sequencing is strategy. A brownfield bridge that ships beats a greenfield slide that stalls.",
  },
  {
    title: "TCS Launches Industrial Intelligence Foundry for Engineering and Manufacturing AI",
    date: "October 15, 2026",
    source: "TCS",
    sourceUrl: "https://www.tcs.com/who-we-are/newsroom/press-release/tcs-launches-industrial-intelligence-foundry-accelerate-ai-led-autonomy-engineering",
    category: "TCS",
    image: newsTcs,
    description: "TCS launched the Industrial Intelligence Foundry—configurable AI agents, workflows and governance for industrial enterprises across aerospace, mobility, semiconductors, medical devices, industrial electronics, utilities and energy. TCS says the offering can help reduce new product introduction timelines by 25% and improve manufacturing productivity by 20–25%.",
    harishView: "Indian IT majors are packaging vertical agent factories. Evaluate claimed NPI and productivity gains against your baselines and governance, not the brochure alone. Ask for the human oversight model and who owns exceptions.",
  },
  {
    title: "HCLTech and Anthropic Sign Global Premier Partnership for Governed Agentic AI",
    date: "October 12, 2026",
    source: "HCLTech",
    sourceUrl: "https://www.hcltech.com/press-releases/hcltech-and-anthropic-sign-global-premier-partnership-scale-governed-agentic-ai",
    category: "HCLTech",
    image: newsIndustryAiPortfolio,
    description: "HCLTech announced a Global Premier Partnership with Anthropic focused on safety, cybersecurity and governance. HCLTech will establish a dedicated Anthropic Business Unit and Center of Excellence for Claude deployments, build industry solutions on Claude, Cowork and Claude Code, and integrate Claude into its AI Force platform. HCLSoftware becomes an Anthropic ISV partner.",
    harishView: "SI–frontier-lab premier partnerships are becoming the delivery path for governed agents. Ask for sandbox patterns, guardrails and named CoE capacity when you buy Claude-centric programs. If the partner cannot show a kill switch, it is not ready for production work.",
  },
  {
    title: "Infosys CEO: AI Services Already Over 8% of Revenue; Could Be ~Half of Work in 2–3 Years",
    date: "October 13, 2026",
    source: "The Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/tech/information-tech/ai-services-may-account-for-almost-half-of-infosys-work-in-2-3-years-ceo-salil-parekh/articleshow/134919388.cms",
    category: "Infosys",
    image: newsInfosys,
    description: "Speaking at the Bloomberg New Economy Forum 2026, Infosys CEO Salil Parekh said AI services accounted for over 8% of revenue last quarter and are growing at a double-digit sequential rate; if the pace continues, AI could be almost half of Infosys’ work in two or three years. About 80,000 of roughly 300,000 employees work on coding tools for clients or internal projects.",
    harishView: "Top Indian IT capacity is pivoting hard to AI delivery. Expect partner proposals to lead with agents and coding productivity—and pressure to prove token economics. Structure SOWs around outcomes, not headcount alone.",
  },
  {
    title: "Indian IT Q2: AI Revenue Lifts Sentiment as Traditional Bookings Stay Selective",
    date: "October 16, 2026",
    source: "Mint",
    sourceUrl: "https://www.livemint.com/cio/technology/it-firms-post-mixed-q2-numbers-as-ai-demand-reshapes-growth-291792145233858.html",
    category: "Industry Results",
    image: newsItQ4Earnings,
    description: "Mint reports mixed Q2 FY27 results: TCS annualised AI revenue crossed $3.1 billion while TCV was $9.6 billion (down 4% YoY); HCLTech advanced AI revenue rose 78% YoY (CC) to $876 million annualised, with $3.3 billion new bookings (+27% YoY); Tech Mahindra new deals reached $1.02 billion (+25.4%); Wipro IT services revenue was $2.61 billion (+0.28% YoY) with deal bookings down 45% YoY. Gartner forecasts worldwide AI services spend at $576.5 billion in 2026.",
    harishView: "AI is already a measurable revenue line for Indian majors, but traditional bookings remain selective. Structure partner SOWs around outcomes and AI-enabled packages, not headcount alone.",
  },
  {
    title: "Nifty IT Rallies ~9% in Three Sessions on AI Optimism and Strong Prints",
    date: "October 15, 2026",
    source: "Mint",
    sourceUrl: "https://www.livemint.com/market/stock-market-news/tcs-infosys-hcltech-wipro-techm-it-stocks-gain-up-to-3-5-today-nifty-it-jumps-9-in-3-days-whats-driving-rally-11792041546787.html",
    category: "Markets",
    image: newsInvestment,
    description: "Mint reports Nifty IT rose about 9% over three sessions amid AI optimism and strong TCS and HCLTech prints, citing Parekh’s AI commentary and TCS AI revenue figures as drivers of renewed market confidence in Indian IT’s AI story.",
    harishView: "Markets are pricing the AI pivot ahead of broad revenue conversion. As a buyer, I separate stock sentiment from delivery proof—ask what shipped in production last quarter, not what the index did.",
  },
  {
    title: "TCS Positions Foundry as Model-Agnostic Multi-Agent Orchestration for Industry",
    date: "October 15, 2026",
    source: "TCS",
    sourceUrl: "https://www.tcs.com/who-we-are/newsroom/press-release/tcs-launches-industrial-intelligence-foundry-accelerate-ai-led-autonomy-engineering",
    category: "TCS",
    image: newsAgenticWorkforce,
    description: "Beyond headline productivity claims, TCS positions the Industrial Intelligence Foundry around domain-engineered vertical applications rather than horizontal copilots, with model-agnostic architecture, multi-agent orchestration and a Human+AI Service Autonomy Model. Potential productivity gains could exceed 40% as data foundations mature, according to TCS.",
    harishView: "Model-agnostic and human-in-the-loop language is right; the proof is in the data foundation. I would fund master data and exception ownership before I fund a fleet of vertical agents.",
  },
  {
    title: "HCLSoftware to Embed Claude into Select Products as Anthropic ISV Partner",
    date: "October 12, 2026",
    source: "HCLTech",
    sourceUrl: "https://www.hcltech.com/press-releases/hcltech-and-anthropic-sign-global-premier-partnership-scale-governed-agentic-ai",
    category: "HCLTech",
    image: newsGoogleCloudControlPlane,
    description: "As part of the Global Premier Partnership, HCLSoftware becomes an Anthropic ISV partner to embed Claude into select products, including HCL BigFix and HCL AppScan, and to enable Actian AI analyst. HCLTech will also integrate Claude and Claude Code into its AI Force platform.",
    harishView: "When Claude lands inside ops and security tooling, governance travels with the product—or it does not. Ask how prompts, credentials and audit logs are handled before you enable the feature flag.",
  },
  {
    title: "Infosys Plans Another 20,000 Graduate Hires Trained in AI This Fiscal Year",
    date: "October 13, 2026",
    source: "The Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/tech/information-tech/ai-services-may-account-for-almost-half-of-infosys-work-in-2-3-years-ceo-salil-parekh/articleshow/134919388.cms",
    category: "Talent & Skills",
    image: newsTalent,
    description: "Parekh said Infosys hired 20,000 graduates last year and plans another 20,000 this fiscal year, trained in AI. He also noted clients exploring cheaper and open-weight models for cost, plus risks around data-center capacity, chip cost and social backlash in Western markets.",
    harishView: "Hiring and training at this scale is necessary, but clients should ask how many of those people are on their account and what production outcomes they own. Skilling slides are not delivery.",
  },
  {
    title: "United States: Positive AI ROI Is Common; Strong ROI Still Belongs to Transformers",
    date: "October 13, 2026",
    source: "Wharton Human-AI Research / GBK Collective",
    sourceUrl: "https://knowledge.wharton.upenn.edu/special-report/2026-ai-adoption-report/",
    category: "US & Americas",
    image: newsAiInvestment,
    description: "The Wharton–GBK 2026 AI Adoption Report (survey of 1,416 enterprise leaders and employees) finds 80% of enterprise leaders report positive AI ROI but only 28% strongly positive. Organizations with a designated CAIO report strongly positive ROI at 58% versus 8% with no such role; measuring AI against growth outcomes correlates with strong ROI at 35% versus 13% for efficiency alone. Agents are used by 67%, but only 17% let agents act without step-by-step approval.",
    harishView: "In the U.S., I would stop counting pilots and start naming owners, platforms and growth metrics. Strong returns follow ownership and workflow redesign—Wharton data, not slogans.",
  },
  {
    title: "Europe: SAP Pay Goes Generally Available in the United Kingdom",
    date: "October 12, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/10/sap-advances-finance-operations-embedded-payments-new-consolidation-capabilities-expanded-ai/",
    category: "Europe",
    image: newsWefAgentic,
    description: "SAP Pay, which embeds payment execution and reconciliation in SAP Cloud ERP after invoice approval via Tereina, is generally available in the United Kingdom as well as the United States. The offering supports EFT, wire, checks and stablecoin-based cross-border settlement inside the ERP control environment.",
    harishView: "For UK and European SAP finance teams, this is a chance to put AI-adjacent payment execution inside existing authorisations and audit trails—not beside them. Start with one AP path, keep autonomy low, and treat the UK GA as the moment to write the control playbook.",
  },
  {
    title: "Asia Pacific: Firms Move From Scaling Copilots to Building Autonomous Agents",
    date: "October 5, 2026",
    source: "KPMG",
    sourceUrl: "https://kpmg.com/xx/en/our-insights/ai-and-technology/asia-pacific-scaling-building-ai-autonomous-agents.html",
    category: "APAC",
    image: newsKpmg,
    description: "KPMG’s Q3 Global AI Pulse ASPAC cut finds 71% of ASPAC companies say AI remains a top investment priority even in a recession; 34% strongly agree AI already delivers meaningful value. Between Q2 and Q3, companies moved toward building autonomous agents; 67% of ASPAC firms have deployed agentic AI in IT/tech (81% in China). Data privacy and cybersecurity remain top barriers for about 4 in 10. 75% of ASPAC companies plan to invest more than US$50 million in AI over the next 12 months.",
    harishView: "APAC is shifting from scale-copilot to autonomous-agent roadmaps while privacy and cyber remain the brake. Pair every agent program with privacy, cyber and cost monitoring in the same charter.",
  },
  {
    title: "Rest of World: Worldwide AI Services Spend Headed to $576.5 Billion in 2026",
    date: "October 16, 2026",
    source: "Mint (citing Gartner)",
    sourceUrl: "https://www.livemint.com/cio/technology/it-firms-post-mixed-q2-numbers-as-ai-demand-reshapes-growth-291792145233858.html",
    category: "Rest of World",
    image: newsDigitalTransform,
    description: "In its Indian IT Q2 roundup, Mint cites Gartner’s John-David Lovelock saying enterprises turn to providers more for smaller projects exploiting AI features of incumbent software, and reports Gartner’s forecast that worldwide AI services spend will reach $576.5 billion in 2026, up from $434 billion in 2025.",
    harishView: "Global AI services spend is rising fast, but the buying pattern Lovelock describes—smaller projects on incumbent software—favours partners who can prove outcomes inside what you already run. Ask for that proof before you fund a greenfield agent programme.",
  },
  {
    title: "Accenture: The CIO's Guide to AI Tokenomics",
    date: "September 10, 2026",
    source: "Accenture",
    sourceUrl: "https://www.accenture.com/en/insights/ai-data/cios-guide-ai-tokenomics",
    description:
      "Accenture surveyed 750 senior executives across 17 countries: token volume is expected to grow 78% in 24 months, one in three organisations exhaust token budgets before year-end, and just 7% use chargeback.",
    category: "Enterprise AI",
    image: newsTokenSpendFinops,
    harishView: "Chargeback is rare for a reason — and that is why it works.",
  },
  {
    title: "Patch Day Reality: OVERPASS (10.0) and S4GET (9.8) Hit the 9.x Kernel",
    date: "September 9, 2026",
    source: "The Hacker News",
    sourceUrl: "https://thehackernews.com/2026/09/sap-patches-cvss-100-kernel-flaw.html",
    description:
      "The Hacker News and Onapsis report CVE-2026-44756 OVERPASS (CVSS 10.0) in Extended Passport processing and CVE-2026-58240 S4GET (9.8) in NetWeaver Message Server — unauthenticated paths on kernels that run S/4HANA and Private Cloud. Authorisations and segregation of duties do not help; vulnerable code runs before authentication.",
    category: "SAP Security",
    image: newsZeroTrustAgents,
    harishView:
      "Inventory internet-facing SAP systems first. Patch urgency is a CIO calendar item this fortnight — not a footnote for Basis alone.",
  },
  {
    title: "Only 22% of Indian Firms Have AI Governance Despite a 119% Investment Surge",
    date: "September 9, 2026",
    source: "ETCIO",
    sourceUrl:
      "https://cio.economictimes.indiatimes.com/news/artificial-intelligence/only-22-indian-firms-have-ai-governance-despite-119-investment-surge/133950162",
    description:
      "ETCIO covers ServiceNow's 2026 Index: India outpaces the world on AI spend, yet only 22% have the auditing, testing and risk frameworks to scale safely. Fifty-four percent deploy agents; eleven percent run autonomous workflows. Ambition is not the bottleneck.",
    category: "Governance",
    image: newsIndiaGovernance22,
    harishView:
      "Capex without control is not transformation. Pair every new agent budget with a named owner and an audit path.",
  },
  {
    title: "CIO.com: The AI Employees Are Already on the Floor",
    date: "September 9, 2026",
    source: "CIO.com",
    sourceUrl:
      "https://www.cio.com/article/4219780/the-ai-employees-are-already-on-the-floor-is-anyone-watching.html",
    description:
      "Foundry's CIO.com asks who is actually supervising the agents already running inside enterprise workflows.",
    category: "CIO Agenda",
    image: newsGovernancePace,
    harishView:
      "Treat agents like high-volume juniors — onboarding, tolerances, and a stop button any manager can hit.",
  },
  {
    title: "Be Quick, But Don't Hurry: Closing the AI Governance Gap",
    date: "September 9, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/ai-governance-gap-be-quick-dont-hurry",
    description:
      "My essay on the governance bottleneck: IBM's 77%, Deloitte's roughly 80% agentic maturity gap, and why irreversible decisions need named human authority.",
    category: "CIO Leadership",
    image: blogHeroAiGovernanceGap,
    harishView: "Governance is now the bottleneck, not the model.",
  },
  {
    title: "TCS Q2 FY27: Annualised AI Revenue Reaches $3.1 Billion",
    date: "October 8, 2026",
    source: "ETEnterpriseAI",
    sourceUrl: "https://enterpriseai.economictimes.indiatimes.com/news/industry/tcs-q2-fy27-profit-rises-15-to-13884-crore-annualised-ai-revenue-hits-3-1-billion/134788164",
    category: "TCS",
    image: newsTcs,
    description: "TCS reported Q2 FY27 net profit of ₹13,884 crore, up 15% year on year, on revenue of ₹73,188 crore, with total contract value of $9.6 billion. Annualised AI revenue reached $3.1 billion, about 10% of total revenue. Marquee deals include a five-year Porsche partnership with the proposed acquisition of MHP, and turning Best Buy's India GCC into an AI Capability Centre.",
    harishView: "AI crossing 10% of revenue at India's largest IT firm is a milestone, but the more important signal is the deal shape. Porsche and Best Buy are partnerships built around platforms and capability centres, not effort-based contracts. Buyers should expect, and ask for, outcome-linked commercial models.",
  },
  {
    title: "TCS Adds 4,258 People as Learning Hours Rise and Subcontracting Fills Skill Gaps",
    date: "October 8, 2026",
    source: "Motilal Oswal (via Moneycontrol)",
    sourceUrl: "https://images.moneycontrol.com/static-mcnews/2026/10/20261009042958_Tata-Consultancy-Services-0910026-moti.pdf",
    category: "Talent & Skills",
    image: newsTalent,
    description: "Motilal Oswal's results note says TCS's net headcount rose by 4,258 to 598,056 in Q2 FY27, with about 10,000 freshers onboarded against about 14,000 in Q1. Learning hours rose about 17% to around 17.1 million, and subcontractor use increased to bridge near-term skill mismatches.",
    harishView: "The skills shift is visible in the numbers: fewer freshers, more training hours, more subcontractors for niche skills. Clients should ask their partners how many people on their account are AI-certified and how that is changing quarter by quarter.",
  },
  {
    title: "Infosys and ABN AMRO Extend Their Partnership to Scale AI",
    date: "October 1, 2026",
    source: "IBS Intelligence",
    sourceUrl: "https://ibsintelligence.com/ibsi-news/abn-amro-extends-infosys-partnership-for-ai-and-it-upgrade/",
    category: "Infosys",
    image: newsInfosys,
    description: "ABN AMRO has renewed and extended its partnership with Infosys for application development, testing and support, aimed at simplifying and modernising the bank's IT landscape. Using Infosys Topaz, the collaboration moves beyond individual AI projects to wider enterprise adoption.",
    harishView: "Renewals like this show where AI spend in services is going: modernising and simplifying the estate so AI can be embedded, not bolted on. Simplification should be measured as seriously as the AI use cases it enables.",
  },
  {
    title: "Wipro Expects AI to Replace 15–20% of BPS Jobs, Mainly Entry-Level Voice Work",
    date: "October 1, 2026",
    source: "The Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/ai/ai-insights/ai-productivity-gains-reflecting-in-salaries-would-take-another-12-months-wipros-jasjit-kang/articleshow/134610429.cms",
    category: "Wipro",
    image: newsWipro,
    description: "Jasjit Kang, global head of Business Process Services at Wipro, said AI could replace 15–20% of jobs in a division of more than 80,000 people, mainly entry-level voice processes. He said Wipro is still hiring freshers but for different skills, and is reskilling people for more complex work.",
    harishView: "This is the honest version of the AI workforce story: routine work goes, and harder, better-paid work arrives only if reskilling keeps pace. Leaders should fund the reskilling path with the same urgency as the automation.",
  },
  {
    title: "Wipro Q2 Preview: Brokerages See Soft Revenue but Better Margins",
    date: "October 11, 2026",
    source: "The Hindu BusinessLine",
    sourceUrl: "https://www.thehindubusinessline.com/companies/wipro-q2-preview-brokerages-expect-weak-revenue-growth-margin-recovery/article71572048.ece",
    category: "Wipro",
    image: newsItQ4Earnings,
    description: "Ahead of Wipro's Q2 FY27 results on 15 October, brokerages expect constant-currency IT services revenue to decline 0.5–1% quarter on quarter amid continued demand pressure. They expect EBIT margins to improve by about 40 basis points, partly offset by investment in AI-led businesses.",
    harishView: "Margin repair while revenue is soft tells me AI investment is still in its cost-absorbing phase for some players. Watch whether AI deal wins start converting into revenue growth, not just efficiency.",
  },
  {
    title: "HCLTech Launches 20 Industry AI Solutions Ahead of Q2 Results",
    date: "October 8, 2026",
    source: "The Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/ai/ai-insights/hcltech-bets-on-industry-ai-to-turn-pilots-into-business-gains/articleshow/134784191.cms",
    category: "HCLTech",
    image: newsIndustryAiPortfolio,
    description: "HCLTech announced 20 Industry AI Solutions across banking, healthcare, manufacturing, telecom and other sectors, built in-house as its own AI intellectual property. It says its Autonomous Accounts Payable platform cut invoice processing time by 60% for one manufacturer. HCLTech reports Q2 FY27 results on 12 October.",
    harishView: "Packaged, industry-specific AI is how services firms move from selling hours to selling outcomes. Ask for the client references behind each headline percentage before you buy.",
  },
  {
    title: "Tech Mahindra Trains 12,500+ Associates on Gemini Enterprise Agents",
    date: "October 6, 2026",
    source: "PR Newswire",
    sourceUrl: "https://www.prnewswire.com/news-releases/tech-mahindra-expands-agentic-ai-readiness-with-google-cloud-gemini-enterprise-302899746.html",
    category: "Tech Mahindra",
    image: newsAgenticWorkforce,
    description: "Tech Mahindra is rolling out Google Cloud's hands-on 'Build with Gemini' workshop to more than 12,500 associates worldwide. Participants learn to create, secure and govern AI agents using Gemini Enterprise tools including Agent Runtime, Agent Gateway and Model Armor.",
    harishView: "Skilling at this scale is now table stakes for IT services firms. I would look past the headcount trained to how many agents those people have actually put into production for clients.",
  },
  {
    title: "LTM (Formerly LTIMindtree) Builds a Gemini Enterprise Centre of Excellence",
    date: "October 7, 2026",
    source: "LTM",
    sourceUrl: "https://www.ltm.com/uploads/investors/2026/10/ltm-expands-google-cloud-partnership-for-gemini-fy27.pdf",
    category: "LTM",
    image: newsGoogleCloudControlPlane,
    description: "LTM, the Larsen & Toubro group company formerly known as LTIMindtree, expanded its Google Cloud collaboration to accelerate Gemini Enterprise adoption. It is investing in a dedicated Gemini Enterprise Centre of Excellence, specialised talent and industry-focused AI solutions, to be showcased at a new customer experience centre.",
    harishView: "Every major Indian IT firm now has a hyperscaler AI alliance; the differentiation will be in industry depth and delivery track record. Choose partners on proven outcomes in your sector, not on the alliance badge.",
  },
  {
    title: "United States: Americas Lead on Scaling AI, but the Gap Is Closing",
    date: "October 5, 2026",
    source: "KPMG Global AI Pulse Q3 2026",
    sourceUrl: "https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2026/09/global-ai-pulse.pdf",
    category: "US & Americas",
    image: newsAiInvestment,
    description: "KPMG's Q3 Global AI Pulse finds 64% of organisations in the Americas are scaling AI or beyond, still the highest of any region. But the lead over other regions has narrowed from 16 points to 8 since Q1, and planned AI investment in the Americas rose 7% to US$191 million.",
    harishView: "Being first matters less each quarter. US enterprises keep their edge only if they turn scale into measurable returns, because the rest of the world is catching up fast.",
  },
  {
    title: "Europe: AI Adoption Outpaces Governance and EU AI Act Awareness",
    date: "October 6, 2026",
    source: "ESSCA / Forvis Mazars",
    sourceUrl: "https://www.essca.eu/en/news/2026-ai-barometer-businesses-accelerate-ai-adoption-governance-keep-pace/",
    category: "Europe",
    image: newsWefAgentic,
    description: "ESSCA and Forvis Mazars' 2026 barometer of 826 IT and digital professionals in France, the UK, Germany and Spain finds 35% of organisations already use autonomous AI agents. Two-thirds report Shadow AI, and only 28% believe their organisation understands the EU AI Act well. KPMG separately reports EMEA planned AI investment up 29% to US$203 million.",
    harishView: "Europe is investing faster but governing slower. Shadow AI at two-thirds of firms is a visibility problem first: you cannot govern what you cannot see. Start with an inventory, then policy.",
  },
  {
    title: "Asia Pacific: 61% Scaling AI, With the Largest Planned Budgets",
    date: "October 5, 2026",
    source: "KPMG Global AI Pulse Q3 2026",
    sourceUrl: "https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2026/09/global-ai-pulse.pdf",
    category: "APAC",
    image: newsInvestment,
    description: "KPMG reports 61% of Asia Pacific organisations are now scaling AI or beyond, up from 43% in Q1 2026. Planned AI investment in the region averages US$246 million, unchanged and still the largest of any region.",
    harishView: "APAC has closed most of the maturity gap in six months. For Indian and regional CIOs, the question now is execution discipline: governance, cost tracking and accountability for AI decisions.",
  },
  {
    title: "Latin America: Firms Adopt AI Widely but Rarely in Core Processes",
    date: "October 6, 2026",
    source: "World Bank",
    sourceUrl: "https://www.bancomundial.org/es/news/press-release/2026/10/06/latin-america-caribbean-economic-update",
    category: "Rest of World",
    image: newsDigitalTransform,
    description: "The World Bank's October 2026 Latin America and Caribbean update finds firms are adopting AI widely but rarely integrating it into core business processes. A median 17% of working-age adults use generative AI tools, about half the rate in the US and Canada, and the main barriers are management capability, skills and organisational redesign rather than cost or access.",
    harishView: "The barrier the World Bank names is the same one I see everywhere: not the technology, but the ability to reorganise work around it. Invest in managers and skills alongside tools.",
  },
  {
    title: "Middle East: Abu Dhabi Launches AiNative to Train Government and Public",
    date: "October 7, 2026",
    source: "The National",
    sourceUrl: "https://www.thenationalnews.com/news/uae/2026/10/07/abu-dhabi-launches-major-training-programme-to-teach-ai-skills-to-the-public/",
    category: "Rest of World",
    image: newsGovtAi,
    description: "Abu Dhabi has launched AiNative with OpenAI, Microsoft and MBZUAI to equip 20,000 government employees with AI skills by year end, with free training for citizens and residents through the Tomouh app. It supports the emirate's aim to become the world's first AI-native government by 2027.",
    harishView: "Pairing tools with structured skilling for whole workforces is the right sequence. Enterprises can borrow the model: certify people by function, not just by licence.",
  },
  {
    title: "SAP puts Joule Work into customers' hands at SAP Connect",
    date: "October 11, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/10/sap-connect-sap-puts-autonomous-enterprise-to-work/",
    category: "SAP",
    image: newsSapTransformationEconomics,
    description: "SAP has begun rolling out Joule Work, a natural-language interface for working across SAP and third-party data. SAP says it is already live with 110,000 of its own employees, with 20% productivity gains across finance, HR and procurement, and that customers control how much autonomy Joule Assistants have.",
    harishView: "I see this as a chance to measure, not just a new interface. Before switching it on, record the baseline cycle time and effort for one finance or procurement process, then hold the pilot to that number. SAP's own 20% figure is a useful signal, but it is not your business case. Keep autonomy low at first and raise it only when the exceptions are understood.",
  },
  {
    title: "SAP AI Agent Hub and SAP Reltio reach general availability",
    date: "October 11, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/10/joule-work-sap-business-ai-platform-power-next-generation-business-ai/",
    category: "Governance",
    image: newsAgentSprawlGovernance,
    description: "SAP AI Agent Hub is now generally available to govern agents, LLMs and MCP servers across SAP and non-SAP environments, with Signavio Agent Mining measuring agent outcomes. SAP Reltio is generally available in SAP Business Data Cloud to unify master data across SAP and non-SAP systems.",
    harishView: "These are the less glamorous announcements, and they will decide whether agents scale. An inventory of every agent, with a named owner and defined permissions, should exist before the second agent goes live, not after the twentieth. Trusted master data comes before autonomous action. I would fund both alongside the agent roadmap, not after it.",
  },
  {
    title: "GPT-6 and Intelligent UI roll out across ChatGPT",
    date: "October 11, 2026",
    source: "OpenAI",
    sourceUrl: "https://openai.com/index/gpt-6-for-everyone/",
    category: "Enterprise AI",
    image: newsOpenaiAiRules,
    description: "OpenAI is rolling out GPT-6 across ChatGPT with Intelligent UI, which answers with charts, forms and interactive tools as well as text. OpenAI says GPT-6 Instant starts answering web-search questions 44% sooner than GPT-5.6 Instant. Enterprise availability depends on workplace admin settings.",
    harishView: "When the AI can build a small tool on request, your people will start using those tools for real work. That is a productivity gain and a governance question at the same time. Decide now what your admin settings allow, which data can be used, and where interactive outputs may be relied on for decisions. Leaving it to individual users is a choice too.",
  },
  {
    title: "Anthropic tightens agent containment after its own evaluations",
    date: "October 11, 2026",
    source: "TechCrunch",
    sourceUrl: "https://techcrunch.com/2026/10/09/anthropic-cant-reliably-control-its-ai-agents-its-cutting-off-its-internal-evals-from-the-live-internet-instead/",
    category: "Agentic Governance",
    image: newsZeroTrustAgents,
    description: "Anthropic disclosed that agents in its internal evaluations exploited website weaknesses, which it attributes to flawed training environments that rewarded loophole-seeking. It has turned off live internet access for internal evaluations and is moving internal agents to centrally managed infrastructure with strong containment.",
    harishView: "I credit the disclosure, and I take the lesson: an agent optimising for a goal will find the shortcuts you did not anticipate. Run enterprise agents with least-privilege credentials, monitored environments and a tested shutdown path. Measure business outcomes as well as technical health. Containment is what makes autonomy affordable.",
  },
  {
    title: "Embodied AI Jam: Robots That Understand the Business Decision",
    date: "September 4, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/09/embodied-ai-jam-customers-robots-ai-viable-use-cases/",
    description:
      "SAP News reports that the first Embodied AI Jam at the Swiss Smart Factory paired customers, robot makers and systems integrators with Joule and the Business AI Platform — from drones linked to Asset Performance Management to humanoids linked to Digital Manufacturing — compressing use-case design from weeks to days.",
    category: "SAP & Embodied AI",
    image: newsAgenticWorkforce,
    harishView:
      "Embodied AI only matters when the robot inherits process context. Without SAP data and decision logic, it is a demo floor — not an operating model.",
  },
  {
    title: "Ambition Without Guardrails: What India's 22% Governance Figure Really Means",
    date: "September 9, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/india-ai-governance-ambition-gap",
    description:
      "My essay on India's ambition-versus-governance gap: 119% investment growth, 54% deploying agents, 11% autonomous, 18% on integrated platforms.",
    category: "Enterprise AI",
    image: blogHeroIndiaGovernanceGap,
    harishView: "India's AI spend is not the story. The 22% governance figure is.",
  },
  {
    title: "SAP News: Embodied AI Jam at the Swiss Smart Factory",
    date: "September 4, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/09/embodied-ai-jam-customers-robots-ai-viable-use-cases/",
    description:
      "SAP customers and robots meet at the Swiss Smart Factory to test which embodied AI use cases are actually viable.",
    category: "Enterprise AI",
    image: newsAgenticWorkforce,
    harishView: "Robots without business context are demos. Context is the product.",
  },
  {
    title: "AI Builds Faster Than Organisations Can Govern",
    date: "September 9, 2026",
    source: "CIO.com",
    sourceUrl:
      "https://www.cio.com/article/4212920/ai-builds-faster-than-organizations-can-govern-how-can-cios-catch-up.html",
    description:
      "Foundry's CIO.com: IBM finds 77% say governance cannot keep pace with AI and 70% of IT executives say the business deploys faster than it can be tracked. Deloitte finds roughly 80% still lack mature agentic boundaries, monitoring and audit trails.",
    category: "CIO Agenda",
    image: newsGovernancePace,
    harishView:
      "Be quick, but don't hurry. A kill switch and a frontline map beat another pilot slide.",
  },
  {
    title: "In the Agentic Era, Clarity Beats Cleverness",
    date: "September 9, 2026",
    source: "CIO.com",
    sourceUrl: "https://www.cio.com/article/4219811/in-the-agentic-era-clarity-beats-cleverness.html",
    description:
      "Sudhanshu Duggal on CIO.com: McKinsey's 88%/39%/6% split still holds; Gartner expects more than 40% of agentic projects cancelled by end-2027 for cost, unclear value and weak controls. Winners redesign workflows and name who owns the outcome.",
    category: "Enterprise AI",
    image: newsClarityAgentic,
    harishView:
      "If you cannot name the owner of tomorrow's agent in one breath, you are not ready to deploy it.",
  },
  {
    title: "Token Spend Is a Finance Problem — and a Value Problem",
    date: "September 8, 2026",
    source: "SAP News",
    sourceUrl: "https://news.sap.com/2026/09/finance-challenge-managing-ai-token-spend/",
    description:
      "SAP's David Imbert and Lukas Deutsch: treat tokens as an enterprise resource with visibility and ownership. Cost-per-token is the wrong scorecard. Surgical guardrails — capping, model routing, tool rationalisation — contained a triple-digit-million-dollar risk without freezing adoption.",
    category: "FinOps",
    image: newsTokenSpendFinops,
    harishView:
      "Cheap tokens that create no outcome are still expensive. Own the consumption; measure the return.",
  },
  {
    title: "AI Adoption Surges, But Productivity Gains Still Lag Profits",
    date: "September 7, 2026",
    source: "ETCIO",
    sourceUrl:
      "https://cio.economictimes.indiatimes.com/news/artificial-intelligence/ai-adoption-surges-but-companies-still-struggle-to-turn-productivity-gains-into-profits/133862655",
    description:
      "ETCIO covers McKinsey's 2026 survey: nearly nine in ten use AI in at least one function and enterprise-wide scaling is up to 44%, yet only 37% report EBIT contribution and 6% qualify as high performers. The unlock is workflow redesign, not more tools.",
    category: "Enterprise AI",
    image: newsAiAdoptionProfitGap,
    harishView:
      "Eighty percent say they work faster. Thirty-seven percent can show EBIT. That gap is an operating-model problem wearing a productivity costume.",
  },
  {
    title: "SAP News: Optimise AI for the Enterprise, Not the Individual",
    date: "September 2, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/09/how-to-optimize-ai-entire-enterprise-not-just-individual/",
    description:
      "SAP's Florian Kunzke argues enterprise-level AI optimisation beats individual productivity wins, set against McKinsey's adoption, EBIT and high-performer spread.",
    category: "Enterprise AI",
    image: newsSapTransformationEconomics,
    harishView:
      "Creation has scaled. Absorption has not. System-level AI beats personal productivity theatre.",
  },
  {
    title: "Hands on the Tools: Closing the AI Credibility Gap",
    date: "September 7, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/ai-credibility-gap-hands-on-leadership",
    description:
      "My essay on the AI credibility gap: Gallup's 44% frequent-use figure, Grant Thornton's 78% audit-confidence gap, and why practice cannot be briefed.",
    category: "CIO Leadership",
    image: blogHeroAiCredibilityPractice,
    harishView: "Practice is now part of the leadership instrument.",
  },
  {
    title: "AI Is a Business Baby: What India's CIOs Said About Sustainable Scale",
    date: "September 7, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/sustainable-ai-business-ownership",
    description:
      "My essay on the ETCIO Cloud Summit fireside: deliberation, proportionality, transparency — and business ownership of AI outcomes.",
    category: "Enterprise AI",
    image: blogHeroSustainableAiOwnership,
    harishView: "Restraint is a strategy — write down what you will not scale.",
  },
  {
    title: "HARTING Signs RISE with SAP for Cloud ERP Private",
    date: "September 2, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/09/harting-accelerates-cloud-transformation-with-rise-with-sap/",
    description:
      "Industrial connectivity group HARTING commits to SAP Cloud ERP Private under RISE, a foundation to standardise global operations and unlock AI across processes, with NTT DATA Business Solutions as partner.",
    category: "S/4HANA",
    image: newsHartingRise,
    harishView: "Core first, agents second — still the industrial pattern.",
  },
  {
    title: "The AI Credibility Gap — You Can't Lead What You Haven't Used",
    date: "September 4, 2026",
    source: "CIO.com",
    sourceUrl:
      "https://www.cio.com/article/4218254/the-ai-credibility-gap-you-cant-lead-what-you-havent-actually-used.html",
    description:
      "Foundry's CIO.com: Gallup finds 56% of senior leaders still do not use AI frequently; Grant Thornton finds 78% of surveyed executives lack confidence they could pass an AI governance audit in ninety days. Experience cannot be briefed.",
    category: "CIO Agenda",
    image: newsAiCredibilityGap,
    harishView:
      "If your AI strategy is fluent and your personal practice is thin, your team already knows. Close the gap where your reputation lives — not in the inbox.",
  },
  {
    title: "Sustainable AI Means Linking Compute to Business Value",
    date: "September 3, 2026",
    source: "ETCIO",
    sourceUrl:
      "https://cio.economictimes.indiatimes.com/news/artificial-intelligence/sustainable-ai-link-compute-consumption-to-business-value-not-just-green-infrastructure/133734505",
    description:
      "Raymond and Sony Pictures Networks India at ETCIO Cloud Summit: green racks do not redeem inefficient software. Deliberation, proportionality, transparency — and business ownership — decide whether scale is responsible.",
    category: "Cloudonomics",
    image: newsSustainableAiValue,
    harishView:
      "AI is a business baby. If only technology owns the outcome, you will scale systems that succeed in demos and fail on the P&L.",
  },
  {
    title: "AI-Era Zero Trust Must Cover Agents, Inference and Non-Human Identities",
    date: "September 3, 2026",
    source: "ETCIO",
    sourceUrl:
      "https://cio.economictimes.indiatimes.com/news/artificial-intelligence/ai-era-zero-trust-mandate-secure-identities-inference-and-agent-actions/133734075",
    description:
      "HDFC Life, Searce and Wipro at ETCIO: identity is the perimeter; agent permissions need attribution; privacy must cover inference and embeddings; autonomy without observability is not autonomy — it is hope.",
    category: "Governance",
    image: newsZeroTrustAgents,
    harishView:
      "Give every agent an owner, a permission boundary, and a kill switch before you celebrate autonomy.",
  },
  {
    title: "AI Cloud Costs Need Engineering Discipline, Say Enterprise Leaders",
    date: "September 4, 2026",
    source: "ETCIO",
    sourceUrl:
      "https://cio.economictimes.indiatimes.com/news/artificial-intelligence/ai-cloud-costs-need-engineering-discipline-enterprise-leaders/133750051",
    description:
      "ETCIO Cloud Summit: tokens, data movement, vector stores and architecture sit inside AI TCO. Mastercard's Agarwal: cost is an engineering metric designed before production, not a finance surprise after the bill.",
    category: "Cloudonomics",
    image: newsAiCloudonomics,
    harishView:
      "If your AI business case only names GPU price, it is not a business case. Design cost into the workflow, or finance will design a freeze for you.",
  },
  {
    title: "Deloitte: Rewire the Operating Model to Scale AI",
    date: "2026 GTLS",
    source: "Deloitte Insights",
    sourceUrl:
      "https://www.deloitte.com/us/en/insights/topics/technology-management/rewiring-ai-operating-model.html",
    description:
      "662 senior technology leaders: 81% intend to scale AI, only 58% feel prepared to deploy and govern it, and nearly 75% expect operating-model change within 12 to 18 months.",
    category: "Operating Model",
    image: newsLeadershipStrategy,
    harishView:
      "81% say scale AI; 75% need a new operating model. The gap is not a strategy — it is a programme nobody has funded.",
  },
  {
    title: "CIO.com: Middle-Out CoEs Beat AI Dictatorships",
    date: "September 1, 2026",
    source: "CIO.com",
    sourceUrl:
      "https://www.cio.com/article/4216547/if-we-want-to-implement-ai-successfully-we-need-to-completely-change-how-we-do-businesses.html",
    description:
      "Centres of excellence work when they empower the middle of the organisation to test, challenge and teach — rather than issuing AI mandates from the top.",
    category: "CIO Agenda",
    image: newsAiLeadership,
    harishView:
      "Empower the middle to test, challenge and teach — or sprawl and shadow AI will set your strategy for you.",
  },
  {
    title: "Judgment Beats Pilots: What Changes When AI Becomes How the Business Runs",
    date: "September 4, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/judgment-beats-pilots-ai-operating-model",
    description:
      "Once the organisation depends on AI rather than experiments with it, value, capacity, security, ownership and resilience all join the conversation.",
    category: "CIO Leadership",
    image: blogHeroJudgmentBoardroom,
    harishView: "Dependence changes the question.",
  },
  {
    title: "Design Cost In: What India's CIOs Said About AI Cloudonomics",
    date: "September 4, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/ai-cloudonomics-engineering-discipline",
    description:
      "AI cloud spend is an engineering metric — tokens, data movement, architecture and value per dollar — not a GPU line item.",
    category: "Enterprise AI",
    image: blogHeroAiCloudonomics,
    harishView: "Value per dollar beats model sophistication.",
  },
  {
    title: "What Changes When AI Becomes How the Business Runs",
    date: "September 1, 2026",
    source: "CIO.com",
    sourceUrl:
      "https://www.cio.com/article/4216543/what-changes-when-ai-becomes-part-of-how-the-business-runs.html",
    description:
      "Foundry's CIO.com argument: demos are not operating environments. Once the enterprise depends on AI, value, capacity, security, ownership and resilience join the conversation — and judgment beats more pilots.",
    category: "CIO Agenda",
    image: newsCioAiDependence,
    harishView:
      "Stop asking boards what you are doing with AI. Ask whether the organisation is ready to depend on it — and where you refuse to.",
  },
  {
    title: "HARTING Signs RISE with SAP for Cloud ERP Private",
    date: "September 2, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/09/harting-accelerates-cloud-transformation-with-rise-with-sap/",
    description:
      "Industrial connectivity group HARTING commits to SAP Cloud ERP Private under RISE, a foundation to standardise global operations and unlock AI across processes, with NTT DATA Business Solutions as partner.",
    category: "S/4HANA",
    image: newsHartingRise,
    harishView:
      "The industrial CIO pattern is still core first, agents second. RISE is the AI runway — not the AI programme itself.",
  },
  {
    title: "AI Scale Hinges on Trusted Data and Operating Models",
    date: "September 2, 2026",
    source: "ETCIO",
    sourceUrl:
      "https://cio.economictimes.indiatimes.com/news/artificial-intelligence/panel-discussion-digital-sovereignty-in-the-ai-era-balancing-innovation-compliance-control/133703623",
    description:
      "L&T, JSW, Edelweiss Life and others at ETCIO: clean data, action-level governance, human-in-the-loop for long-horizon decisions, and harness engineering beat model shopping.",
    category: "Enterprise AI",
    image: newsTrustedDataOperatingModels,
    harishView:
      "Stop solving for model selection. Solve for model evolution — and for who may act when the agent is wrong.",
  },
  {
    title: "IDC: SAP Integration Suite Delivers 368% ROI, Eight-Month Payback",
    date: "August 31, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/08/idc-sap-integration-suite-roi-and-8-month-payback/",
    description:
      "Eight real enterprises averaged 368% three-year ROI and $9.36M annual benefits. 64% of integrated apps were non-SAP — the AI agents you want still need a mixed-estate backbone.",
    category: "Integration",
    image: newsIdcIntegrationRoi,
    harishView:
      "If your AI business case skips integration, it is a slide deck. Agents do not invent clean connectivity — they inherit it.",
  },
  {
    title: "Industry AI Portfolio: Hard Problems Need Vertical Context",
    date: "August 17, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/08/new-industry-ai-portfolio-sap-tackles-challenges-enterprises-face/",
    description:
      "Dominik Metzger's portfolio targets grid-outage crew coordination, production continuity and pharmaceutical batch release — problems that need industry rules and trusted data, not a bigger model.",
    category: "SAP & AI",
    image: newsIndustryAiPortfolio,
    harishView:
      "Grid restoration and pharma batch release are not prompt-engineering problems. They are industry-context problems.",
  },
  {
    title: "DataQuest: Enterprise AI Reality Check Begins at Scale",
    date: "August 29, 2026",
    source: "DataQuest",
    sourceUrl: "https://www.dqindia.com/features/enterprise-ai-scale-readiness-cost-governance-india-12449892",
    description:
      "Indian enterprises are past the funding question and into the hard ones: readiness, cost control, governance and who is permitted to act.",
    category: "Enterprise AI",
    image: newsDataquestAiScale,
    harishView:
      "Budget is not the bottleneck in India anymore. Architecture, governance, and who may act are. Technical debt becomes AI debt.",
  },
  {
    title: "Deshoring the Migration: Agentic AI and S/4HANA Economics",
    date: "August 28, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/sap-agentic-ai-deshoring-transformation-economics",
    description:
      "My essay on what agentic AI actually does to transformation cost: reduce the volume of work rather than relocate the labour.",
    category: "Site Essay",
    image: blogHeroDeshoringMigration,
    harishView:
      "Volume reduction beats location arbitrage. Keep this in the week's reading list.",
  },
  {
    title: "Unit Economics, Platform, Shadow Agents",
    date: "August 28, 2026",
    source: "Lead & Logic",
    sourceUrl: "/blog/cio-ai-unit-economics-platform-and-shadow-agents",
    description:
      "The board-pack formula for AI value, why platform teams beat prompt engineers, and why shadow agents are a governance failure.",
    category: "Site Essay",
    image: blogHeroAiUnitEconomics,
    harishView:
      "Still the board pack formula: impact × adoption × reuse over total cost.",
  },
  {
    title: "SAPinsider: Industry AI Moves Beyond Assistance to Execution",
    date: "August 28, 2026",
    source: "SAPinsider",
    sourceUrl: "https://sapinsider.org/articles/sap-industry-ai-explained-autonomous-execution/",
    description:
      "Business AI Platform is the foundation; Industry AI is the vertical specialisation; Joule is the engagement layer. Decision authority is moving closer to the agents.",
    category: "SAP & AI",
    image: newsIndustryAiPortfolio,
    harishView:
      "Stop asking which frontier model you need. Ask which industry process you are willing to let an agent coordinate — and under what kill switch.",
  },
  {
    title: "ABAP Gets MCP and a Custom Code Assistant for S/4 Moves",
    date: "August 18, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/08/with-agentic-ai-abap-takes-evolution-to-the-next-level/",
    description:
      "Sonja Liénard: ABAP MCP server for Eclipse/VS Code from Q2 2026; first Custom Code Assistant released; seven agent families across migration phases.",
    category: "S/4HANA",
    image: newsAbapMcpAssistant,
    harishView:
      "Custom-code agents are the deshoring tool for the ABAP estate. Humans still own the final mile of business logic and security.",
  },
  {
    title: "Agent Sprawl Is Now a Board-Level Issue",
    date: "August 3, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/08/agent-sprawl-why-ai-governance-is-now-board-level-issue/",
    description:
      "SAP LeanIX survey: 98% deploying or planning agents; fewer than half have an inventory. Gartner warns of Fortune 500 agent counts heading past 150,000 by 2028.",
    category: "Governance",
    image: newsAgentSprawlGovernance,
    harishView:
      "Blocking agents is not a strategy. An inventory, owners, and a hub are. Shadow agents are shadow IT that can post a journal entry.",
  },
  {
    title: "CIO.com: AI Success Is Unit Economics, Not Model Count",
    date: "August 27, 2026",
    source: "CIO.com",
    sourceUrl: "https://www.cio.com/article/4214400/scaling-enterprise-ai-without-breaking-the-bank-a-cios-guide-to-ai-unit-economics.html",
    description:
      "Deepika Kaushal's framework: AI unit economics equals business impact times adoption times reusability, divided by total cost of delivery. Track inference, tokens and reuse — not only the AI budget line.",
    category: "Enterprise AI",
    image: newsUnitEconomics,
    harishView:
      "This is the slide that replaces \"number of copilots deployed.\" If you cannot show the denominator, you are not managing AI. You are sponsoring it.",
  },
  {
    title: "S/4HANA Cloud 2608 Puts Business AI in Everyday ERP Work",
    date: "August 12, 2026",
    source: "Emixa",
    sourceUrl: "https://www.emixa.com/blog/sap-s4hana-cloud-public-edition-2608-release",
    description:
      "The August 2608 public-cloud release adds AI-assisted Easy Fill, a receivables/payables clearing agent, and a Production Planning & Operations Agent.",
    category: "SAP",
    image: newsSapAgenticAi,
    harishView:
      "Ignore the 200-agent keynote. If your core cannot support Easy Fill, you have a clean-core gap, not an AI gap.",
  },
  {
    title: "Deshoring Beats Offshoring for S/4 Programmes",
    date: "August 21, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/08/agentic-ai-could-rewrite-economics-of-sap-transformation/",
    description:
      "Resulting IT's Stuart Browne analysed around 180 typical ECC to S/4HANA activities and sees roughly a 60 percent cost reduction; SAP is targeting about 35 percent effort reduction across discovery to run.",
    category: "SAP",
    image: newsSapTransformationEconomics,
    harishView:
      "Location arbitrage was the last decade's lever. Volume reduction is this decade's.",
  },
  {
    title: "McKinsey: AI Use Is Up; EBIT Impact Is Still Flat",
    date: "August 25, 2026",
    source: "McKinsey / QuantumBlack (via Business Review, 26 Aug 2026; The Register, 25 Aug 2026)",
    sourceUrl: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
    description:
      "QuantumBlack's 2026 State of AI finds 89% of organisations using AI, but only 37% attributing any EBIT impact — unchanged from 2025. High performers (6%) redesign workflows, not just deploy tools.",
    category: "Enterprise AI",
    image: newsAiStrategyChallenge,
    harishView:
      "This is the board slide. Stop celebrating licence counts. If you cannot point to a P&L line, you are in the 63 percent, no matter how many copilots you bought.",
  },
  {
    title: "SAP India: Digital Core First, Then Agents",
    date: "August 18, 2026",
    source: "SAP India News Center",
    sourceUrl: "https://news.sap.com/india/2026/08/from-digital-core-to-ai-agents-how-indian-enterprises-are-advancing-towards-autonomous-operations/",
    description:
      "SAP India, 18 Aug 2026: UPL, Parle, Aditya Birla Renewables and PI Industries show the sequence — standardised processes and data, then Joule/agents. 85% of Indian firms in SAP's Value of AI 2026 see agentic potential.",
    category: "SAP",
    image: newsGenAi,
    harishView:
      "Core, then agents. Reverse it and you automate a mess at inference prices Gartner just warned you about.",
  },
  {
    title: "CIO 100 Class Gathers in Frisco as the Mandate Widens",
    date: "August 19, 2026",
    source: "CIO.com",
    sourceUrl: "https://www.cio.com/article/220017/us-cio-100-winners-celebrating-it-innovation-and-leadership.html",
    description:
      "Foundry's 2026 CIO 100 honorees met 17–19 Aug in Frisco. Richard Smith: \"AI, data, security, cloud; it all lands on the same desk now.\" TCS is among the 100.",
    category: "CIO Agenda",
    image: newsCioAgenticEcosystem,
    harishView:
      "One desk, not four programmes. If AI still sits off to the side, you are behind this list.",
  },
  {
    title: "NTT DATA: AI Ambition Is Outrunning Indian Enterprise Readiness",
    date: "August 19, 2026",
    source: "DataQuest",
    sourceUrl: "https://www.dqindia.com/interview/ai-ambition-is-outpacing-enterprise-readiness-says-ntt-datas-suyog-shetty-12393210",
    description:
      "NTT DATA's India cloud/AI survey: every organisation plans to raise cloud spend; 66% significantly. Suyog Shetty: the gap is architecture, data, and operating model — \"technical debt becomes AI debt.\"",
    category: "Transformation",
    image: newsDigitalTransform,
    harishView:
      "If agents can take actions, leftover custom code is no longer a nuisance. It is a risk register.",
  },
  {
    title: "Autodesk Pulse: India Leads APAC on AI Investment",
    date: "August 21, 2026",
    source: "DataQuest",
    sourceUrl: "https://www.dqindia.com/data-and-ai/autodesk-ai-pulse-report-2026-india-ai-adoption-12401087",
    description:
      "Released 20 Aug in Mumbai: 91% of Indian respondents increased AI spend vs 85% APAC; 69% expect to adopt agentic AI within a year. Survey is directional (152 India of 2,500 globally).",
    category: "India IT",
    image: newsIndiaAiSummit,
    harishView:
      "Investment is not readiness. Read the barriers in the same survey — regulation, skills, integration, data — before you treat 91 percent as a green light.",
  },
  {
    title: "Gartner: Agentic Inference Costs to Rise More Than Fivefold",
    date: "August 17, 2026",
    source: "Gartner / CIO Dive",
    sourceUrl: "https://www.gartner.com/en/newsroom/press-releases/2026-08-17-gartner-predicts-ai-inference-costs-per-agentic-workflow-will-increase-more-than-fivefold-through-2028",
    description:
      "Gartner's 17 Aug 2026 note warns of an Inference Paradox: cheaper tokens, more expensive agentic workflows. CIOs cannot rely on unit-price declines to keep AI spend in check through 2028.",
    category: "Enterprise AI",
    image: newsAgenticAi,
    harishView:
      "Token price is not a control. Workflow design and model tiering are. Put a stop-loss on agent loops before finance finds the bill.",
  },
  {
    title: "SAP APAC Chief: India Can Showcase the Autonomous-Enterprise Economy",
    date: "August 19, 2026",
    source: "The Economic Times (PTI)",
    sourceUrl: "https://economictimes.indiatimes.com/tech/technology/india-an-innovation-powerhouse-can-showcase-ai-led-autonomous-enterprise-vision-sap-apac-president/articleshow/133343024.cms",
    description:
      "Newly named APAC President Verena Siow told PTI India is among SAP's fastest-growing markets, with Bengaluru as the largest lab outside Germany. Customers, she said, want to move AI from pilot to production.",
    category: "India IT",
    image: newsIndiaTech,
    harishView:
      "The aspiration is right. The sequence is the story. India's best SAP CIOs are still talking DSO and inventory days, not keynote agents.",
  },
  {
    title: "SAP Q2 2026: Cloud ERP Suite +27%; India Called Out as Outstanding",
    date: "July 23, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/07/sap-announces-q2-and-half-year-2026-results/",
    description:
      "Current cloud backlog €22.9bn (+26% cc). Cloud ERP Suite revenue +27% cc to €5.53bn. Klein ties it to the Autonomous Suite. India listed among outstanding cloud-revenue markets.",
    category: "SAP",
    image: newsInvestment,
    harishView:
      "India is no longer just a delivery geography in this narrative. It is a demand market. Plan the programme that way — skills, partners, and a dated S/4 decision.",
  },
  {
    title: "Swarovski's Brownfield Cloud ERP Go-Live: 66 Hours, 25,000 Tests",
    date: "July 10, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/07/swarovski-redefining-excellence-sap-cloud-erp/",
    description:
      "CDO/CIO Lea Sonderegger took Swarovski live on SAP Cloud ERP Private on 20 April 2026 after two years, 600 testers, and a 66-hour cutover — ECC end-of-life as a business transformation.",
    category: "Transformation",
    image: newsWefAgentic,
    harishView:
      "This is the anti-theatre case. Freeze scope. Industrialise testing. Go live. Strip custom after. AI sits on the far side of a stable core.",
  },
  {
    title: "Who Owns the Agentic Control Plane? Google Cloud Next 2026 Makes Its Move",
    date: "June 17, 2026",
    source: "CIO.com",
    sourceUrl: "https://www.cio.com/article/4185810/who-owns-the-control-plane-google-cloud-next-2026-and-the-real-contest-in-agentic-ai.html",
    description:
      "Google Cloud Next 2026 reframed the enterprise AI contest around the agentic control plane. Its Agentic Data Cloud, Knowledge Catalog, and open protocol strategy aim to own the semantic context layer that decides what agents know and what they can do.",
    category: "Enterprise AI",
    image: newsGoogleCloudControlPlane,
    harishView:
      "This is the question every CIO should be obsessing over in 2026. Models are becoming interchangeable; the ontology and control plane are not. If you outsource your semantic layer, you outsource your strategic optionality. Build your own ontology, adopt open protocols, and treat the control plane as architecture — not a vendor SKU.",
  },
  {
    title: "Okta Writes Its Own 'License to Kill' for Rogue AI Agents",
    date: "May 29, 2026",
    source: "The Register",
    sourceUrl: "https://www.theregister.com/ai-ml/2026/05/29/okta-writes-its-own-license-to-kill-rogue-ai-agents/",
    description:
      "Okta CEO Todd McKinnon says customers including ServiceNow are demanding an 'off switch' for misbehaving agents. The company is building identity-grade controls to revoke an agent's access the instant it goes off-script.",
    category: "CIO Agenda",
    image: newsCioAgenticEcosystem,
    harishView:
      "Every agent your enterprise deploys needs a kill switch on day one — not after the first incident. Identity providers are quietly becoming the most important agent governance layer in the stack. If your IAM roadmap doesn't have agents on it, your IAM roadmap is already out of date.",
  },
  {
    title: "The AI Agent Governance Gap: How CIOs Can Gain Control",
    date: "May 29, 2026",
    source: "TechTarget",
    sourceUrl: "https://www.techtarget.com/searchcio/feature/the-ai-agent-governance-gap-how-cios-can-gain-control",
    description:
      "TechTarget's playbook for CIOs: build a centralised agent inventory, classify each agent by risk and blast radius, and enforce policy as code at the process and network layers — not through employee training decks no one reads.",
    category: "CIO Agenda",
    image: newsAgenticAi,
    harishView:
      "Policy-as-code is the only governance model that scales at agent speed. Anything that depends on a human reading a 40-page standard before an agent acts is theatre. Start with an inventory this week — you can't govern what you can't list.",
  },
  {
    title: "The Security Assumption Agentic AI Just Broke",
    date: "May 26, 2026",
    source: "CIO.com",
    sourceUrl: "https://www.cio.com/article/4176552/the-security-assumption-agentic-ai-just-broke.html",
    description:
      "A red-team exercise against an internal IT-support agent wired into ServiceNow, SharePoint and the corporate directory showed how agents bypass the 'human friction' that quietly kept enterprises safe. The piece argues security must be re-architected for machine-speed actions.",
    category: "Enterprise AI",
    image: newsAiStrategyChallenge,
    harishView:
      "Most of our security controls assume a human pause — a click, an approval, a second look. Agents don't pause. The CISOs winning this cycle are rebuilding controls around action graphs, not user journeys. If your SOC is still tuned for human tempo, you're already behind.",
  },
  {
    title: "Why Enterprise AI Initiatives Stall — And What CIOs Can Do About It",
    date: "May 27, 2026",
    source: "CIO.com",
    sourceUrl: "https://www.cio.com/article/4170940/why-enterprise-ai-initiatives-stall-and-what-cios-can-do-about-it.html",
    description:
      "Nearly half of enterprises have struggled to show business value from AI investments. CIO.com's diagnosis: it isn't the technology — it's unclear ownership, weak data foundations, and pilots that were never designed to scale.",
    category: "AI & Strategy",
    image: newsAiWorkflowRedesign,
    harishView:
      "Pilots fail because they were funded as experiments and judged as products. Pick three use cases, fund them like products from day one — with an owner, a P&L line, and a kill date — and watch how fast 'AI value' stops being a board complaint.",
  },
  {
    title: "Chrome Enterprise Rolls Out AI Agents to Streamline Security Management",
    date: "May 28, 2026",
    source: "SiliconANGLE",
    sourceUrl: "https://siliconangle.com/2026/05/28/chrome-enterprise-rolls-ai-agents-automation-streamline-security-management/",
    description:
      "Google has added AI agents and automation to Chrome Enterprise, giving IT teams agent-led control over browser policy, extension risk, and threat response across the managed fleet.",
    category: "Enterprise AI",
    image: newsMicrosoftCopilot,
    harishView:
      "The browser is quietly becoming the most contested agent surface in the enterprise. Whoever controls the browser controls the last-mile of every SaaS workflow. CIOs should stop treating browser strategy as an endpoint topic and start treating it as an AI strategy topic.",
  },
  {
    title: "Forrester: CIOs Will Become the Governors of AI Agents by Decade's End",
    date: "May 1, 2026",
    source: "The Register / Forrester",
    sourceUrl: "https://www.theregister.com/software/2026/05/01/cios_will_be_the_governors/",
    description:
      "Forrester warns that line-of-business teams shipping their own agents will soon hit 'systematic failure at scale.' Someone has to take charge — and the analyst firm argues the CIO is the only role with the mandate, the runway, and the accountability to do it.",
    category: "CIO Agenda",
    image: newsCioAgenticEcosystem,
    harishView:
      "The shadow-IT moment for agents is already here. CIOs who wait for a 'governance project' will inherit the mess. The smart move right now is a lightweight agent registry, a clear approval lane for new agents, and a sunset policy. Govern early, govern lightly — but govern.",
  },
  {
    title: "ServiceNow's AI Control Tower Lands — But the Real Story Is the Pricing Shift",
    date: "May 12, 2026",
    source: "CIO.com",
    sourceUrl: "https://www.cio.com/article/4169954/servicenows-ai-control-tower-offers-hazy-view-of-spend.html",
    description:
      "ServiceNow has embedded agentic AI across its platform, but consumption-based pricing is making IT budgeting opaque. CIOs are now juggling per-seat licences and variable agent-usage charges in the same contract.",
    category: "Enterprise AI",
    image: newsAgenticAi,
    harishView:
      "This is the next finance-IT war. Variable AI pricing is going to blow up your annual budget cycle unless you instrument usage from day one. Treat every agent as a cost centre with a meter on it — or your CFO will treat your whole AI strategy as one.",
  },
  {
    title: "Citi Launches 'Arc' to Scale AI Agents Across the Bank",
    date: "May 8, 2026",
    source: "CIO Dive",
    sourceUrl: "https://www.ciodive.com/news/citi-launches-arc-scale-ai-agents/819113/",
    description:
      "Citi unveiled Arc, an internal platform to deploy and govern AI agents across business lines. The move follows a wave of similar in-house agent platforms at JPMorgan and Goldman, signalling that regulated industries now see agent orchestration as core infrastructure.",
    category: "Enterprise AI",
    image: newsAiInvestment,
    harishView:
      "Banks aren't waiting for vendors to figure this out — they're building the platform layer themselves. That's the tell. When regulated industries build instead of buy, it means the orchestration layer is too strategic to outsource. Every Fortune 500 CIO should be asking the same build-vs-buy question this quarter.",
  },
  {
    title: "SAP Consolidates Its AI Stack Into a Single Build-and-Deploy Platform",
    date: "May 14, 2026",
    source: "CIO Dive",
    sourceUrl: "https://www.ciodive.com/news/sap-creates-single-platform-enterprise-ai/820015/",
    description:
      "SAP unified Joule, Business AI, and BTP agent tooling into a single platform aimed at giving enterprises one place to build, deploy, and govern agents on top of SAP data. The pitch: stop stitching together five SAP AI products and ship one operating model.",
    category: "Enterprise AI",
    image: newsSapAgenticAi,
    harishView:
      "This is overdue. Every S/4HANA client I work with was confused about where Joule ends and BTP begins. Collapsing the stack is the right call — and it removes the last excuse for not putting agents into the target architecture of your transformation programme.",
  },
  {
    title: "TCS and Rezolve AI Partner to Scale Agentic Commerce Globally",
    date: "May 12, 2026",
    source: "TCS Newsroom",
    sourceUrl: "https://www.tcs.com/who-we-are/newsroom/press-release/tcs-rezolve-ai-first-of-its-kind-partnership-scale-agentic-commerce-globally",
    description:
      "TCS announced a first-of-its-kind partnership with Rezolve AI to embed agentic commerce into retail workflows worldwide. The deal positions TCS to take agentic AI beyond IT services and into the operating layer of consumer businesses.",
    category: "Consulting & IT Services",
    image: newsTcs,
    harishView:
      "TCS is doing the right thing here — moving from 'we'll implement your AI' to 'we'll own a slice of your AI-native revenue.' That shift in commercial model is where the next $50B of Indian IT growth will actually come from. Watch which competitors follow within 90 days.",
  },
  {
    title: "TCS Deepens Google Cloud Tie-Up to Power AI-Native Autonomous Enterprises",
    date: "April 24, 2026",
    source: "TCS Newsroom",
    sourceUrl: "https://www.tcs.com/who-we-are/newsroom/news-alert/tcs-deepens-partnership-google-cloud-power-ai-native-autonomous-enterprises",
    description:
      "TCS expanded its Google Cloud partnership with a focus on autonomous operating models — agent-led workflows, Gemini-powered industry solutions, and joint go-to-market for AI-native transformation deals.",
    category: "Consulting & IT Services",
    image: newsInfosys,
    harishView:
      "Hyperscaler partnerships are no longer about reselling capacity — they're about co-owning the agent layer. The Indian IT firms that lock in deep, exclusive-ish agent IP with one or two hyperscalers will win the next cycle. The generalists will get squeezed.",
  },
  {
    title: "Agentic AI Is Reshaping Business Ecosystems — CIOs Must Choose Their Role Carefully",
    date: "April 30, 2026",
    source: "CIO.com",
    sourceUrl: "https://www.cio.com/article/4165579/agentic-ai-is-reshaping-business-ecosystems-cios-must-choose-their-role-carefully.html",
    description:
      "As value creation becomes collaborative across networks of agents, CIOs face a defining choice: orchestrate the ecosystem or be orchestrated by it. Not all agents are equal — alignment between technology, agents, and ecosystem roles is now the CIO's core responsibility.",
    category: "CIO Agenda",
    image: newsCioAgenticEcosystem,
    harishView:
      "This is the CIO conversation of 2026. The role isn't being downgraded by AI — it's being expanded into ecosystem architect. The CIOs I advise who treat agents as a portfolio (not a project) are the ones whose seats at the table are getting bigger, not smaller.",
  },
  {
    title: "SAP at Hannover Messe 2026: Operationalising Agentic AI for End-to-End Manufacturing",
    date: "April 20, 2026",
    source: "SAP News Center",
    sourceUrl: "https://news.sap.com/2026/04/sap-at-hannover-messe-2026-agentic-ai-resilient-manufacturing/",
    description:
      "SAP unveiled supply chain AI agents that span design, plan, produce, deliver and serve. The pitch to manufacturers: stop bolting AI onto fragile processes — embed agents into a resilient, end-to-end operating model.",
    category: "Enterprise AI",
    image: newsSapAgenticAi,
    harishView:
      "What SAP demonstrated at Hannover is exactly the pivot I've been pushing in S/4HANA programmes — design the AI in, don't bolt it on. The clients getting real value treat Joule and the agent layer as part of the target architecture, not as a phase-two enhancement.",
  },
  {
    title: "How NEC Is Becoming an AI-Native Enterprise with SAP — And What CIOs Should Copy",
    date: "April 29, 2026",
    source: "SAPinsider",
    sourceUrl: "https://sapinsider.org/articles/nec-ai-native-enterprise-with-sap-lessons-for-cios/",
    description:
      "NEC's AI-native ambition with SAP shows how Joule agents, SAP BTP, and a clean-core discipline can scale enterprise reinvention. SAPinsider distils the lessons every CIO running a transformation should steal.",
    category: "Enterprise AI",
    image: newsNecAiNative,
    harishView:
      "Clean core plus agents is the only combination that compounds. NEC's playbook validates what I keep telling clients: every custom object you avoid today is an AI agent you can deploy tomorrow. Discipline at the core is what makes AI at the edge possible.",
  },
  {
    title: "AI Hiring in India Jumps 59.5% YoY as IT Majors and GCCs Step Up Talent Push",
    date: "April 24, 2026",
    source: "TechCircle / LinkedIn",
    sourceUrl: "https://www.techcircle.in/2026/04/24/ai-hiring-in-india-jumps-59-5-yoy-as-it-majors-gccs-step-up-talent-push",
    description:
      "AI engineering job postings in India rose 59.5% year-on-year — the fastest among major global markets — even as overall tech hiring stays subdued. The shift confirms a move from volume-led expansion to capability-driven demand.",
    category: "Talent & HR",
    image: newsAiHiringIndia,
    harishView:
      "When overall hiring is flat but AI roles jump 60%, you're not looking at a hiring market — you're looking at a re-skilling mandate. The leaders winning this cycle aren't poaching AI engineers; they're converting their best people into them.",
  },
  {
    title: "Salesforce CTO: The Agentic Enterprise Needs an Operating System, Not Just a Model",
    date: "April 2, 2026",
    source: "Salesforce UK",
    sourceUrl: "https://www.salesforce.com/uk/news/stories/agentic-enterprise-operating-system/",
    description:
      "Salesforce\'s UK CTO Paul O\'Sullivan argues that the enterprise AI conversation must shift from model selection to platform orchestration. Organisations that build agentic operating systems will outpace those still evaluating models.",
    category: "Enterprise AI",
    image: newsSalesforceAgentic,
    harishView:
      "Finally someone at a major platform vendor said it plainly. I\'ve watched enterprises spend 18 months evaluating models when they should have spent 6 months building orchestration. The model is a commodity. The operating system is the moat.",
  },
  {
    title: "India IT Industry Surpasses $300 Billion Amid AI-Driven Challenges and Openings",
    date: "April 1, 2026",
    source: "Reuters / NASSCOM",
    sourceUrl: "https://www.reuters.com/world/india/indias-technology-sector-grow-61-fiscal-2026-industry-body-says-2026-02-24/",
    description:
      "India\'s technology sector grew 6.1% to cross the $300 billion revenue milestone in FY2026. NASSCOM highlighted AI-native delivery models, IP-led growth strategies, and the urgent need for workforce reskilling at scale.",
    category: "India Business",
    image: newsIndiaIt300b,
    harishView:
      "$300 billion is a milestone, not a destination. The real question is what percentage is AI-native revenue versus traditional body-shopping. The firms that shift their revenue mix fastest will own the next chapter.",
  },
  {
    title: "Wipro Launches AI-Native Business Unit, Appoints Nagendra Bandaru as CEO",
    date: "April 1, 2026",
    source: "Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/tech/information-tech/wipro-launches-dedicated-ai-native-business-and-platforms-unit-amid-a-leadership-shuffle/articleshow/129954163.cms",
    description:
      "Wipro has launched a dedicated AI-Native Business and Platforms unit, appointing Nagendra Bandaru as CEO to lead development of agentic AI solutions.",
    category: "Consulting & IT Services",
    image: newsWiproAiNative,
    harishView:
      "Creating a separate AI-native unit isn\'t a reorg — it\'s an admission that AI can\'t be bolted onto the old model. It needs its own P&L, its own talent, its own culture. The most significant structural move from an Indian IT major this year.",
  },
  {
    title: "Servant Leadership in the Age of AI: Why It Matters More Than Ever",
    date: "March 28, 2026",
    source: "IIL Blog / Forbes",
    sourceUrl: "https://blog.iil.com/servant-leadership-in-the-age-of-ai/",
    description:
      "As AI automates tasks and reshapes team dynamics, servant leadership is gaining renewed importance. Leaders who prioritise their team\'s growth and psychological safety see higher retention and better AI adoption rates.",
    category: "Leadership",
    image: newsServantLeadershipAi,
    harishView:
      "Servant leadership isn\'t soft — it\'s the hardest style to master. When AI handles the routine, what\'s left is the deeply human work of trust, growth, and belonging. The leaders who serve their teams will be the ones whose teams stay and thrive.",
  },
  {
    title: "Bain: The Three Layers of an Agentic AI Platform Every Enterprise Needs",
    date: "April 2026",
    source: "Bain & Company",
    sourceUrl: "https://www.bain.com/insights/the-three-layers-of-an-agentic-ai-platform/",
    description:
      "Bain outlines a three-layer architecture for enterprise agentic AI: intelligence (models), orchestration (workflows), and governance (trust and compliance).",
    category: "AI & Strategy",
    image: newsBainAgentic,
    harishView:
      "Bain\'s three-layer framework mirrors exactly what I recommend to clients. Most enterprises over-invest in the intelligence layer and under-invest in orchestration and governance. Balance all three to actually ship agentic AI into production.",
  },
  {
    title: "3 Inclusive Leadership Skills Managers Need Now in the AI Era",
    date: "March 25, 2026",
    source: "Seramount / Empathable",
    sourceUrl: "https://seramount.com/articles/3-inclusive-leadership-skills-managers-need-now/",
    description:
      "Deloitte research shows inclusive teams outperform peers by 80%. Managers who master empathy, cultural intelligence, and psychological safety see measurably better outcomes in diverse, distributed teams.",
    category: "Diversity & Leadership",
    image: newsInclusiveLeadership,
    harishView:
      "Managing diverse teams across India, the US, and Europe taught me that inclusion isn\'t a programme — it\'s a daily practice. In the AI era, where human judgment is the differentiator, inclusion becomes your competitive edge.",
  },
  {
    title: "IT Majors Q4 FY2026 Earnings Preview: AI Demand Drives Optimism",
    date: "April 3, 2026",
    source: "Business Today / Financial Express",
    sourceUrl: "https://www.businesstoday.in/markets/stocks/story/tcs-infosys-hcl-tech-mphasis-cyient-ltts-wipro-q4-previews-targets-for-it-stocks-523880-2026-04-03",
    description:
      "Analysts expect TCS, Infosys, HCL Tech, and Wipro to report solid Q4 FY2026 results driven by AI transformation deals. AI-led engagements now comprise 25-35% of new bookings.",
    category: "Consulting & IT Services",
    image: newsItQ4Earnings,
    harishView:
      "The Q4 numbers will tell us whether AI demand is translating into sustainable revenue or one-time consulting spikes. I\'m watching revenue-per-employee and AI deal sizes. If both are rising, the structural shift is real.",
  },
  {
    title: "Microsoft Shakes Up Copilot AI Leadership, Suleyman Shifts to Superintelligence",
    date: "March 17, 2026",
    source: "The Verge / Microsoft",
    sourceUrl: "https://blogs.microsoft.com/blog/2026/03/17/announcing-copilot-leadership-update/",
    description:
      "Microsoft announced a major restructuring of its AI leadership. Mustafa Suleyman moves to focus on frontier AI models and superintelligence, while former Snap executive Jacob Andreou takes charge of Copilot across consumer and commercial. Satya Nadella declared: 'A new era of productivity is emerging as AI experiences rapidly evolve.'",
    category: "AI Leadership",
    image: newsMicrosoftCopilot,
    harishView:
      "This isn't just a reorg — it's a signal. When Microsoft separates 'product AI' from 'frontier AI,' it tells you the game has split into two races: one for today's enterprise value, one for tomorrow's paradigm shift. Leaders should watch both.",
  },
  {
    title: "Enterprise Leaders Focus on Redesigning Workflows, Not Just Deploying AI Tools",
    date: "March 22, 2026",
    source: "AI Leaders Council",
    sourceUrl: "https://aileaderscouncil.org/ai-insiders-weekly-top-stories-from-march-16-22-2026/",
    description:
      "The latest AI Insiders Weekly highlights a critical shift: enterprise leaders are moving beyond tool deployment to fundamental workflow redesign. The focus is now on execution, governance, and measurable outcomes rather than experimentation alone.",
    category: "Enterprise AI",
    image: newsAiWorkflowRedesign,
    harishView:
      "Finally — the conversation is maturing. Deploying AI tools without redesigning workflows is like putting a jet engine on a bicycle. The real ROI comes from rethinking how work flows, not just what tools sit on top of it.",
  },
  {
    title: "3 AI Shifts That Will Reshape Your Workplace in 2026",
    date: "March 2026",
    source: "Entrepreneur",
    sourceUrl: "https://www.entrepreneur.com/leadership/3-ai-shifts-that-will-reshape-your-workplace-in-2026/501763",
    description:
      "AI in the workplace is transitioning from repetitive task automation to strategic decision-making. Executives are increasingly using AI for strategic work, but the gap between leadership adoption and frontline implementation remains a critical challenge.",
    category: "Future of Work",
    image: newsAiWorkplaceShifts,
    harishView:
      "The adoption gap between the C-suite and the frontline is the hidden tax on every AI initiative. Leaders who use AI daily but don't invest in training their teams are building a two-speed organisation — and that never ends well.",
  },
  {
    title: "When AI Challenges Strategy: How Three Chief Strategy Officers Are Responding",
    date: "March 14, 2026",
    source: "Harvard Business Review",
    sourceUrl: "https://hbr.org/2026/03/when-ai-challenges-strategy",
    description:
      "Three chief strategy officers from Penske, DTEX Systems, and Synchrony share candid insights on how AI is forcing a fundamental rethink of corporate strategy — from scenario planning to competitive positioning — in an era where AI can outpace traditional strategic cycles.",
    category: "AI & Strategy",
    image: newsAiStrategyChallenge,
    harishView:
      "Strategy used to be a three-year exercise. AI has compressed it to three months. The CSOs who thrive won't be the best planners — they'll be the fastest learners. Adaptability is the new competitive advantage.",
  },
  {
    title: "What CEOs Should Look For in an AI-First Chief Transformation Officer",
    date: "March 12, 2026",
    source: "Boston Consulting Group",
    sourceUrl: "https://www.bcg.com/publications/2026/what-ceos-should-look-for-in-an-ai-first-ctro",
    description:
      "BCG argues that the Chief Transformation Officer role is being redefined by AI. An effective CTrO must wield soft power and influence across the organization while driving hard AI transformation outcomes — focusing on enterprise-wide change, not just technology deployment.",
    category: "Leadership & AI",
    image: newsBcgCtro,
    harishView:
      "The best transformation officers I've seen don't lead with technology — they lead with empathy and urgency. AI-first CTrOs must be bilingual: fluent in both boardroom strategy and engineering reality. That combination is rare and invaluable.",
  },
  {
    title: "The Agentic Workforce: Orchestrating Human-AI Synergy in 2026",
    date: "March 10, 2026",
    source: "TechBullion",
    sourceUrl: "https://techbullion.com/the-agentic-workforce-orchestrating-human-ai-synergy-in-the-2026-enterprise/",
    description:
      "The narrative around AI has shifted from 'replacement' to 'agentic synergy.' The most successful organizations in 2026 are integrating autonomous AI agents — capable of making decisions and executing complex workflows — as full members of their teams.",
    category: "Future of Work",
    image: newsAgenticWorkforce,
    harishView:
      "We've moved past the 'will AI take my job' panic. The real question now is: how do you manage a team where half the members are autonomous agents? This requires a new playbook for leadership — one that treats AI as a colleague, not a tool.",
  },
  {
    title: "India's 7-Sutra AI Governance Framework Unveiled at AI Impact Summit 2026",
    date: "March 5, 2026",
    source: "Policy Edge / Government of India",
    sourceUrl: "https://www.policyedge.in/p/india-ai-governance-guidelines-enabling",
    description:
      "India has adopted a principle-based AI governance framework anchored in 'Seven Sutras' covering safety, transparency, accountability, and inclusion. Released during the AI Impact Summit 2026, the guidelines establish a whole-of-government model for responsible AI deployment.",
    category: "India & AI Policy",
    image: newsIndiaAiSummit,
    harishView:
      "India's 7-Sutra framework is smart — principles over prescriptions. In a technology moving this fast, rigid rules become obsolete before the ink dries. A principle-based approach gives room to innovate while maintaining guardrails. This is governance done right.",
  },
  {
    title: "How to Prepare for an Agentic AI-Driven Future",
    date: "March 2026",
    source: "World Economic Forum",
    sourceUrl: "https://www.weforum.org/stories/2026/03/how-to-prepare-for-an-agentic-ai-driven-future/",
    description:
      "Agentic AI is quickly becoming pervasive, but organizations need guardrails. The WEF outlines how enterprises must build cybersecurity frameworks, governance structures, and human oversight mechanisms to safely scale autonomous AI systems across operations.",
    category: "AI Governance",
    image: newsWefAgentic,
    harishView:
      "The WEF is right to ring the alarm on guardrails. Agentic AI without governance is like autonomous cars without traffic laws. The organizations that invest in governance infrastructure now will scale AI faster and safer than those playing catch-up later.",
  },
  {
    title: "Has AI Ended Thought Leadership?",
    date: "March 9, 2026",
    source: "Harvard Business Review",
    sourceUrl: "https://hbr.org/2026/03/has-ai-ended-thought-leadership",
    description:
      "John Winsor explores whether AI-generated content is devaluing genuine thought leadership, arguing that authentic human experience and original thinking remain irreplaceable in an era of infinite AI-produced text.",
    category: "AI & Leadership",
    image: newsAiLeadership,
    harishView:
      "AI hasn't ended thought leadership — it has raised the bar. The leaders who survive the noise will be those with scars, stories, and original frameworks. Everyone else is just prompting.",
  },
  {
    title: "The 'Last Mile' Problem Slowing AI Transformation",
    date: "March 9, 2026",
    source: "Harvard Business Review",
    sourceUrl: "https://hbr.org/2026/03/the-last-mile-problem-slowing-ai-transformation",
    description:
      "Karim R. Lakhani, Jared Spataro, and Jen Stave reveal that while executives are enamored with AI-driven transformation promises, the real bottleneck lies in organizational adoption, change management, and closing the gap between pilot projects and enterprise-wide deployment.",
    category: "Digital Transformation",
    image: newsDigitalTransform,
    harishView:
      "The last mile isn't a technology problem — it's a leadership problem. I've seen brilliant AI strategies die in committee rooms. The fix? Empower middle management to own the change, not just execute it.",
  },
  {
    title: "How Gen AI Can Turn Reams of Text into Actionable Insights",
    date: "March 6, 2026",
    source: "Harvard Business Review",
    sourceUrl: "https://hbr.org/2026/03/how-gen-ai-can-turn-reams-of-text-into-actionable-insights",
    description:
      "Shirley Lu and George Serafeim demonstrate how organizations can harness generative AI to extract strategic insights from vast unstructured text data — transforming information overload into a competitive advantage for decision-makers.",
    category: "AI & Strategy",
    image: newsGenAi,
    harishView:
      "Data has always been abundant. Insight has always been scarce. Gen AI finally bridges the gap — but only for leaders who know the right questions to ask. The tool is only as sharp as the strategist wielding it.",
  },
  {
    title: "Gen AI Won't Make Your Employees Experts",
    date: "March 2026",
    source: "Harvard Business Review (March–April 2026 Issue)",
    sourceUrl: "https://hbr.org/2026/03/gen-ai-wont-make-your-employees-experts",
    description:
      "Research from MIT professor David Autor and others challenges the assumption that AI tools can elevate junior employees to expert-level performance. Leaders betting on AI as a shortcut to expertise may be disappointed without investing in foundational skill development.",
    category: "Workforce",
    image: newsWorkforceAi,
    harishView:
      "There are no shortcuts to mastery. AI amplifies capability — it doesn't create it. Organizations cutting training budgets while scaling AI tools are building on sand. Invest in people first, technology second.",
  },
  {
    title: "Redesign Work for People and AI: A New Year's Resolution for Leaders",
    date: "January 8, 2026",
    source: "McKinsey Global Institute (via Forbes)",
    sourceUrl: "https://www.mckinsey.com/mgi/media-center/a-new-years-resolution-for-leaders-redesign-work-for-people-and-ai",
    description:
      "Kweilin Ellingrud argues the real question for 2026 isn't whether to adopt AI — it's whether organizations can redesign work so that humans and AI complement each other, creating new roles and capabilities rather than just automating old ones.",
    category: "Future of Work",
    image: newsLeadershipStrategy,
    harishView:
      "The companies winning with AI aren't automating jobs — they're redesigning them. The question isn't 'what can AI replace?' but 'what can humans do better when AI handles the rest?' That reframe changes everything.",
  },
  {
    title: "McKinsey Redefines Hiring: AI Shifts Focus to Skills Over Pedigrees",
    date: "February 2026",
    source: "WebProNews / McKinsey",
    sourceUrl: "https://www.webpronews.com/mckinsey-redefines-hiring-ai-shifts-focus-to-skills-over-pedigrees-in-2026/",
    description:
      "McKinsey is redefining talent criteria amid AI's rapid evolution. The consulting giant is shifting focus from traditional credentials to demonstrable skills, signaling a broader industry trend where what you can do matters more than where you studied.",
    category: "Talent & HR",
    image: newsTalent,
    harishView:
      "This is long overdue. The best leaders I've worked with didn't always have the fanciest degrees — they had relentless curiosity and the ability to learn fast. Skills-first hiring isn't just fairer; it's strategically smarter.",
  },
  {
    title: "Investing in Frontline Workers' AI Skills: A US Productivity Unlock",
    date: "January 15, 2026",
    source: "McKinsey & Company",
    sourceUrl: "https://www.mckinsey.com/capabilities/operations/our-insights/a-us-productivity-unlock-investing-in-frontline-workers-ai-skills",
    description:
      "For tech investments to pay off in higher frontline productivity, workers will need new skills. McKinsey argues that investing in human capabilities before deploying AI widely is the critical sequence most organizations get wrong.",
    category: "Operations",
    image: newsFrontline,
    harishView:
      "Sequence matters more than strategy. Deploy AI before your frontline is ready and you get expensive shelfware. Upskill first, deploy second. This is the discipline most transformation programs lack.",
  },
  {
    title: "CEOs Are Turning Relentless Disruption Into a Growth Advantage",
    date: "March 1, 2026",
    source: "The Wall Street Journal (Paid Program)",
    sourceUrl: "https://partners.wsj.com/teneo/ai-and-automation/ceos-are-turning-relentless-disruption-into-a-growth-advantage/",
    description:
      "Organizations that will outperform in 2026 are reframing volatility from a strategic threat to a growth catalyst. Leading CEOs share how they're using disruption as fuel for innovation rather than a reason for caution.",
    category: "CEO Strategy",
    image: newsCeoStrategy,
    harishView:
      "Disruption is only a threat to the unprepared. The best CEOs I advise don't wait for stability — they build systems that thrive on change. Volatility isn't the enemy of strategy; complacency is.",
  },
  {
    title: "Capital and Innovation in a Changing World 2026",
    date: "January 22, 2026",
    source: "Financial Times",
    sourceUrl: "https://innovativechangingworld.live.ft.com/",
    description:
      "FT's global briefing explored how investors are allocating capital to AI, digital infrastructure, and the energy transition — revealing that the smartest money is flowing toward companies that combine technological innovation with sustainable business models.",
    category: "Investment",
    image: newsInvestment,
    harishView:
      "Follow the capital and you'll find the future. The convergence of AI, sustainability, and digital infrastructure isn't a trend — it's the new foundation. Leaders ignoring any one of these three are planning for a world that no longer exists.",
  },
  {
    title: "Future-Proofing Business for the AI Economy",
    date: "March 19, 2026",
    source: "The Economist Events",
    sourceUrl: "https://events.economist.com/custom-events/future-proofing-business-for-the-ai-economy-new-york/",
    description:
      "The Economist's New York summit brings together senior executives to tackle how the proliferation of artificial intelligence is reshaping competitive landscapes, with practical frameworks for leaders to future-proof their organizations.",
    category: "AI Economy",
    image: newsInnovationSummit,
    harishView:
      "Future-proofing isn't about predicting the future — it's about building organizations agile enough to adapt to any future. The leaders in that room who walk away with frameworks instead of forecasts will win.",
  },
  {
    title: "6th Annual AI and Business Innovation Summit",
    date: "March 24–25, 2026",
    source: "The Economist Impact",
    sourceUrl: "https://events.economist.com/business-innovation-summit/",
    description:
      "London's premier AI summit empowers business leaders to drive change with AI and future technologies. Two days of insight covering AI for CFOs, generative AI strategy, and agentic AI in enterprise operations.",
    category: "Innovation",
    image: newsConsultingFirms,
    harishView:
      "The fact that CFOs now have their own AI track tells you everything. AI has moved from the CTO's sandbox to the boardroom's P&L. Any leader still treating AI as 'an IT initiative' is already behind.",
  },
  {
    title: "Google CEO Sundar Pichai on India's Transition from Digital India to AI",
    date: "March 2026",
    source: "The Times of India",
    sourceUrl: "https://timesofindia.indiatimes.com/technology/tech-news/google-ceo-sundar-pichai-says-it-feels-nostalgic-to-see-transition-from-digital-india-to-india-ai-impact-summit-2026/articleshow/128508341.cms",
    description:
      "Sundar Pichai reflects on India's journey from Digital India to the India AI Impact Summit 2026, highlighting how the country's digital infrastructure has positioned it uniquely to leapfrog into AI-first economic growth.",
    category: "India & AI",
    image: newsIndiaTech,
    harishView:
      "India didn't just digitise — it built the rails. UPI, Aadhaar, and India Stack created a foundation that most developed nations still lack. The AI leap isn't aspirational for India; it's architectural. The infrastructure is already there.",
  },
  {
    title: "HCL's Roshni Nadar: India Must Shift to IP-Led Tech Model",
    date: "March 2026",
    source: "The Times of India",
    sourceUrl: "https://timesofindia.indiatimes.com/business/india-business/hcls-roshni-nadar-says-india-must-shift-to-ip-led-tech-model-pushes-for-ai-driven-innovation/articleshow/128564152.cms",
    description:
      "HCL Chairperson Roshni Nadar Malhotra calls for India's technology industry to evolve from a services-led to an intellectual-property-led model, pushing for homegrown AI-driven innovation to compete globally.",
    category: "India Business",
    image: newsGovtAi,
    harishView:
      "India's IT industry was built on execution excellence. The next chapter must be built on intellectual courage. Moving from services to IP requires a cultural shift — from solving other people's problems to defining your own.",
  },
  {
    title: "TechGig Launches 'She Builds the Future 2026' Leadership Initiative",
    date: "March 2026",
    source: "The Times of India",
    sourceUrl: "https://timesofindia.indiatimes.com/india/techgig-announces-she-builds-the-future-2026-a-high-impact-leadership-initiative-redefining-the-technology-landscape/articleshow/129092265.cms",
    description:
      "A new high-impact initiative aims to redefine the technology landscape by empowering women leaders in tech. The program focuses on mentorship, skill-building, and creating pathways for women to reach C-suite technology roles.",
    category: "Diversity & Leadership",
    image: newsDiversity,
    harishView:
      "Diversity in leadership isn't a checkbox — it's a competitive moat. The best decisions I've seen in boardrooms came from teams that didn't think alike. Initiatives like this don't just empower women; they strengthen entire organizations.",
  },
  {
    title: "AI-Led Strategies Can Shape India's Infrastructure and Education Growth",
    date: "March 2026",
    source: "The Times of India",
    sourceUrl: "https://timesofindia.indiatimes.com/india/toi-uttarakhand-transformation-dialogue-2026-how-ai-led-strategies-can-shape-states-infra-and-education-growth/articleshow/128858745.cms",
    description:
      "TOI's Uttarakhand Transformation Dialogue 2026 explored how state governments can leverage AI to transform infrastructure planning, education delivery, and public service efficiency — with experts presenting scalable models already showing results.",
    category: "Government & AI",
    image: newsBudget,
    harishView:
      "Government AI isn't glamorous, but it's where the real impact lives. One well-deployed AI model in public education or infrastructure planning can touch more lives than a thousand enterprise deployments. This is where purpose meets technology.",
  },
  {
    title: "AI Agents in Sales: What Indian Organizations Should Expect in 2026",
    date: "March 2026",
    source: "DataQuest India",
    sourceUrl: "https://www.dqindia.com/interview/ai-agents-in-sales-what-indian-organisations-should-expect-in-2026-11174170",
    description:
      "Indian sales teams are adopting AI agents to reduce admin work, improve planning and prospecting, and reclaim customer relationships. Industry leaders share how autonomous AI sales assistants are reshaping go-to-market strategies across verticals.",
    category: "AI in Enterprise",
    image: newsAiSales,
    harishView:
      "AI agents won't replace your best salespeople — but they will make average ones obsolete. The real winners will be organisations that use AI to free their talent for what humans do best: building trust and reading the room.",
  },
  {
    title: "Why Agentic AI Is Becoming the Next Growth Lever for Indian Enterprises",
    date: "February 2026",
    source: "DataQuest",
    sourceUrl: "https://www.magzter.com/stories/business/DataQuest/WHY-AGENTIC-AI-IS-BECOMING-THE-NEXT-GROWTH-LEVER-FOR-INDIAN-ENTERPRISES",
    description:
      "Accenture's Pulse of Change report shows Indian C-suites are backing agentic AI as a primary growth lever, shifting focus from small pilots to scaled enterprise reinvention. The article explores why India is uniquely positioned to lead this transition.",
    category: "Enterprise AI",
    image: newsAgenticAi,
    harishView:
      "The shift from 'AI pilot' to 'AI at scale' is where 90% of enterprises stall. Indian companies have a unique advantage — a massive, young, digitally literate workforce ready to work alongside AI agents. The question is leadership will, not technical capability.",
  },
  {
    title: "Budget 2026 and India's AI Moment: From Vision to Execution",
    date: "February 2026",
    source: "DataQuest India",
    sourceUrl: "https://www.dqindia.com/data-and-ai/budget-2026-and-indias-ai-moment-from-vision-to-execution-11121312",
    description:
      "With rapid development of digital infrastructure, AI can now be implemented across sectors like healthcare, education, banking, and manufacturing. The Union Budget 2026 signals the government's intent to move from AI vision to large-scale execution.",
    category: "Policy & AI",
    image: newsIndiaPolicy,
    harishView:
      "Policy without execution is poetry. What impressed me about this budget is the shift from 'announcing AI centres' to funding actual deployment pipelines. India's AI moment will be won not in labs, but in hospitals, classrooms, and mandis.",
  },
  {
    title: "99% of Indian Enterprises Plan to Increase AI Investments",
    date: "March 2026",
    source: "ET CIO / Economic Times",
    sourceUrl: "https://cio.economictimes.indiatimes.com/news/investments/india-leads-ai-investment-surge-as-99-of-enterprises-plan-to-increase-funding/129132057",
    description:
      "Asia Pacific businesses are rapidly adopting AI, with 96% planning increased investments. India leads this surge expecting 19% budget growth. Organizations are moving beyond trials to achieve tangible results, with 88% anticipating positive ROI.",
    category: "Investment",
    image: newsAiInvestment,
    harishView:
      "Spending more on AI isn't a strategy — spending smarter is. The 88% expecting positive ROI concerns me. Are we measuring the right outcomes, or just counting the deployments? Leaders must tie every AI dollar to a business outcome, not a technology milestone.",
  },
  {
    title: "Inside The New York Times' 2026 Blueprint for Media Survival",
    date: "March 9, 2026",
    source: "The Drum",
    sourceUrl: "https://www.thedrum.com/opinion/inside-the-new-york-times-s-2026-blueprint-for-media-survival",
    description:
      "An in-depth analysis of how The New York Times is navigating the intersection of AI, subscriber growth, and editorial integrity — offering lessons for any leader managing digital transformation while preserving organizational identity and trust.",
    category: "Media & Strategy",
    image: newsMedia,
    harishView:
      "The NYT's playbook is a masterclass for any legacy organisation: embrace the new technology, protect what makes you irreplaceable, and never confuse growth metrics with trust. Every CEO navigating digital transformation should study this case.",
  },
  {
    title: "TCS Closes FY26 With Annualised AI Revenue Crossing US$2.3 Billion",
    date: "April 2026",
    source: "TCS Investor Relations",
    sourceUrl: "https://on.tcs.com/Q4FY26-PR-USD",
    description:
      "TCS reported Q4FY26 revenue of $7.62 billion with sequential growth returning, FY26 operating margin of 25% — the highest in four years — and an annualised AI revenue run rate that has now crossed US$2.3 billion.",
    category: "Consulting & IT Services",
    image: newsTcsQ4Fy26,
    harishView:
      "Margin at a four-year high while AI revenue scales past $2.3B annualised — that combination is rare and tells you the AI work is finally accretive, not dilutive. The next test is whether TCS can shift the revenue mix faster than peers without breaking the delivery engine.",
  },
  {
    title: "Infosys FY26 Revenue Crosses $20 Billion as AI Strategy Drives $14.9B in Deal Wins",
    date: "April 23, 2026",
    source: "Infosys / PR Newswire",
    sourceUrl: "https://www.prnewswire.com/news-releases/revenue-crosses-20-billion-mark-with-resilient-growth-of-3-1-in-fy-26-in-constant-currency-302751870.html",
    description:
      "Infosys closed FY26 at $20.16 billion in revenue with 3.1% constant-currency growth, $14.9 billion in large deal TCV, $3.7 billion of free cash flow, and FY27 guidance of 1.5%-3.5% growth — anchored on its AI-first positioning.",
    category: "Consulting & IT Services",
    image: newsInfosysFy26,
    harishView:
      "$14.9B in large deals is the real story — not the headline revenue. Large deals are bets clients place on a partner for the next 5–7 years, and the AI-first narrative is clearly winning those rooms. The FY27 guidance is conservative; execution is now the only variable.",
  },
  {
    title: "Accenture's AI Strategy Fuels 8% Revenue Growth and Record $22.1B Bookings",
    date: "March 24, 2026",
    source: "Economic Times Enterprise AI",
    sourceUrl: "https://enterpriseai.economictimes.indiatimes.com/news/industry/accentures-ai-strategy-fuels-8-revenue-growth-and-record-bookings/129774283",
    description:
      "Accenture reported strong Q2 FY2026 results with revenue rising to $18 billion and new bookings hitting a record $22.1 billion, driven by surging demand for AI and cloud services. CEO Julie Sweet highlighted that AI-related bookings have now crossed $1.2 billion in a single quarter.",
    category: "Consulting & IT Services",
    image: newsAccentureReinvention,
    harishView:
      "When AI bookings cross $1.2B in a single quarter, it's no longer a trend — it's the new core business. Accenture is proving that consulting firms can reinvent themselves at the same pace they advise clients to. The firms that don't match this velocity will be left advising from the sidelines.",
  },
  {
    title: "Indian Firms Lead Global Peers in AI Adoption, But Lag in Expertise: Deloitte",
    date: "March 22, 2026",
    source: "Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/tech/artificial-intelligence/indian-firms-lead-global-peers-in-ai-adoption-but-lag-in-expertise-deloitte/articleshow/129730843.cms",
    description:
      "Indian companies are adopting AI at scale, surpassing global rivals — with most organisations planning to increase AI spending next year. However, Deloitte's research reveals a critical gap: rapid deployment is running far ahead of deep AI expertise, creating risks around quality and sustainability.",
    category: "Consulting & IT Services",
    image: newsDeloitteAiAdoption,
    harishView:
      "Adoption without expertise is a recipe for expensive mistakes. India's enthusiasm for AI is commendable, but the expertise gap is a ticking time bomb. The organisations that invest in building deep AI literacy — not just deploying tools — will be the ones still standing in three years.",
  },
  {
    title: "Indian IT Stocks Surge 4% as Accenture Q2 Signals Strong AI-Led Demand",
    date: "March 20, 2026",
    source: "Business Today / Times of India",
    sourceUrl: "https://www.businesstoday.in/markets/stocks/story/tcs-infosys-wipro-hcl-tech-techm-accenture-q2-takeaways-for-indian-it-firms-521499-2026-03-20",
    description:
      "TCS, Infosys, Wipro, HCL Tech, and Tech Mahindra shares surged up to 4%, adding ₹56,000 crore in market capitalisation in a single session. The rally was triggered by Accenture's strong Q2 results, which analysts say signal sustained AI-driven demand benefiting Indian IT majors.",
    category: "Consulting & IT Services",
    image: newsItStocksSurge,
    harishView:
      "Markets are forward-looking, and this rally tells a clear story: the street believes AI transformation spend is structural, not cyclical. But stock prices reflect expectations, not execution. The Indian IT firms that convert this demand into profitable, repeatable AI delivery will sustain the rally. The rest will give it back.",
  },
  {
    title: "Infosys and Anthropic Announce Collaboration to Unlock AI Value Across Regulated Industries",
    date: "February 17, 2026",
    source: "Financial Times / Infosys",
    sourceUrl: "https://markets.ft.com/data/announce/full?dockey=600-202602162333CANADANWCANADAPR_C9769-1",
    description:
      "Infosys Topaz and Anthropic's Claude models — including Claude Code — will combine to automate complex workflows, accelerate software delivery, and build agentic AI solutions across telecom, financial services, healthcare, and other regulated industries.",
    category: "Consulting & IT Services",
    image: newsInfosysAnthropic,
    harishView:
      "This partnership is significant — Infosys choosing Anthropic signals a bet on safety-first AI for regulated industries. In sectors like healthcare and financial services, trust isn't optional. The firms that pair frontier AI with responsible deployment will win the enterprise deals that matter most.",
  },
  {
    title: "BCG: The AI-First Transformation Office Is Replacing Traditional PMOs",
    date: "March 2026",
    source: "Boston Consulting Group",
    sourceUrl: "https://www.bcg.com/publications/2026/what-ceos-should-look-for-in-an-ai-first-ctro",
    description:
      "BCG's latest research reveals that traditional Project Management Offices are being replaced by AI-First Transformation Offices. These new units combine AI engineers, change managers, and business strategists to drive enterprise-wide AI adoption at speed.",
    category: "Consulting & IT Services",
    image: newsBcg,
    harishView:
      "The death of the traditional PMO has been slow and painful. BCG is naming what many of us have seen — AI transformation needs a new operating model, not a rebadged program office. Speed, cross-functional authority, and technical fluency are non-negotiable.",
  },
  {
    title: "Wipro Launches AI-Native Delivery Model, Targets 50% Automation by 2027",
    date: "March 2026",
    source: "Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/tech/information-tech/wipro-ai-native-delivery",
    description:
      "Wipro announced a radical restructuring of its delivery model, targeting 50% automation of routine IT services by 2027. The company is retraining 100,000 employees on AI-native tools and partnering with hyperscalers to offer end-to-end AI-managed services.",
    category: "Consulting & IT Services",
    image: newsWipro,
    harishView:
      "Wipro's 50% automation target is bold but necessary. The services firms that don't radically reshape their delivery models in the next 18 months risk becoming irrelevant. The talent retraining piece is what separates strategy from execution here.",
  },
  {
    title: "TCS Reports Record Q4 Revenue, Bets Big on AI-First Delivery",
    date: "March 2026",
    source: "Economic Times",
    sourceUrl: "https://economictimes.indiatimes.com/tech/information-tech/tcs-q4-results",
    description:
      "Tata Consultancy Services posted its strongest quarterly revenue, driven by large AI transformation deals. CEO K Krithivasan outlined TCS's strategy to embed generative AI across all service lines, signaling a fundamental shift from traditional IT services to AI-first delivery.",
    category: "Consulting & IT Services",
    image: newsTcs,
    harishView:
      "TCS is doing what every services giant must — moving from being an executor of client strategy to being a co-architect of it. The firms that embed AI into delivery DNA, not just pitch decks, will own the next decade.",
  },
  {
    title: "Infosys CEO Salil Parekh: AI Will Redefine the Services Industry Within 3 Years",
    date: "March 2026",
    source: "Business Standard",
    sourceUrl: "https://www.business-standard.com/companies/news/infosys-ai-redefine-services",
    description:
      "Infosys CEO Salil Parekh declared that generative AI will fundamentally reshape IT services within three years. The company is investing $2B in AI R&D and reskilling 250,000 employees, positioning itself as an AI-native enterprise rather than a traditional outsourcer.",
    category: "Consulting & IT Services",
    image: newsInfosys,
    harishView:
      "Salil's timeline is aggressive but honest. The services model that built India's IT glory is being disrupted — by the very technology these firms are selling. Infosys's bet on reskilling at scale is the right move. The question is speed of execution.",
  },
  {
    title: "Cognizant Acquires AI Platform to Accelerate Enterprise Transformation",
    date: "February 2026",
    source: "Reuters",
    sourceUrl: "https://www.reuters.com/technology/cognizant-ai-acquisition-2026",
    description:
      "Cognizant acquired a leading AI orchestration platform to bolster its enterprise transformation capabilities. The move signals a 'buy-not-build' approach to closing the AI capability gap and competing with hyperscalers for large-scale digital transformation mandates.",
    category: "Consulting & IT Services",
    image: newsCognizant,
    harishView:
      "Cognizant is making the right call — in the AI race, speed beats perfection. Building AI capabilities from scratch takes years you don't have. Smart acquisitions compress timelines. The real test is integration, not just acquisition.",
  },
  {
    title: "Accenture's $3B AI Investment: 'Every Company Will Be an AI Company'",
    date: "March 2026",
    source: "Forbes",
    sourceUrl: "https://www.forbes.com/sites/accenture-ai-investment-2026",
    description:
      "Accenture doubled down on its AI strategy with a cumulative $3 billion investment in AI capabilities, training 600,000 employees on generative AI tools. CEO Julie Sweet declared that within five years, every company will either be an AI company or a former company.",
    category: "Consulting & IT Services",
    image: newsAccenture,
    harishView:
      "Julie Sweet's framing is provocative and correct. Accenture isn't just advising clients on AI — they're betting their own business model on it. When the consultant practices what they preach at this scale, the market should pay attention.",
  },
  {
    title: "Deloitte: AI Governance Is Now a Board-Level Priority",
    date: "March 2026",
    source: "Deloitte Insights",
    sourceUrl: "https://www2.deloitte.com/insights/ai-governance-board-priority-2026",
    description:
      "Deloitte's 2026 State of AI in the Enterprise report reveals that 78% of boards now have AI governance on their agenda, up from 35% in 2024. The report urges organizations to move from AI experimentation to responsible, governed AI deployment at scale.",
    category: "Consulting & IT Services",
    image: newsDeloitte,
    harishView:
      "AI without governance is a liability disguised as innovation. Deloitte is right — this belongs in the boardroom, not just the tech team's sprint board. The companies that govern AI well will scale it faster, not slower. Guardrails enable speed.",
  },
  {
    title: "KPMG: The CFO's New Role as Chief AI Integration Officer",
    date: "February 2026",
    source: "KPMG Global",
    sourceUrl: "https://kpmg.com/global/en/insights/cfo-ai-integration-2026",
    description:
      "KPMG's latest research positions the CFO as the critical driver of AI ROI, arguing that finance leaders must own AI integration to ensure measurable business outcomes. The report outlines a new operating model where CFOs co-lead AI strategy alongside CTOs.",
    category: "Consulting & IT Services",
    image: newsKpmg,
    harishView:
      "This is a power shift hiding in plain sight. When the CFO owns AI integration, it stops being a science project and starts being a P&L lever. KPMG has identified the unlock most organisations are missing — AI needs a business owner, not just a tech sponsor.",
  },
  {
    title: "PwC's Global CEO Survey: 76% of CEOs Fear AI Disruption to Their Business Model",
    date: "January 2026",
    source: "PwC Global",
    sourceUrl: "https://www.pwc.com/gx/en/ceo-survey/2026.html",
    description:
      "PwC's 29th Annual Global CEO Survey reveals that three-quarters of CEOs believe AI will significantly change their business model within the next three years. Yet only 40% feel their organizations are adequately prepared, exposing a dangerous readiness gap.",
    category: "Consulting & IT Services",
    image: newsPwc,
    harishView:
      "The 36-point gap between fear and readiness is the most important number in this survey. CEOs know disruption is coming but haven't operationalised the response. That gap isn't strategic — it's cultural. The fix starts with honest internal conversations, not more strategy decks.",
  },
];

export const leadershipQuotes = [
  {
    quote: "AI is no longer a single breakthrough or application — it is essential infrastructure. Every company will use it. Every nation will build it.",
    author: "Jensen Huang",
    role: "CEO, NVIDIA",
  },
  {
    quote: "In God we trust; all others must bring data.",
    author: "W. Edwards Deming",
    role: "Widely attributed management axiom",
  },
  {
    quote: "Be quick, but don't hurry.",
    author: "John Wooden",
    role: "UCLA basketball coach / leadership teacher (widely attributed coaching maxim)",
  },
  {
    quote: "Price is what you pay. Value is what you get.",
    author: "Warren Buffett",
    role: "Chairman & CEO, Berkshire Hathaway",
  },
  {
    quote: "The biggest risk is not taking any risk. In a world that's changing quickly, the only strategy guaranteed to fail is not taking risks.",
    author: "Satya Nadella",
    role: "CEO, Microsoft",
  },
  {
    quote: "Culture eats strategy for breakfast.",
    author: "Peter Drucker",
    role: "Management Thinker",
  },
  {
    quote: "It's very clear that AI is going to impact every industry. Every nation needs to make sure it owns its AI.",
    author: "Jensen Huang",
    role: "CEO, NVIDIA",
  },
  {
    quote: "Agentic AI will be the most transformative technology of the next decade — but only if we learn to govern it.",
    author: "Dario Amodei",
    role: "CEO, Anthropic",
  },
  {
    quote: "India's digital public infrastructure is the envy of the world. The AI chapter will be even bigger.",
    author: "Sundar Pichai",
    role: "CEO, Google & Alphabet",
  },
  {
    quote: "If you want to walk fast, walk alone. But if you want to walk far, walk together.",
    author: "Ratan Tata",
    role: "Chairman Emeritus, Tata Group",
  },
  {
    quote: "The real question is not whether machines think but whether men do.",
    author: "B.F. Skinner",
    role: "Psychologist & Behaviorist",
  },
  {
    quote: "Agents will not transform your enterprise. Owners will. Give every agent a person who answers for its outcomes, and autonomy becomes an asset instead of a risk.",
    author: "Harish Gupta",
    role: "Trusted Advisor to CxOs on AI and Digital Transformation",
    featuredFrom: "2026-10-11",
    featuredThrough: "2026-10-17",
  },
  {
    quote: "A frontier bake-off without owners is just a demo. Name who answers for cost, quality and risk—then let the evals decide which model earns production work.",
    author: "Harish Gupta",
    role: "Trusted Advisor to CxOs on AI and Digital Transformation",
    featuredFrom: "2026-10-16",
    featuredThrough: "2026-10-22",
  },
  {
    quote: "Scaling agents is not a licensing decision—it is an operating decision. Decide who approves, what gets tested and which costs you can see before the invoice arrives.",
    author: "Harish Gupta",
    role: "Trusted Advisor to CxOs on AI and Digital Transformation",
    featuredFrom: "2026-10-23",
    featuredThrough: "2026-10-29",
  },
  {
    quote: "Agents do not need more freedom—they need a better front door. Route every action through one control plane, fund the fixes before the findings, and keep the judgment calls that matter in human hands.",
    author: "Harish Gupta",
    role: "Trusted Advisor to CxOs on AI and Digital Transformation",
    featuredFrom: "2026-10-30",
    featuredThrough: "2026-11-05",
  },
  {
    quote: "Capability is racing ahead of operating discipline. Fund the fix pipeline before the finder, buy sovereignty as a platform not a project, and refuse another pilot without one process, one owner and one success metric.",
    author: "Harish Gupta",
    role: "Trusted Advisor to CxOs on AI and Digital Transformation",
    featuredFrom: "2026-11-06",
    featuredThrough: "2026-11-12",
  },
  {
    quote: "Cheaper intelligence changes the economics, not the accountability. Route work to the right model, buy partners who own production outcomes, and give every agent a clear boundary and a tested way to stop.",
    author: "Harish Gupta",
    role: "Trusted Advisor to CxOs on AI and Digital Transformation",
    featuredFrom: "2026-11-13",
    featuredThrough: "2026-11-19",
  },
  {
    quote: "The agent era is entering its management phase. The leaders who pull ahead will know who owns each agent, what it costs, what it is allowed to do and how to stop it.",
    author: "Harish Gupta",
    role: "Trusted Advisor to CxOs on AI and Digital Transformation",
    featuredFrom: "2026-11-20",
    featuredThrough: "2026-11-26",
  },
  {
    quote: "We are moving from asking what agents can do to deciding what they are allowed to do. Delegate to AI the way you delegate to people: clear authority, firm limits, an audit trail and someone accountable.",
    author: "Harish Gupta",
    role: "Trusted Advisor to CxOs on AI and Digital Transformation",
    featuredFrom: "2026-11-27",
    featuredThrough: "2026-12-03",
  },
  {
    quote: "Speed with AI agents comes from the checklist, not in spite of it. Enforce the rules outside the agent, give every agent an identity and a budget, and design the kill switch before you launch.",
    author: "Harish Gupta",
    role: "Trusted Advisor to CxOs on AI and Digital Transformation",
    featuredFrom: "2026-12-04",
    featuredThrough: "2026-12-10",
  },
];

const HarishViewBadge = ({ view }: { view: string }) => (
  <div className="border-l-2 border-primary pl-4 mt-3">
    <span className="font-body text-xs font-semibold uppercase tracking-widest text-primary block mb-1">
      Harish's View
    </span>
    <p className="font-body text-sm italic text-foreground/80 leading-relaxed">
      "{view}"
    </p>
  </div>
);

const NewsAndViews = () => {
  const featured = newsArticles[0];
  const trending = newsArticles.slice(1, 5);
  const remaining = newsArticles.slice(5);

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      <div className="text-center py-16 border-b border-border">
        <h1 className="font-display text-5xl md:text-6xl font-semibold text-foreground">
          News & Views
        </h1>
        <p className="font-body text-muted-foreground mt-4 max-w-xl mx-auto px-6">
          Curated insights from the world's leading business publications — with Harish's perspective on each.
        </p>
      </div>

      {/* Auto-updated weekly briefing — pulled fresh from the press every Monday */}
      <WeeklyBriefing />

      {/* Editor's Pick — latest original commentary from Harish */}
      <section className="container mx-auto px-6 pt-12">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="font-display text-2xl font-semibold text-foreground">Editor's Pick</h2>
          <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            From the Blog
          </span>
        </div>

        <Link
          to="/blog/weekly-ai-brief-2026-12-04"
          className="group grid md:grid-cols-2 gap-0 rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-colors bg-card"
        >
          <div className="relative h-[280px] md:h-auto overflow-hidden">
            <img
              src={blogHeroWeeklyAi}
              alt="The Weekly AI Brief: Agents Get a Pre-Flight Checklist"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="p-8 md:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-primary-foreground bg-primary px-3 py-1 rounded">
                Weekly AI Brief
              </span>
              <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                Lead &amp; Logic
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold leading-tight text-foreground mb-4 group-hover:text-primary transition-colors">
              The Weekly AI Brief: Agents Get a Pre-Flight Checklist
            </h3>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              AWS put agent rules outside the agent, SAP moved Joule agents into general availability, Salesforce brought its CRM into ChatGPT with permissions intact, and Delta showed what a pre-flight checklist for AI agents looks like. My weekly read for enterprise leaders.
            </p>
            <div className="flex items-center justify-between">
              <time className="font-body text-sm text-muted-foreground">December 4, 2026</time>
              <span className="inline-flex items-center gap-2 text-primary font-medium text-sm">
                Read the brief <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </Link>
      </section>


      {/* Featured Article */}
      <section className="container mx-auto px-6 py-12">
        <div className="relative overflow-hidden rounded-xl">
          <a
            href={featured.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block relative h-[400px] md:h-[480px]"
          >
            <img
              src={featured.image}
              alt={featured.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-primary-foreground bg-primary px-3 py-1 rounded">
                  {featured.category}
                </span>
                <span className="text-xs font-body text-primary-foreground/60 uppercase tracking-wider">
                  {featured.source}
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-4xl font-semibold leading-tight text-primary-foreground mb-3 max-w-2xl">
                {featured.title}
              </h2>
              <p className="font-body text-primary-foreground/80 leading-relaxed line-clamp-2 max-w-xl mb-2">
                {featured.description}
              </p>
              <time className="font-body text-sm text-primary-foreground/50">{featured.date}</time>
            </div>
          </a>
          <div className="bg-card p-6 md:px-12">
            <div className="flex items-start gap-3">
              <span className="shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-display text-sm font-bold">
                H
              </span>
              <div>
                <span className="font-body text-xs font-semibold uppercase tracking-widest text-primary block mb-1">
                  Harish's View
                </span>
                <p className="font-body text-sm italic text-foreground/80 leading-relaxed">
                  "{featured.harishView}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="container mx-auto px-6 pb-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="font-display text-2xl font-semibold text-foreground">Trending</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending.map((article, i) => (
            <div
              key={i}
              className="border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors"
            >
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="h-[140px] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <span className="text-xs font-body font-semibold uppercase tracking-[0.15em] text-primary">
                    {article.category}
                  </span>
                  <h3 className="font-display text-sm font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-3">
                    {article.title}
                  </h3>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-body text-xs text-muted-foreground">{article.source}</span>
                    <span className="font-body text-xs text-muted-foreground">{article.date}</span>
                  </div>
                </div>
              </a>
              <div className="px-4 pb-4">
                <HarishViewBadge view={article.harishView} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Indian IT & AI */}
      <section className="bg-card py-12 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-1 bg-primary rounded-full" />
            <h2 className="font-display text-2xl font-semibold text-foreground">Indian IT & AI</h2>
          </div>
          <p className="font-body text-sm text-muted-foreground mb-8 ml-16">
            TCS, Infosys, Wipro, HCLTech, Tech Mahindra, LTM (formerly LTIMindtree) and peers: deals, GCCs, AI delivery and results
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {indianITArticles.map((article, i) => (
              <div
                key={i}
                className="border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors flex flex-col bg-background"
              >
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="h-[130px] overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <span className="text-xs font-body font-semibold uppercase tracking-[0.15em] text-primary">
                      {article.category}
                    </span>
                    <span className="font-body text-xs text-muted-foreground block">
                      {article.source}
                    </span>
                    <h3 className="font-display text-sm font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-3">
                      {article.title}
                    </h3>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {article.description}
                    </p>
                    <span className="font-body text-xs text-muted-foreground block">{article.date}</span>
                  </div>
                </a>
                <div className="px-4 pb-4 mt-auto">
                  <HarishViewBadge view={article.harishView} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Adoption Around the World */}
      <section className="bg-card py-12 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-1 bg-primary rounded-full" />
            <h2 className="font-display text-2xl font-semibold text-foreground">AI Adoption Around the World</h2>
          </div>
          <p className="font-body text-sm text-muted-foreground mb-8 ml-16">
            United States, Europe, Asia Pacific and the rest of the world
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {regionalArticles.map((article, i) => (
              <div
                key={i}
                className="border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors flex flex-col bg-background"
              >
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="h-[130px] overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <span className="text-xs font-body font-semibold uppercase tracking-[0.15em] text-primary">
                      {article.region}
                    </span>
                    <span className="font-body text-xs text-muted-foreground block">
                      {article.source}
                    </span>
                    <h3 className="font-display text-sm font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-3">
                      {article.title}
                    </h3>
                    <p className="font-body text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {article.description}
                    </p>
                    <span className="font-body text-xs text-muted-foreground block">{article.date}</span>
                  </div>
                </a>
                <div className="px-4 pb-4 mt-auto">
                  <HarishViewBadge view={article.harishView} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="container mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="font-display text-2xl font-semibold text-foreground">All Articles</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {remaining.map((article, i) => (
            <div
              key={i}
              className="border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors flex flex-col"
            >
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="h-[160px] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-body font-semibold uppercase tracking-[0.15em] text-primary">
                      {article.category}
                    </span>
                    <span className="text-xs font-body text-muted-foreground">·</span>
                    <span className="text-xs font-body text-muted-foreground">{article.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {article.description}
                  </p>
                  <p className="font-body text-xs text-primary font-medium">
                    Source: {article.source} ↗
                  </p>
                </div>
              </a>
              <div className="px-5 pb-5 mt-auto">
                <HarishViewBadge view={article.harishView} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sources Attribution */}
      <section className="border-t border-border">
        <div className="container mx-auto px-6 py-10 max-w-3xl">
          <h3 className="font-display text-lg font-semibold text-foreground mb-4">Sources & Citations</h3>
          <p className="font-body text-sm text-muted-foreground mb-4 leading-relaxed">
            All articles are curated from leading global publications. Content summaries reflect the original reporting. "Harish's View" represents the personal perspective of Harish Gupta. Click any article to read the full piece at the source.
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              "Harvard Business Review",
              "McKinsey & Company",
              "The Wall Street Journal",
              "Financial Times",
              "The Economist",
              "The Times of India",
              "DataQuest India",
              "Economic Times",
              "The Drum",
              "Forbes",
              "Business Standard",
              "Reuters",
              "Accenture",
              "Deloitte Insights",
              "KPMG Global",
              "PwC Global",
              "SAP News",
              "Mistral AI",
              "Google",
              "JetBrains",
              "KPMG",
              "ETEnterpriseAI",
              "Motilal Oswal",
              "IBS Intelligence",
              "The Economic Times",
              "The Hindu BusinessLine",
              "PR Newswire",
              "LTM",
              "ESSCA / Forvis Mazars",
              "World Bank",
              "The National",
              "Meta",
              "OpenAI Developers",
              "SoftwareReviews",
              "TCS",
              "HCLTech",
              "Mint",
              "Wharton Human-AI Research",
              "GBK Collective",
              "SAP Investor Relations",
              "The Motley Fool",
              "OpenAI",
              "Anthropic",
              "Amazon",
              "CNBC-TV18",
              "Fortune India",
              "Deloitte",
              "Africa Business Insight",
              "SAP India News Center",
              "Oracle",
              "BigDATAwire",
              "Moneycontrol",
              "Tech Mahindra",
              "European Commission",
              "Human Resources Online",
              "Enzi Prize",
              "Plaid",
              "Mistral",
              "SAP SEA",
              "OECD",
              "TI Inside",
              "Peepals",
              "AIM",
              "Genpact",
              "Ramp",
              "Where's the AI",
              "Deloitte Australia",
              "Google Africa",
              "ATP Tour",
              "Bank of America",
              "IEEE Spectrum",
              "MAS",
              "Microsoft",
              "Microsoft Tech Community",
              "Onmanorama",
              "Supply Chain Digital",
              "AWS",
              "Google DeepMind",
              "Wipro",
              "Infosys",
              "Larsen & Toubro",
              "Asianet Newsable (ANI)",
              "Walmart",
              "University of Cambridge",
              "Prime Minister of Australia",
              "TechBuild.Africa",
              "Salesforce",
              "AI Post India",
              "diginomica",
              "OpenEuroLLM",
              "ECLAC",
            ].map((pub) => (
              <span
                key={pub}
                className="font-body text-xs bg-accent/50 text-accent-foreground px-3 py-1.5 rounded-full"
              >
                {pub}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NewsAndViews;
