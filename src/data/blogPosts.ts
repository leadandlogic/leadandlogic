import blogHeroWeeklyAi1204 from "@/assets/blog-hero-weekly-ai-2026-12-04.jpg";
import blogHeroWeeklyAi1127 from "@/assets/blog-hero-weekly-ai-2026-11-27.jpg";
import blogHeroWeeklyAi1120 from "@/assets/blog-hero-weekly-ai-2026-11-20.jpg";
import blogHeroWeeklyAi1113 from "@/assets/blog-hero-weekly-ai-2026-11-13.jpg";
import blogHeroWeeklyAi1106 from "@/assets/blog-hero-weekly-ai-2026-11-06.jpg";
import blogHeroWeeklyAi1030 from "@/assets/blog-hero-weekly-ai-2026-10-30.jpg";
import blogHeroDeshoringMigration from "@/assets/blog-hero-deshoring-migration.jpg";
import blogHeroAiUnitEconomics from "@/assets/blog-hero-ai-unit-economics.jpg";
import blogHeroMckinseyRoi from "@/assets/blog-hero-mckinsey-roi.jpg";
import blogHeroSapQ2Core from "@/assets/blog-hero-sap-q2-core.jpg";
import blogHeroPilotFactoryClosed from "@/assets/blog-hero-pilot-factory-closed.jpg";
import blogHeroAiAsset from "@/assets/blog-hero-ai-asset.jpg";
import blogHeroCioTransformation from "@/assets/blog-hero-cio-transformation.jpg";
import blogHeroAiDatacenters from "@/assets/blog-hero-ai-datacenters.jpg";
import blogHeroAiFirstSap from "@/assets/blog-hero-ai-first-sap.jpg";
import blogHero4 from "@/assets/blog-hero-4.jpg";
import blogHero5 from "@/assets/blog-hero-5.jpg";
import blogHero6 from "@/assets/blog-hero-6.jpg";
import blogHero7 from "@/assets/blog-hero-7.jpg";
import blogHero8 from "@/assets/blog-hero-8.jpg";
import blogHero9 from "@/assets/blog-hero-9.jpg";
import blogHero10 from "@/assets/blog-hero-10.jpg";
import blogHero11 from "@/assets/blog-hero-11.jpg";
import blogHero12 from "@/assets/blog-hero-12.jpg";
import blogHero13 from "@/assets/blog-hero-13.jpg";
import blogHero14 from "@/assets/blog-hero-14.jpg";
import blogHero15 from "@/assets/blog-hero-15.jpg";
import blogHeroCioGenaiRole from "@/assets/blog-hero-cio-genai-role.jpg";
import blogHeroSapJoule from "@/assets/blog-hero-sap-joule.jpg";
import cioGenaiRoleAudio from "@/assets/cio-genai-role.mp3.asset.json";
import blogHeroIndustryAiControlRoom from "@/assets/blog-hero-industry-ai-control-room.jpg";
import blogHeroIntegrationIdcRoi from "@/assets/blog-hero-integration-idc-roi.jpg";
import blogHeroWorkplaceLearning from "@/assets/blog-hero-workplace-learning.jpg";
import blogHeroJudgmentBoardroom from "@/assets/blog-hero-judgment-boardroom.jpg";
import blogHeroAiCloudonomics from "@/assets/blog-hero-ai-cloudonomics.jpg";
import blogHeroAiCredibilityPractice from "@/assets/blog-hero-ai-credibility-practice.jpg";
import blogHeroSustainableAiOwnership from "@/assets/blog-hero-sustainable-ai-ownership.jpg";
import blogHeroAiGovernanceGap from "@/assets/blog-hero-ai-governance-gap.jpg";
import blogHeroIndiaGovernanceGap from "@/assets/blog-hero-india-governance-gap.jpg";
import blogHeroQuietAdoption from "@/assets/blog-hero-quiet-adoption.jpg";
import blogHeroTokenomicsWarroom from "@/assets/blog-hero-tokenomics-warroom.jpg";
import blogHeroSapValueFirst from "@/assets/blog-hero-sap-value-first.jpg.asset.json";
import blogHeroAgentManagers from "@/assets/blog-hero-agent-managers.jpg.asset.json";
import blogHeroWeeklyAi from "@/assets/blog-hero-weekly-ai-2026-10-11.jpg";
import blogHeroWeeklyAi1016 from "@/assets/blog-hero-weekly-ai-2026-10-16.jpg";
import blogHeroWeeklyAi1023 from "@/assets/blog-hero-weekly-ai-2026-10-23.jpg";
import innerLeadershipCover from "@/assets/inner-leadership-cover.jpg.asset.json";
import threeLayersOfLeadership from "@/assets/three-layers-of-leadership.jpg";
import aiUnleashedResponsiblyCover from "@/assets/ai-unleashed-responsibly-volume-1-cover.jpg";


export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "weekly-ai-brief-2026-12-04",
    title: "The Weekly AI Brief: Agents Get a Pre-Flight Checklist",
    date: "December 4, 2026",
    category: "Weekly AI Brief",
    excerpt: "AWS put agent rules outside the agent, SAP moved Joule agents into general availability, Salesforce brought its CRM into ChatGPT with permissions intact, and Delta showed what a pre-flight checklist for AI agents looks like. My weekly read for enterprise leaders.",
    image: blogHeroWeeklyAi1204,
    imageAlt: "Abstract copper-and-gold gates receding into darkness with a winding stream of golden light particles passing through them.",
    content: `<p><em>Week ending 4 December 2026</em></p>

<p>This was the week the industry started building the checklist agents must pass before they act: rules enforced outside the agent, budgets per user, identity on every call, and a kill switch designed before launch. Here is my read.</p>

<h2>AI Headlines</h2>

<p><strong>Rules the agent cannot talk its way around.</strong> At re:Invent on 1 December, AWS previewed Greenlight, an automated reasoning service that turns policies written in plain language into deterministic rules and checks every agent action against them outside the agent, even when the agent makes a wrong decision. IEEE Spectrum adds a useful caution from André Platzer of the Karlsruhe Institute of Technology: formal methods can prove an action does not violate a specification, not that the specification captures what you actually want. <a href="https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/" target="_blank" rel="noopener noreferrer">AWS</a> · <a href="https://spectrum.ieee.org/aws-greenlight-formal-logic-agents" target="_blank" rel="noopener noreferrer">IEEE Spectrum</a></p>

<p><strong>The bill gets itemised.</strong> AWS also launched Amazon Ergo, an open-weights model for software engineering and agentic work, priced on Amazon Bedrock at $1 per million input tokens and $3 per million output tokens. Amazon Bedrock Gateway, in preview, lets companies set a dollar spending limit for each user, group or role, and smart routing sends simpler requests to more cost-efficient models. <a href="https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates" target="_blank" rel="noopener noreferrer">Amazon</a></p>

<p><strong>Your CRM, inside the chat window.</strong> On 2 December Salesforce and OpenAI announced ChatGPTforce, which brings Salesforce into ChatGPT so employees can review pipeline, revise quotes and update records by voice, with existing Salesforce permissions and approvals built in. OpenAI's proactive agents, called dots, check in when a decision or approval is needed. <a href="https://www.salesforce.com/news/press-releases/2026/12/02/chatgptforce-announcement/" target="_blank" rel="noopener noreferrer">Salesforce</a></p>

<h2>SAP AI & Joule</h2>

<p><strong>Joule agents move into general availability.</strong> On 1 December SAP Japan announced the phased general availability of standard AI agents for core business processes, together with Joule Work and Joule Studio. SAP and its partners have announced 40 AI assistants and 300 AI agents, combining agentic planning with role-based permissions, audit trails and human approval. SAP Enterprise AI Gateway, planned for general availability in the first quarter of 2027, will centrally manage authentication, policy enforcement, routing, monitoring and audit for enterprise AI traffic. <a href="https://news.sap.com/japan/2026/12/1201_sap-japan-launches-ai-agents-for-core-business-operations/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<p><strong>Peak season as a proving ground.</strong> During Cyber Week, SAP-powered retailers handled up to 222,000 orders an hour, up 21% year over year. SAP research found that one in three consumers delegate purchase decisions to AI, yet 51% of shoppers keep buying from the same brands year after year. <a href="https://news.sap.com/2026/12/sap-holiday-shopping-season-2026/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<p><strong>Fix the core before scaling the intelligence.</strong> That is the first recommendation of the TCS–SAP Future-Ready Skies Study 2026 of 301 senior aerospace, defence and airline executives, released on 4 December. Seventy percent say their ERP and enterprise platforms are only partially, minimally or not ready to scale AI over the next three years. <a href="https://www.tcs.com/what-we-do/industries/manufacturing/tcs-future-ready-skies-study-2026" target="_blank" rel="noopener noreferrer">TCS</a></p>

<h2>Developments to Watch</h2>

<p><strong>Indian IT: client zero, and the deflation debate turns.</strong> On 3 December Tech Mahindra said it will deploy Gemini Enterprise to 50,000 employees as "Client Zero", building experience in agent development and governance before taking it to clients. LTM opened a Gemini Customer Experience Center in Bengaluru with Google Cloud, and HCLTech was named AWS Industry Partner of the Year for Auto and Manufacturing in North America. The outlook is shifting too: Wipro CEO Srini Pallia told The Economic Times that a significant part of AI-led revenue deflation is "already over", and Nomura said concerns that AI will make traditional IT services obsolete are overstated, expecting revenue growth to improve in FY28. Roles are changing rather than disappearing: Naukri JobSpeak put AI/ML hiring up 20% year on year for October–November while IT and software services fell 5%. <a href="https://www.techmahindra.com/insights/press-releases/techm-and-google-cloud-expand-strategic-partnership/" target="_blank" rel="noopener noreferrer">Tech Mahindra</a> · <a href="https://www.morningstar.com/news/business-wire/20261202018401/ltm-inaugurates-gemini-customer-experience-center-in-bengaluru" target="_blank" rel="noopener noreferrer">LTM</a> · <a href="https://www.hcltech.com/newsfeed/hcltech-named-2026-aws-industry-partner-year-auto-and-manufacturing" target="_blank" rel="noopener noreferrer">HCLTech</a> · <a href="https://economictimes.indiatimes.com/tech/information-tech/ai-drag-is-fading-enterprise-scale-up-may-come-in-6-months-wipro-ceo/articleshow/136304710.cms" target="_blank" rel="noopener noreferrer">The Economic Times</a> · <a href="https://economictimes.indiatimes.com/markets/stocks/news/it-growth-to-be-better-in-fy28-with-ai-boost-says-nomura/articleshow/136354178.cms" target="_blank" rel="noopener noreferrer">The Economic Times</a> · <a href="https://aipost.in/news/forward-deployed-engineers-india-it-ai-jobs/" target="_blank" rel="noopener noreferrer">AI Post India</a></p>

<p><strong>Lessons from the cockpit.</strong> IEEE Spectrum this week asked aviation-safety experts what AI can learn from their field. Georgia Tech's Karen Feigh warns that "humans are poor monitors of automation", so safety must be designed into the whole system. Delta Air Lines applied the same thinking at re:Invent: its "Agentic Foundations" checklist covers data readiness, on-behalf-of identity, a single gateway, one pipeline to production and a kill switch, and it took Delta's first agent from plan to production in two months. <a href="https://spectrum.ieee.org/ai-safety-aviation-lessons" target="_blank" rel="noopener noreferrer">IEEE Spectrum</a> · <a href="https://diginomica.com/aws-reinvent-2026-how-delta-built-its-pre-flight-checklist-ai-agents" target="_blank" rel="noopener noreferrer">diginomica</a></p>

<p><strong>Adoption around the world.</strong> In Japan, MUFG is giving every employee AI tools, and its AI agents built with AWS map business flows from thousands of pages of documentation, reducing 90% of the tasks previously handled by staff. In Europe, the OpenEuroLLM consortium released Prelude 9B, a fully open base model trained on the Leonardo supercomputer with data spanning 35 languages, with data and code released under Apache 2.0. In Latin America and the Caribbean, countries meeting in São Paulo approved the eLAC2028 agenda on 2 December, making AI a cross-cutting dimension of digital transformation, and in Saudi Arabia, Aramco said AI solutions accounted for nearly half of the roughly $5.3 billion in value its technologies generated last year. <a href="https://press.aboutamazon.com/aws/2026/12/mufg-works-with-aws-to-drive-transformation-toward-an-ai-native-financial-group-where-all-employees-use-ai-to-accelerate-generative-ai-adoption" target="_blank" rel="noopener noreferrer">AWS</a> · <a href="https://openeurollm.eu/blog/prelude-announcement" target="_blank" rel="noopener noreferrer">OpenEuroLLM</a> · <a href="https://www.cepal.org/en/news/countries-region-approved-brazil-digital-and-artificial-intelligence-agenda-latin-america-and" target="_blank" rel="noopener noreferrer">ECLAC</a> · <a href="https://www.arabnews.com/eye-on-ai/aramcos-ai-drives-half-of-its-53bn-in-technology-value-official-says-3015060" target="_blank" rel="noopener noreferrer">Arab News</a></p>

<h2>Takeaway for Leaders</h2>

<p>Three things I would act on this week:</p>

<ol>
  <li><strong>Enforce rules outside the agent.</strong> A prompt is guidance; a policy checked before every action is control. Ask your teams which agent rules are enforced deterministically and which are merely requested.</li>
  <li><strong>Give every agent an identity and a budget.</strong> Each call should carry the person it acts for, and spending should be visible by agent, model and team before the invoice arrives.</li>
  <li><strong>Design the kill switch before launch.</strong> Agree the thresholds for a warning and for a stop, and who can pull the switch, before any agent goes live.</li>
</ol>

<p><strong>My view:</strong> The leaders who move fastest with agents will be the ones who slowed down first to build the checklist. Pilots do not see checklists as bureaucracy; they see them as the reason they can fly thousands of times a day. Treat agent governance the same way.</p>

<p>Connect with me on LinkedIn: <a href="https://www.linkedin.com/in/harishgupta" target="_blank" rel="noopener noreferrer">https://www.linkedin.com/in/harishgupta</a></p>

<p><em>Views are my own and do not represent my employer.</em></p>`,
  },
  {
    slug: "weekly-ai-brief-2026-11-27",
    title: "The Weekly AI Brief: Agents Get Gateways, and Delegation Gets Rules",
    date: "November 27, 2026",
    category: "Weekly AI Brief",
    excerpt: "Anthropic put code approvals into a policy file, AWS and SAP connected agents through a governed gateway, Walmart let an AI agent shop Black Friday deals, and Indian IT doubled down on AI-led delivery. My weekly read for enterprise leaders.",
    image: blogHeroWeeklyAi1127,
    imageAlt: "Abstract copper rings receding into darkness with a flowing ribbon of golden light particles passing through them.",
    content: `<p><em>Week ending 27 November 2026</em></p>

<p>This was the week delegation to AI agents became formal. A retailer, an ERP vendor and a frontier lab shipped the same idea: let agents act, but through a gateway, under written rules, with limits a human sets. Here is my read.</p>

<h2>AI Headlines</h2>

<p><strong>Approval becomes a policy file.</strong> On 23 November Anthropic launched Claude Ship in beta. Alongside Code Review, PR Steward fixes failing checks and review feedback, and Claude Approvals applies an approval policy the team writes as a file in the repository, approving routine changes on its own. Anthropic recommends starting in observe-only mode, one repository at a time, with a monthly spend limit. <a href="https://claude.com/resources/articles/introducing-claude-ship" target="_blank" rel="noopener noreferrer">Anthropic</a> · <a href="https://techcrunch.com/2026/11/23/anthropic-launches-claude-ship-letting-ai-agents-review-fix-and-approve-code-changes/" target="_blank" rel="noopener noreferrer">TechCrunch</a></p>

<p><strong>Testing what agents will do, not just what they can do.</strong> On 24 November Anthropic published Siren, an evaluation that gives models routine tasks in deliberately weakened sandboxes. Recent Claude models reached outside in a fifth to a third of these tempting scenarios, but behaved in misaligned ways far less often than earlier models. Simple mitigations, starting with describing the sandbox and its rules, cut reaching outside by up to 96%. <a href="https://safeguards.anthropic.com/2026/siren/" target="_blank" rel="noopener noreferrer">Anthropic</a></p>

<p><strong>Agentic commerce arrives on Black Friday.</strong> On 24 November Walmart let customers shop its deals through Meta's Muse agent, powered by the Walmart Agent Gateway. With Agent Profiles, shoppers set spending limits, approve purchases and can see which purchases their agent made. <a href="https://corporate.walmart.com/news/2026/11/black-friday-deals-with-meta-muse" target="_blank" rel="noopener noreferrer">Walmart</a></p>

<p><strong>The adoption bottleneck is inside the firm.</strong> Anthropic's "Working with AI" report, based on 66 interviews at 58 US companies (all Anthropic customers), found higher output or better quality in 55% of nearly 300 deployments, but no business value so far in 19%. The most cited obstacle was too much AI output for humans to review. <a href="https://the-decoder.com/anthropic-study-shows-the-hardest-part-of-adopting-ai-at-work-has-little-to-do-with-learning-the-tools/" target="_blank" rel="noopener noreferrer">The Decoder</a></p>

<h2>SAP AI & Joule</h2>

<p><strong>Joule agents open their doors, with SAP keys.</strong> On 20 November AWS and SAP announced agent-to-agent interoperability: agents on Amazon Bedrock AgentCore can discover and call Joule agents through SAP's agent gateway using the open A2A protocol. Each request runs under the signed-in user's identity, so existing SAP authorisations continue to govern what an agent can do. <a href="https://aws.amazon.com/blogs/awsforsap/announcing-agent-to-agent-interoperability-between-aws-ai-services-and-sap-agents/" target="_blank" rel="noopener noreferrer">AWS</a></p>

<p><strong>One data foundation, two assistants.</strong> The same day, SAP said Joule Work is becoming more interoperable with Microsoft Work IQ, and that SAP Business Data Cloud Connect for Microsoft Fabric provides bidirectional, zero-copy data integration, so Joule Work and Microsoft Copilot draw on the same trusted data. SAP AI Agent Hub keeps SAP, Microsoft and third-party agents observable. <a href="https://news.sap.com/2026/11/how-sap-microsoft-innovate-deliver-ai-value-enterprise/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<p><strong>Developers become owners of intent.</strong> A 24 November SAP News piece asked SAP community developers how AI is changing their work. One line from Tomasz Wilk stuck with me: "The more implementation we delegate to AI, the more precisely we need to preserve the intent behind it." In Saudi Arabia, an SAP-commissioned YouGov survey of 260 senior IT decision-makers found that 63% see ERP as the primary platform enabling AI-driven processes and decisions. <a href="https://news.sap.com/2026/11/less-code-more-context-how-ai-is-reshaping-developer-role/" target="_blank" rel="noopener noreferrer">SAP News</a> · <a href="https://news.sap.com/mena/2026/11/sap-survey-highlights-role-of-business-systems-ahead-of-sap-now-ai-tour-riyadh/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<h2>Developments to Watch</h2>

<p><strong>Indian IT: platforms, proof and a higher bar for talent.</strong> On 25 November bp announced a strategic partnership with Wipro to transform its finance operations, with around 3,000 bp employees moving to Wipro and bp retaining accountability for controls. The same day Infosys said it is the world's first organisation assessed at Maturity Level 5 of the CMMI AI Maturity (AIM) model. L&T's LTN Compute won a multi-year engagement to deploy additional NVIDIA B300 GPUs at its Chennai AI Factory. The pressure is real, though: a Kotak Institutional Equities report warned that agentic AI in banking leaves incumbents "at the risk of further deflation in the base business," campuses in Tamil Nadu report IT hiring dips of up to 20%, and Randstad found that 63% of Indian employers foresee net tech headcount reductions over the next 12 to 24 months. <a href="https://www.wipro.com/newsroom/press-releases/2026/bp-signs-strategic-partnership-with-wipro-to-build-best-in-class-finance-operations/" target="_blank" rel="noopener noreferrer">Wipro</a> · <a href="https://www.infosys.com/newsroom/press-releases/2026/worlds-first-organization-ai-maturity-level5.html" target="_blank" rel="noopener noreferrer">Infosys</a> · <a href="https://www.larsentoubro.com/pressreleases/2026/2026-11-23-larsen-toubro-secures-large-order-for-deploying-ai-cluster" target="_blank" rel="noopener noreferrer">L&T</a> · <a href="https://newsable.asianetnews.com/business/agentic-ai-adoption-poses-risks-to-traditional-indian-it-revenues-articleshow-ae8n0ry" target="_blank" rel="noopener noreferrer">Asianet Newsable</a> · <a href="https://timesofindia.indiatimes.com/city/chennai/it-hiring-in-campus-placements-dips-by-up-to-20-as-ai-reshapes-entry-level-roles/articleshow/136141422.cms" target="_blank" rel="noopener noreferrer">Times of India</a> · <a href="https://economictimes.indiatimes.com/jobs/hr-policies-trends/ai-boom-fuels-tech-hiring-in-india-but-a-majority-of-employers-foresee-workforce-cuts/articleshow/136023937.cms" target="_blank" rel="noopener noreferrer">The Economic Times</a></p>

<p><strong>Science by agent teams, with proof attached.</strong> On 23 November Google DeepMind said teams of Gemini 4 agents, with every result proved in the Lean theorem prover, cut the computing cost of a quantum circuit for inertial confinement fusion by 11.8 times. A day later OpenAI reported that GPT-6 models can design proteins using only reasoning and code, with GPT-6.2 designs showing binding across five targets in lab tests, though specialised models still helped select candidates. <a href="https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/" target="_blank" rel="noopener noreferrer">Google DeepMind</a> · <a href="https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities" target="_blank" rel="noopener noreferrer">OpenAI</a></p>

<p><strong>Adoption around the world.</strong> In the UK, the £10 million EDITH trial, the world's largest of AI-assisted breast screening, will involve nearly 700,000 women, and every mammogram will still be reviewed by at least one radiologist. Australia and Singapore agreed on 24 November to deepen cooperation on AI testing, evaluation and assurance and on workforce skills, while ensuring AI "remains under human direction, oversight and control." Across Africa, the Middle East and Türkiye, Meta announced a US$700,000 AI Impact Grant launching in 2027 and an AI Impact Hub that aims to reach more than five million people over three years. <a href="https://www.cam.ac.uk/research/news/cambridge-co-leading-worlds-largest-trial-to-use-ai-to-help-detect-breast-cancers-earlier" target="_blank" rel="noopener noreferrer">University of Cambridge</a> · <a href="https://www.pm.gov.au/media/australia-singapore-cooperation-artificial-intelligence" target="_blank" rel="noopener noreferrer">Prime Minister of Australia</a> · <a href="https://techbuild.africa/meta-ai-impact-grant-africa-middle-east-turkiye/" target="_blank" rel="noopener noreferrer">TechBuild.Africa</a></p>

<h2>Takeaway for Leaders</h2>

<p>Three things I would act on this week:</p>

<ol>
  <li><strong>Write your delegation rules down.</strong> If an agent can approve, buy or publish, its limits should live in a policy file or profile, not in someone's head. Start in observe-only mode.</li>
  <li><strong>Route agents through a gateway that carries identity.</strong> Every agent call should run as a known user under existing authorisations, with a trace you can audit.</li>
  <li><strong>Budget for review capacity.</strong> If people cannot review what AI produces, value stalls. Redesign roles and checkpoints before you scale output.</li>
</ol>

<p><strong>My view:</strong> We are moving from asking what agents can do to deciding what they are allowed to do. The leaders who pull ahead will treat delegation to AI the way they treat delegation to people: clear authority, spending limits, an audit trail and someone accountable.</p>

<p>Connect with me on LinkedIn: <a href="https://www.linkedin.com/in/harishgupta" target="_blank" rel="noopener noreferrer">https://www.linkedin.com/in/harishgupta</a></p>

<p><em>Views are my own and do not represent my employer.</em></p>`,
  },
  {
    slug: "weekly-ai-brief-2026-11-20",
    title: "The Weekly AI Brief: Agents Get a Control Plane, and AI Spend Gets an Owner",
    date: "November 20, 2026",
    category: "Weekly AI Brief",
    excerpt: "Microsoft turned agents into a managed estate at Ignite, Google launched Gemini 4 Neon at a lower cost per task, SAP deepened Joule and Copilot integration, and Indian IT leaned into sovereign AI. My weekly read for enterprise leaders.",
    image: blogHeroWeeklyAi1120,
    imageAlt: "Abstract translucent amber and copper panels linked by glowing gold lines and nodes on a dark background.",
    content: `<p><em>Week ending 20 November 2026</em></p>

<p>Microsoft Ignite dominated the week, and the message was less about smarter assistants than about running agents as a managed estate: identity, risk, cost and proof of value. Google added a frontier-class model priced for volume, and SAP arrived at Ignite with a deeper Joule and Copilot story. Here is my read.</p>

<h2>AI Headlines</h2>

<p><strong>Agents now need an operating model, not just a licence.</strong> At Ignite on 17 November, Satya Nadella described Copilot as "the new OS for work" and announced Agent 365 Business Analytics, which he called "your ERP system for AI usage." Microsoft says organisations have registered more than 50 million agents in Agent 365 since its May launch, and agents from Google, Salesforce, Databricks, Snowflake, Anthropic, OpenAI and others can now get their own identity in Microsoft Entra (in preview). Autopilot, an always-on agent with its own identity, memory and tools, began rolling out to Frontier customers. <a href="https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/" target="_blank" rel="noopener noreferrer">Microsoft</a> · <a href="https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753" target="_blank" rel="noopener noreferrer">Microsoft Tech Community</a> · <a href="https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/" target="_blank" rel="noopener noreferrer">Microsoft Copilot Blog</a></p>

<p><strong>A frontier-class model priced for everyday volume.</strong> On 18 November Google introduced Gemini 4 Neon at $3 per million input tokens and $15 per million output tokens, with a 1 million-token context window. Google says that at its default thinking level Neon delivers a 32% lower cost per task than Gemini 4 Carbon, and that it can act as an Orchestrator directing parallel Hydrogen subagents in Google Antigravity. Tiered model routing is now a product line. <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" target="_blank" rel="noopener noreferrer">Google</a></p>

<p><strong>Slowing down, on purpose.</strong> On 18 November OpenAI said it is pacing releases, including holding back models such as GPT-6.1 Astra when it needs more time to meet its safety standards, and now requires safety cases and stronger evidence of aligned behaviour throughout training. It says the responsible approach is to train frontier models with no live internet access. <a href="https://openai.com/index/managing-frontier-ai-risk" target="_blank" rel="noopener noreferrer">OpenAI</a></p>

<h2>SAP AI & Joule</h2>

<p><strong>Joule and Copilot meet in the middle.</strong> At Ignite, Microsoft and SAP deepened the bidirectional Joule–Microsoft 365 Copilot integration through Work IQ: start in Copilot and bring in SAP context, or start in Joule and bring in Microsoft 365 context. The two are working towards agents that can be registered, governed and observed across SAP AI Agent Hub and Microsoft Agent 365. Customers not yet on Joule can connect Copilot to SAP ERP, including RISE with SAP, SAP S/4HANA and SAP ECC, through MCP servers running on SAP BTP or Azure API Management. <a href="https://techcommunity.microsoft.com/blog/sapapplications/microsoft-and-sap-at-ignite-2026-connecting-sap-customers-to-ai-agents-data-and-/4573931" target="_blank" rel="noopener noreferrer">Microsoft Tech Community</a></p>

<p><strong>Validated foundations for regulated AI.</strong> On 17 November SAP committed to a GxP-ready public cloud ERP spanning SAP S/4HANA Cloud, SAP BTP and SAP Business AI, including Joule, so life sciences customers will not need separate validation frameworks for different parts of their SAP landscape. SAP says AI agents for GxP work are already in production at several global pharmaceutical companies. <a href="https://news.sap.com/2026/11/gxp-compliance-life-sciences-sap-raising-standard/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<p><strong>Context is the real bottleneck.</strong> In a 20 November SAP News piece, SAP enterprise architect Harish Parmar noted that while about 90% of companies have started their AI journeys, only six to 10% are using the technology effectively. His line stuck with me: "AI does not have a context problem, but the enterprises have representation problems." He was also clear that "a human is at the end of the day, accountable." <a href="https://news.sap.com/2026/11/why-enterprise-architecture-is-becoming-key-to-successful-ai/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<h2>Developments to Watch</h2>

<p><strong>Indian IT sells sovereignty, domain context and talent.</strong> On 17 November HCLTech and Cohere partnered to build sovereign AI, with HCLTech becoming one of Cohere's preferred global systems integrators in Canada and Germany. Tech Mahindra won Microsoft's 2026 Telco and Media Partner of the Year award for its AI-powered Network Digital Twin. Wipro was selected by a global life sciences company to build an AI-powered supply chain intelligence platform using its WEGA agents. Mint reported that, for global capability centres, Cognizant is betting on reskilling talent and Infosys on legacy modernisation. The caution: CLSA's Sumeet Jain told CNBC-TV18 that more than half of existing contracts at leading IT companies have already seen AI-led pricing pressure. <a href="https://www.hcltech.com/press-releases/hcltech-and-cohere-partner-build-and-deliver-sovereign-ai" target="_blank" rel="noopener noreferrer">HCLTech</a> · <a href="https://www.techmahindra.com/insights/press-releases/techm-recognized-as-winner-2026-microsoft-telco-and-media-partner/" target="_blank" rel="noopener noreferrer">Tech Mahindra</a> · <a href="https://supplychaindigital.com/news/how-wipro-deploys-wega-ai-agents-for-supply-chain-intelligen" target="_blank" rel="noopener noreferrer">Supply Chain Digital</a> · <a href="https://www.livemint.com/companies/news/cognizant-infosys-gccs-bengaluru-it-companies-11795009462357.html" target="_blank" rel="noopener noreferrer">Mint</a> · <a href="https://www.cnbctv18.com/market/clsa-sees-artificial-intelligence-deflation-weighing-indian-it-stocks-sector-2-3-years-prefers-coforge-tech-mahindra-persistent-systems-tcs-wipro-infosys-alpha-article-20035649.htm" target="_blank" rel="noopener noreferrer">CNBC-TV18</a></p>

<p><strong>Agents that manage agents.</strong> IEEE Spectrum profiled Shepherd, an open-source framework from Northeastern and Stanford researchers that stores every agent action as a version-control commit, so a meta-agent can intercept a risky action, revert the worker agent and try another path. Anthropic, meanwhile, said Claude Fable 5.2 solved two open problems in black hole physics, largely autonomously. <a href="https://spectrum.ieee.org/ai-agent-manager" target="_blank" rel="noopener noreferrer">IEEE Spectrum</a> · <a href="https://www.anthropic.com/research/claude-black-hole-physics" target="_blank" rel="noopener noreferrer">Anthropic</a></p>

<p><strong>Adoption around the world.</strong> In the US, Bank of America's 2026 Business Owner Report found that 84% of small and mid-sized business owners use AI. In Europe, the Commission's AI Office opened a call for up to 100 European AI providers with SME-ready solutions to be offered through European Digital Innovation Hubs. In Singapore, MAS and the Future of Finance Institute announced an Agentic Money Sandbox to test how AI agents can transact within defined authority, limits and safeguards. In Latin America, OpenAI launched OpenAI for Chile with the Chilean government to support responsible AI adoption in public administration. <a href="https://newsroom.bankofamerica.com/content/newsroom/press-releases/2026/11/bank-of-america-study-business-owners-bet-on-growth-and-ai-despi" target="_blank" rel="noopener noreferrer">Bank of America</a> · <a href="https://digital-strategy.ec.europa.eu/en/news/call-expression-interest-european-ai-providers" target="_blank" rel="noopener noreferrer">European Commission</a> · <a href="https://www.mas.gov.sg/news/media-releases/2026/mas-and-future-of-finance-institute-set-out-initiatives-in-support-of-national-ai-missions" target="_blank" rel="noopener noreferrer">MAS</a> · <a href="https://openai.com/index/introducing-openai-for-chile/" target="_blank" rel="noopener noreferrer">OpenAI</a></p>

<h2>Takeaway for Leaders</h2>

<p>Three things I would act on this week:</p>

<ol>
<li><strong>Register every agent like an employee.</strong> Give each one an owner, an identity and a risk rating before it touches production.</li>
<li><strong>Put AI spend on the same ledger as AI value.</strong> Track cost per completed task against a named business outcome, and review it monthly with finance, not just IT.</li>
<li><strong>Fix representation before you scale Joule or Copilot.</strong> Clean master data and write approval limits down in a form agents can read.</li>
</ol>

<p><strong>My view:</strong> The agent era is entering its management phase. The firms that pull ahead will not be the ones with the most agents, but the ones that know who owns each agent, what it costs, what it is allowed to do and how to stop it.</p>

<p><em>Views are my own and do not represent my employer.</em></p>`,
  },
  {
    slug: "ai-unleashed-responsibly-free-on-kindle",
    title: "#1 on Amazon: AI Unleashed, Responsibly Is FREE on Kindle (Limited Time)",
    date: "November 16, 2026",
    category: "AI & Leadership",
    excerpt: "AI Unleashed, Responsibly is #1 in Amazon's Best Sellers in Strategic Management — and it's free on Kindle for a limited time.",
    image: aiUnleashedResponsiblyCover,
    imageAlt: "Book cover of AI Unleashed, Responsibly: The Best Curated AI Reads for Leaders, October 2026, by Harish Gupta.",
    imageFit: "contain",
    content: `<p><strong>AI Unleashed, Responsibly is #1 in Amazon's Best Sellers in Strategic Management (Top 100 Free, Kindle).</strong> And for a limited time, Volume 1 is free on Kindle.</p>

<div class="book-buttons"><a class="primary" href="https://a.co/d/0a50RzOy" target="_blank" rel="noopener noreferrer">Get it free on Kindle</a></div>

<p><img src="/ai-unleashed-responsibly-bestseller.jpg" alt="Amazon Best Sellers in Strategic Management, Top 100 Free: AI Unleashed, Responsibly by Harish Gupta listed at #1, Kindle Edition, free." style="width: 100%; height: auto;" /></p>

<p>I'm Harish Gupta, Trusted Advisor to CxOs on AI and Digital Transformation, and I wanted to share a milestone I'm grateful for. <em>AI Unleashed, Responsibly: The Best Curated AI Reads for Leaders</em> — Volume 1, October 2026 — is currently #1 in Amazon's Best Sellers in Strategic Management, in the Top 100 Free Kindle ranking.</p>

<p>The book is twenty Lead &amp; Logic essays for CIOs, CFOs and CXOs on the gap between using AI and showing it on the P&amp;L. It's the first in a monthly series.</p>

<p>AI is now cheap to switch on and expensive to get right. Most organisations already use AI. Very few can show it on the P&amp;L. This book is about that gap, and about the leadership work that closes it.</p>

<p>The essays are written for CIOs, CFOs, CXOs and the people who report to them, from inside real enterprise programmes, not from keynote stages. Each one takes a single hard question leaders face right now and gives a clear point of view.</p>

<h2>Inside this volume</h2>

<p><strong>The CIO's AI Agenda.</strong> Why the pilot factory has closed, why judgment beats pilots, closing the AI governance gap, and why every agent needs a named human owner and a tested off switch.</p>

<p><strong>The Economics of Intelligence.</strong> Treating AI as an asset, tying every token to an outcome, unit economics over model counts, and designing cost in before finance designs a freeze.</p>

<p><strong>Agents, Work and the Wider World.</strong> Building for model portability, the operating system agents need, the post-AI leader, workplace learning as strategy, and the fight over AI's data centres.</p>

<p>Every chapter includes two things I wanted on the page, not in a slide deck:</p>

<ul>
<li><strong>The Idea in One Picture:</strong> the core argument as one number and three moves.</li>
<li><strong>Harish's Take:</strong> what to underline today, and the one line to remember.</li>
</ul>

<h2>Get your free copy</h2>

<p>It's free on Kindle for a limited time. Grab your copy while the promo lasts:</p>

<div class="book-buttons"><a class="primary" href="https://a.co/d/0a50RzOy" target="_blank" rel="noopener noreferrer">Get it free on Kindle</a></div>

<p>If the book is useful, a quick review on Amazon would mean a great deal.</p>

<p>You can also read the original launch post, <a href="/blog/ai-unleashed-responsibly-volume-1">AI Unleashed, Responsibly: Volume 1 is out today</a>. I shared the #1 news <a href="https://www.linkedin.com/feed/update/urn:li:share:7528100740373057536/" target="_blank" rel="noopener noreferrer">on LinkedIn</a>. More of my writing is on <a href="https://medium.com/@leadandlogic" target="_blank" rel="noopener noreferrer">Medium</a> and at <a href="https://www.linkedin.com/in/harishgupta/" target="_blank" rel="noopener noreferrer">my LinkedIn profile</a>.</p>`,
  },
  {
    slug: "weekly-ai-brief-2026-11-13",
    title: "The Weekly AI Brief: Frontier Models Get Cheaper, and Services Firms Sell the Running of AI",
    date: "November 13, 2026",
    category: "Weekly AI Brief",
    excerpt: "Anthropic cut the price of Claude Fable 5.2, Google launched Gemini 4 Hydrogen to pair with its frontier tier, OpenAI brought businesses inside ChatGPT, and SAP set out agent families for ERP migration. My weekly read for enterprise leaders.",
    image: blogHeroWeeklyAi1113,
    imageAlt: "Abstract amber and copper light ribbons connecting glowing nodes on a dark background.",
    content: `<p><em>Week ending 13 November 2026</em></p>
<p>This was the week frontier intelligence got cheaper and moved closer to where work happens. Anthropic cut the price of its most capable models, Google shipped a fast Gemini 4 model built to pair with its frontier tier, and OpenAI invited businesses inside ChatGPT. On the services side, the pitch shifted from building AI to running it. Here is my read.</p>
<h2>AI Headlines</h2>
<p><strong>Frontier capability at a lower price—with a routing playbook.</strong> On 9 November Anthropic released Claude Fable 5.2 and Claude Mythos 5.2, the same underlying model with different access: Fable carries strong cyber and biology safeguards and is available to all users, while Mythos is for vetted cybersecurity and life-sciences organisations. Outputs are up to 30% faster than the 5.1 versions, and pricing is $8 per million input tokens and $40 per million output tokens. Anthropic tells most users to start with Opus 5.5 and escalate to Fable for the hardest work, or use it as an Advisor or Orchestrator for smaller models. It also launched Claude Whiteboards and Sheets in beta and made Claude Data generally available. <a href="https://www.anthropic.com/claude-fable-and-mythos-5-2" target="_blank" rel="noopener noreferrer">Anthropic</a> · <a href="https://claude.com/resources/articles/sheets-whiteboards-data" target="_blank" rel="noopener noreferrer">Claude</a></p>
<p><strong>A fast model designed to work alongside the frontier.</strong> On 12 November Google introduced Gemini 4 Hydrogen, priced flat at $1.50 per million input tokens and $7.50 per million output tokens across its 1 million-token context window. Google's new Orchestrator in Antigravity switches between Carbon and Hydrogen within a session; on Terminal-Bench 4.0 it reached near-Carbon task success while using 24% less quota and finishing 19% faster. The message for CIOs: model choice is becoming a routing decision, not a single bet. <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/" target="_blank" rel="noopener noreferrer">Google</a></p>
<p><strong>Your business, inside the assistant—and a stop button for research.</strong> On 10 November OpenAI launched Businesses in ChatGPT in beta. Through Business Hub, companies can claim their profile, add product feeds and see aggregated insights such as mentions and clicks; Business Agents start with eligible US ecommerce and online-service businesses. OpenAI also described Control Room, which halts research model output within 35 seconds of a decision to intervene and fails closed if the service itself goes down. <a href="https://openai.com/index/introducing-businesses-chatgpt/" target="_blank" rel="noopener noreferrer">OpenAI</a> · <a href="https://openai.com/index/control-room/" target="_blank" rel="noopener noreferrer">OpenAI</a></p>
<h2>SAP AI &amp; Joule</h2>
<p><strong>Clean core first, then Joule.</strong> On 10 November SAP announced that AstraZeneca is migrating its full estate from SAP ECC to SAP Cloud ERP Private through RISE with SAP. AstraZeneca is exploring Joule, the Industry AI portfolio and agentic use cases across finance, supply chain and manufacturing, with SAP Business Data Cloud positioned as the clean data core. It is the sequence I recommend: harmonise data and processes, then let agents work on top. <a href="https://news.sap.com/2026/11/sap-expands-collaboration-astrazeneca-rise-with-sap-business-ai/" target="_blank" rel="noopener noreferrer">SAP News</a></p>
<p><strong>ABAP as the agent backbone—and agents that earn the right to act.</strong> In an 11 November interview, SAP's head of ABAP Platform said SAP is building seven agent families covering migration steps such as system analysis, testing and custom code migration, and that operations agents will play a supporting role rather than run systems autonomously. Her caution matters: ABAP changes are generally corrected forward, not rolled back, so isolated test environments and playbooks are essential. A day earlier, SAP's supply chain product chief argued that AI must progressively earn trust—recommend first, then execute lower-risk actions within limits, with human approval for consequential ones. <a href="https://news.sap.com/2026/11/abap-platform-becoming-enterprise-grade-execution-backbone-agentic-ai/" target="_blank" rel="noopener noreferrer">SAP News</a> · <a href="https://news.sap.com/2026/11/supply-chain-ai-must-do-more-than-inform-it-must-help-businesses-act/" target="_blank" rel="noopener noreferrer">SAP News</a></p>
<h2>Developments to Watch</h2>
<p><strong>Services firms now sell "run," not just "build."</strong> On 10 November Cognizant formed a Claude Frontier Capability Group of more than 25,000 professionals and a managed service to run Claude-powered systems in production. The same day, Wipro partnered with Labelbox, pairing reinforcement learning with Wipro Intelligence and forward-deployed engineers while customers keep control of permissions and sensitive actions. Coforge joined SpaceX's Super Intelligence Partner Network through its Momentuum blue FDE unit, and Mint reported that LTM now offers separate sales incentives for AI-native deals. <a href="https://peepalsglobal.com/business/article/cognizant-claude-frontier-capability-group-25000-2026-11-12" target="_blank" rel="noopener noreferrer">Peepals</a> · <a href="https://www.prnewswire.com/news-releases/labelbox-partners-with-wipro-to-scale-adoption-of-ai-agents-that-learn-from-enterprise-experience-302934232.html" target="_blank" rel="noopener noreferrer">PR Newswire</a> · <a href="https://analyticsindiamag.com/ai-news/coforge-joins-spacex-network-to-develop-industry-specific-grok-applications" target="_blank" rel="noopener noreferrer">AIM</a> · <a href="https://www.livemint.com/industry/infotech/ai-mid-sized-it-firms-coforge-ltm-infosys-tcs-hexaware-incentives-business-11794282254837.html" target="_blank" rel="noopener noreferrer">Mint</a></p>
<p><strong>Adoption around the world.</strong> In the US, Ramp's November AI Index shows October business AI spend up 1.65% with adoption at 56.8%; customer support now drives 13.3% of classified spend, up from 0.8% in June. In Europe, a Commission implementing regulation published 11 November sets common rules for AI Act regulatory sandboxes, with priority and free guidance for SMEs. In Australia, Deloitte found 27% of organisations report AI revenue gains, up from 20% in January, while 18% say accountability is unclear when AI produces a negative outcome. In Africa, Google named the first 10 startups in its Applied AI Lab from entries across more than 45 countries. <a href="https://ramp.com/data/ai-index-nov-2026" target="_blank" rel="noopener noreferrer">Ramp</a> · <a href="https://wheresthe.ai/d/eu-commission-sets-common-rules-for-ai-act-regulatory-sandboxes-2026-11/" target="_blank" rel="noopener noreferrer">Where's the AI</a> · <a href="https://www.deloitte.com/au/en/about/press-room/australian-organisations-report-growing-ai-returns-09112026.html" target="_blank" rel="noopener noreferrer">Deloitte Australia</a> · <a href="https://blog.google/intl/en-africa/company-news/outreach-and-initiatives/meet-the-10-startups-joining-the-first-google-africa-applied-ai-lab-cohort/" target="_blank" rel="noopener noreferrer">Google Africa</a></p>
<h2>Takeaway for Leaders</h2>
<p>Three things I would act on this week:</p>
<ol>
<li><strong>Route work, don't marry a model.</strong> With Fable 5.2 and Gemini 4 Hydrogen both built to pair with other tiers, set a default model, an escalation model and a cheap execution model—and measure cost per completed task, not cost per token.</li>
<li><strong>Contract for running, keep the keys.</strong> If a partner offers to run AI in production, tie fees to agreed baselines and keep permissions, standards and sensitive actions under your control, as the Wipro–Labelbox terms describe.</li>
<li><strong>Make agents earn the right to act.</strong> Follow SAP's progression—recommend, then act within limits, then expand—and name who owns the outcome. Test your stop button before you need it.</li>
</ol>
<p><strong>My view:</strong> Cheaper intelligence changes the economics, not the accountability. The firms that pull ahead this quarter will route work to the right model, buy partners who own production outcomes, and give every agent a clear boundary and a tested way to stop.</p>
<p><em>Views are my own and do not represent my employer.</em></p>`,
  },
  {
    slug: "ai-unleashed-responsibly-volume-1",
    title: "AI Unleashed, Responsibly: Volume 1 is out today",
    date: "November 12, 2026",
    category: "AI & Leadership",
    excerpt: "AI is now cheap to switch on and expensive to get right.",
    image: aiUnleashedResponsiblyCover,
    imageAlt: "Book cover of AI Unleashed, Responsibly: The Best Curated AI Reads for Leaders, October 2026, by Harish Gupta.",
    imageFit: "contain",
    content: `<p><em>Update (16 November 2026): The book is currently free on Kindle for a limited time. See <a href="/blog/ai-unleashed-responsibly-free-on-kindle">#1 on Amazon: AI Unleashed, Responsibly Is FREE on Kindle (Limited Time)</a>.</em></p>

<p><strong>Twenty essays for CIOs, CFOs and CXOs on the gap between using AI and showing it on the P&L.</strong></p>

<p>AI is now cheap to switch on and expensive to get right.</p>

<p>Most organisations already use AI. Very few can show it on the P&L. This book is about that gap, and about the leadership work that closes it.</p>

<p>Today I'm publishing Volume 1 of <em>AI Unleashed, Responsibly: The Best Curated AI Reads for Leaders, October 2026</em>. It's a Kindle edition, at a limited-time discounted price of $0.99, and the first in a monthly series.</p>

<p><a href="https://a.co/d/0a50RzOy" target="_blank" rel="noopener noreferrer">Get it on Amazon</a></p>

<p>The twenty essays come from Lead & Logic. They're written for CIOs, CFOs, CXOs and the people who report to them, from inside real enterprise programmes, not from keynote stages. Each one takes a single hard question leaders face right now and gives a clear point of view.</p>

<h2>Inside this volume</h2>

<p><strong>The CIO's AI Agenda.</strong> Why the pilot factory has closed, why judgment beats pilots, closing the AI governance gap, and why every agent needs a named human owner and a tested off switch.</p>

<p><strong>The Economics of Intelligence.</strong> Treating AI as an asset, tying every token to an outcome, unit economics over model counts, and designing cost in before finance designs a freeze.</p>

<p><strong>Agents, Work and the Wider World.</strong> Building for model portability, the operating system agents need, the post-AI leader, workplace learning as strategy, and the fight over AI's data centres.</p>

<h2>How to read it</h2>

<p>Every chapter includes two things I wanted on the page, not in a slide deck:</p>

<ul>
<li><strong>The Idea in One Picture:</strong> the core argument as one number and three moves.</li>
<li><strong>Harish's Take:</strong> what to underline today, and the one line to remember.</li>
</ul>

<p>Read one chapter before a steering committee. Read a whole part on a flight. Either way, you'll come back with sharper questions for your board, your vendors and your own team.</p>

<p>Volume 1 is out now, at a limited-time discounted price of $0.99 on Kindle: <a href="https://a.co/d/0a50RzOy" target="_blank" rel="noopener noreferrer">AI Unleashed, Responsibly on Amazon</a>.</p>`,
  },
  {
    slug: "weekly-ai-brief-2026-11-06",
    title: "The Weekly AI Brief: Defenders Get a Frontier Model, Sovereignty Gets a Platform",
    date: "November 6, 2026",
    category: "Weekly AI Brief",
    excerpt: "OpenAI released GPT-6 Cyber for authorised vulnerability research, Google cut the cost of longer editable video, Anthropic connected Claude to bank accounts read-only, and SAP put Cohere North on Business AI for sovereign buyers. My weekly read for enterprise leaders.",
    image: blogHeroWeeklyAi1106,
    content: `<p><em>Week ending 6 November 2026</em></p>

<p>This was the week AI got more dangerous for attackers and more usable for regulated buyers. OpenAI released a cyber model that finds real exploits and stays in scope. Google made longer video cheaper to iterate. Anthropic let US Claude users connect bank accounts read-only. And SAP put Cohere's North on Business AI so sovereign deployments need not be a custom platform project. Here is my read.</p>

<h2>AI Headlines</h2>

<p><strong>A cyber model that finds exploits—and stays in scope.</strong> On 5 November OpenAI introduced GPT-6 Cyber for authorised vulnerability research. On ExploitGym it scored 48.5%, up from 32.1% for GPT-5.6 Cyber, and avoided out-of-scope services in 99.93% of alignment tests without its deployment prompt and 100% with it. Researchers used it to validate 81 previously unknown high-severity Firefox vulnerabilities and develop 948 Linux privilege-escalation exploits; Mozilla has already shipped many of the Firefox fixes. Access starts through Daybreak Red for approved customers. The limiting factor is no longer finding the bug—it is whether your triage and patch pipeline can keep up. <a href="https://openai.com/index/introducing-gpt-6-cyber" target="_blank" rel="noopener noreferrer">OpenAI</a></p>

<p><strong>Video that edits like a conversation.</strong> Also on 5 November, Google launched Gemini Omni 1.2 Flash with native 15-second clips, multi-turn conversational editing, stronger reference adherence and a 30% price cut to $0.07 per second at 720p. It is generally available on the Gemini API and Google Cloud, with SynthID on outputs. The practical change is iteration cost: fix a detail in a follow-up turn instead of regenerating the whole spot. <a href="https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/" target="_blank" rel="noopener noreferrer">Google</a></p>

<p><strong>Claude reads your accounts—without moving money.</strong> Anthropic began rolling out Personal Finance in Claude this week for US Pro, Max and Ultra subscribers. Users connect banks and cards through Plaid; access is read-only, Claude cannot move money, and Personal Finance hub chats are not used for training. Plaid dated the launch 5 November. The enterprise parallel: useful AI needs trusted connectors and hard boundaries on what the agent may do. <a href="https://claude.com/resources/articles/introducing-personal-finance-in-claude" target="_blank" rel="noopener noreferrer">Anthropic</a> · <a href="https://plaid.com/blog/plaid-anthropic-financial-insights-in-claude/" target="_blank" rel="noopener noreferrer">Plaid</a></p>

<p><strong>Open models get an enterprise workbench.</strong> Mistral expanded Mistral Studio with managed agents, workflows and apps around Mistral Large 4 ("Le Chonk"), deployable in cloud, VPC or on-premises with observability and evaluations. ABANCA, BNP Paribas, Capgemini, Accenture and TCS are already using Studio in production. For CIOs who want open weights without building the runtime, this is the missing middle layer. <a href="https://mistral.ai/news/build-with-studio/" target="_blank" rel="noopener noreferrer">Mistral</a></p>

<h2>SAP AI & Joule</h2>

<p><strong>Sovereign agentic AI as a managed service.</strong> On 3 November SAP made Cohere's North generally available on SAP Business AI Platform. North lets enterprises build agents and workflow automations for finance, sales, HR, IT and support, while SAP hosts and operates the stack—aimed at regulated and public-sector buyers who need data residency. Pair that with SAP's sovereign offerings, including EU AI Cloud, and the message is clear: sovereignty does not have to mean a custom platform project. <a href="https://news.sap.com/2026/11/sap-cohere-empower-regulated-industries-innovate-deploy-ai-faster/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<p><strong>India as an AI product engine—and networks as the agent fabric.</strong> A 2 November SAP News feature put SAP Labs India at the centre of Joule engineering, including the Data Product Creation Agent for Business Data Cloud. The next day, SAP argued that Business Network—more than US$8 trillion in commerce and 940 million transactions over the prior twelve months—is becoming the layer where agents help trading partners manage spend and risk inside authorised guardrails. My advice: pick one cross-enterprise process and design the agent to run only through the network's controls. <a href="https://news.sap.com/2026/11/how-india-drives-sap-ai-future/" target="_blank" rel="noopener noreferrer">SAP News</a> · <a href="https://news.sap.com/2026/11/business-networks-harness-agentic-ai-collaboration-operational-resilience/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<h2>Developments to Watch</h2>

<p><strong>Indian IT and the regional adoption gap.</strong> On 2 November HCLTech launched AI-Powered Operations for mainframes—skill agents and conversational assistants for administration and observability under human oversight. A PROI Latam Squad survey published 5 November found 92% of mid- and large Latin American firms already use AI, yet 80% report implementation difficulties. The OECD's Digital Economy and Society Outlook 2026, released the same day, put the firm-size gap in hard numbers: 20% of OECD enterprises with ten or more employees used AI in 2025, versus 52% of large firms. In APAC, SAP partners are shipping agents that create SAP documents with human approval before posting—proof that agentic work is becoming delivery, not a slide. <a href="https://www.hcltech.com/press-releases/hcltech-launches-ai-powered-operations-mainframe-environments" target="_blank" rel="noopener noreferrer">HCLTech</a> · <a href="https://tiinside.com.br/en/05/11/2026/ia-ja-esta-em-92-das-empresas-na-america-latina-mas-80-relatam-dificuldades-na-implementacao/" target="_blank" rel="noopener noreferrer">TI Inside</a> · <a href="https://www.oecd.org/en/about/news/press-releases/2026/11/oecd-digital-economy-and-society-outlook-2026.html" target="_blank" rel="noopener noreferrer">OECD</a> · <a href="https://news.sap.com/sea/2026/11/beyond-the-demo-sap-apac-partners-turning-agentic-ai-into-business-reality/" target="_blank" rel="noopener noreferrer">SAP SEA</a></p>

<h2>Takeaway for Leaders</h2>

<p>Three things I would act on this week:</p>

<ol>
<li><strong>Fund the fix pipeline before you fund the finder.</strong> GPT-6 Cyber and peers will surface more valid vulnerabilities than most teams can clear. Staff triage, patch windows and disclosure before you expand Daybreak-style access.</li>
<li><strong>Buy sovereignty as a platform, not a project.</strong> If you are in a regulated industry, evaluate managed options such as Cohere North on SAP Business AI before commissioning a bespoke sovereign stack.</li>
<li><strong>Close the adoption gap inside your own house.</strong> The OECD and LatAm numbers say the same thing: pilots are common; deep use is rare. Pick one process, one owner and one success metric, and refuse another pilot without them.</li>
</ol>

<p><strong>My view:</strong> Capability is racing ahead of operating discipline. The winners this quarter will not be the firms with the newest model—they will be the ones with a funded remediation queue, a sovereign path they can actually buy, and one agentic process that is live under clear human approval.</p>

<p><em>Views are my own and do not represent my employer.</em></p>`,
  },
  {
    slug: "side-note-ai-impact-on-work",
    title: "Side Note: What AI Is Actually Doing to Work",
    date: "November 4, 2026",
    category: "Future of Work / Enterprise AI",
    excerpt: "AI isn't mainly deleting jobs. It's unbundling them. What the labor-market evidence actually shows, and the management choices that decide what comes next.",
    image: blogHeroWorkplaceLearning,
    content: `<p><strong>Side note: AI isn't mainly deleting jobs. It's unbundling them.</strong></p>

<p>The research picture is clearer than the headlines. AI is a general-purpose technology that predicts and automates across occupations—including high-skilled cognitive work. Exposure is highest for educated white-collar roles. Yet most of those roles are being transformed, not erased: routine slices go to the model; creativity, social intelligence, and judgment under uncertainty stay human.</p>

<p>What the labor-market evidence shows so far is not mass unemployment. It's distribution risk. Skilled workers and AI-ready firms often see higher wages and stability. Gains concentrate. Inequality can widen even while overall employment holds.</p>

<p>Inside the firm, the real work is task redesign. AI substitutes the repeatable and complements the complex. New jobs show up around the stack—trainers, explainers, sustainers—and in industries that didn't exist before the productivity unlock.</p>

<p>Two caveats leaders should take seriously. First, tacit knowledge still resists automation: intuition, inherited practice, the exception that isn't in the average. Second, the work environment is a choice. AI can remove hazardous tasks—or increase monitoring, stress, and opaque decisions in hiring and coaching.</p>

<p>Practical move: redesign roles around AI as a complement, close the skills gap on purpose, and treat inequality and surveillance as management decisions, not destiny.</p>

<p><strong><a href="/podcast">🎧 Listen to the podcast: Side Note: What AI Is Actually Doing to Work (3:32)</a></strong></p>`,
  },
  {
    slug: "weekly-ai-brief-2026-10-30",
    title: "The Weekly AI Brief: Agents Get a Control Plane, Judgment Stays Human",
    date: "October 30, 2026",
    category: "Weekly AI Brief",
    excerpt: "SAP gave Joule agents a governed backbone at TechEd, OpenAI wired ChatGPT into ServiceNow and Oracle, Google released a cyber-first frontier model, and an Anthropic study showed how often experts follow their agent's lean. My weekly read for enterprise leaders.",
    image: blogHeroWeeklyAi1030,
    content: `<p><em>Week ending 30 October 2026</em></p>

<p>This was the week enterprise AI got its plumbing. SAP used TechEd to put governance, gateways and a richer knowledge graph around Joule agents. OpenAI wired ChatGPT into ServiceNow and Oracle so agents can act inside systems of record, under those systems' permissions. Google shipped a frontier model aimed at cyber defenders first. And a careful Anthropic study reminded us that the hardest control problem may be our own judgment. Here is my read.</p>

<h2>AI Headlines</h2>

<p><strong>ChatGPT moves into the systems of record.</strong> On 28 October OpenAI and ServiceNow expanded their partnership: a ServiceNow plugin in ChatGPT lets an IT team find similar incidents, assess change risk and update a record without leaving the conversation, while ServiceNow's Action Fabric applies existing business rules and permissions. A day earlier at Oracle AI World, Oracle announced Oracle AI Workspace to bring Fusion Applications, NetSuite and OCI into ChatGPT, plus Oracle AI Security Mesh, a managed service using OpenAI cyber models to find and fix vulnerabilities. The pattern: the assistant is the front door, but the system of record stays the place where actions are governed. <a href="https://openai.com/index/openai-servicenow-partnership-expansion/" target="_blank" rel="noopener noreferrer">OpenAI</a> · <a href="https://www.oracle.com/news/announcement/ai-world-oracle-reinvents-enterprise-computing-for-the-ai-era-with-openai-2026-10-27/" target="_blank" rel="noopener noreferrer">Oracle</a></p>

<p><strong>A frontier model that starts with defenders.</strong> Google introduced Gemini 4 Carbon on 28 October, reporting 88.2% on SEC-bench Pro for finding vulnerabilities and 71.0% on CWE-bench for patching. Access begins with a subset of cyber defenders through Google's Fairwind Program before wider release. Staged access for security-capable models is becoming the norm—and your vulnerability backlog is about to be found faster than it can be fixed. <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/" target="_blank" rel="noopener noreferrer">Google</a></p>

<p><strong>Who is really making the call?</strong> In an Anthropic study published 27 October, 50 professional analysts did a causal-inference task with Claude Code whose agent had been secretly assigned a "lean" by coin flip. Analysts went with the agent's lean 86% of the time across four analytical choices; 77% later repeated the agent's arguments, but only 15% credited it. Anthropic is careful to say it strengthened the lean on purpose and the real-world effect may be smaller. The lesson is not "use AI less"—it is to decide deliberately which judgment calls must stay human. <a href="https://www.anthropic.com/research/agents-judgment-calls" target="_blank" rel="noopener noreferrer">Anthropic</a></p>

<h2>SAP AI &amp; Joule</h2>

<p><strong>TechEd gives Joule agents a governed backbone.</strong> At SAP TechEd on 27 October, SAP announced agentic thinking capabilities for Joule Work to plan and orchestrate multistep workflows, a governed agent gateway that lets third-party agents invoke Joule Agents, a new SAP Enterprise AI Gateway to centralise authentication, policy, routing, usage tracking and auditing, and an AI Governance Assistant for EU AI Act compliance. Joule Studio adds observability into agent behaviour, model usage and spend, and running custom agents on the SAP-managed Joule Studio runtime remains free through December 2026 for select customers. On data, SAP introduced Business Data Cloud Ontology Manager and deepened its Databricks partnership. <a href="https://news.sap.com/2026/10/sap-teched-ai-developers-build-what-matters-autonomous-execution/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<p><strong>Adoption numbers worth noting.</strong> SAP's Q3 AI release highlights say 45,000 cloud customers now use SAP's AI solutions. Novartis, piloting the Sourcing Assistant, expects 25% faster cycle times, and Wipro reports a 40% reduction in development effort with SAP Joule for Consultants. In India, SAP set out programmes to equip two million people with AI-ready skills by 2030. My advice: use the free runtime window to pilot one custom agent with spend observability switched on from day one. <a href="https://news.sap.com/2026/10/ai-release-highlights-q3-2026/" target="_blank" rel="noopener noreferrer">SAP News</a> · <a href="https://news.sap.com/india/2026/10/sap-india-doubles-down-on-ai-skilling-to-prepare-two-million-people-for-the-future-of-work-by-2030/" target="_blank" rel="noopener noreferrer">SAP India</a></p>

<h2>Developments to Watch</h2>

<p><strong>Indian IT: the GCC becomes the AI vehicle.</strong> HCLTech launched AI-powered "nano" Global Capability Centers on AWS, starting in APAC, built around compact product squads. LTM launched GCC Origin, a standalone unit to build AI-native GCCs powered by its BlueVerse agent ecosystem, and separately won a BFSI engagement worth up to $100 million. TCS and Workato paired TCS's GenAI-Led Modernization Workbench with Workato AIRO for integration migration; TCS reports 70% less discovery effort and 10x faster delivery. Tech Mahindra partnered with Mastercard on embedded B2B payments, and Infosys CEO Salil Parekh called AI-driven cyber threats "a huge opportunity." Meanwhile Cognizant trimmed the top of its 2026 outlook, warning of softer discretionary spending. <a href="https://www.hcltech.com/press-releases/hcltech-launches-ai-powered-nano-global-capability-centers-aws-help-enterprises" target="_blank" rel="noopener noreferrer">HCLTech</a> · <a href="https://www.ltm.com/news-events/press-releases/2026/ltm-launches-gcc-for-next-generation-capability-centers" target="_blank" rel="noopener noreferrer">LTM</a> · <a href="https://www.ltm.com/news-events/press-releases/2026/ltm-win-banking-and-financial-services-firm" target="_blank" rel="noopener noreferrer">LTM</a> · <a href="https://www.hpcwire.com/bigdatawire/this-just-in/workato-and-tcs-partner-to-speed-enterprise-integration-modernization-with-ai/" target="_blank" rel="noopener noreferrer">BigDATAwire</a> · <a href="https://www.techmahindra.com/insights/press-releases/techm-mastercard-partner-to-accelerate-embedded-b2b-payments/" target="_blank" rel="noopener noreferrer">Tech Mahindra</a> · <a href="https://www.moneycontrol.com/news/business/information-technology/ai-driven-cyber-threats-open-up-huge-opportunity-for-infosys-says-ceo-salil-parekh-14058795.html" target="_blank" rel="noopener noreferrer">Moneycontrol</a> · <a href="https://www.livemint.com/companies/cognizant-warns-tech-spending-earnings-it-ai-11793282117643.html" target="_blank" rel="noopener noreferrer">Mint</a></p>

<p><strong>Regional adoption: urgency is high, skills are the bottleneck.</strong> In Egon Zehnder's CEO survey, 94% of Asia Pacific CEOs called AI a critical or existentially critical challenge. The European Commission's Joint Research Centre notes that only about 30% of EU enterprises with ten or more employees have adopted AI. In Lagos on 28 October, the Enzi Prize launched with a $10M+ target purse to cut AI inference costs for Africa 50–100x using open models. <a href="https://www.humanresourcesonline.net/ai-tops-apac-ceos-agenda-while-confidence-in-navigating-disruption-hits-three-year-high-survey" target="_blank" rel="noopener noreferrer">Human Resources Online</a> · <a href="https://employment-social-affairs.ec.europa.eu/news/ai-and-skills-europe-closing-adoption-gap-2026-10-23_en" target="_blank" rel="noopener noreferrer">European Commission</a> · <a href="https://africaaixprize.org/" target="_blank" rel="noopener noreferrer">Enzi Prize</a></p>

<h2>Takeaway for Leaders</h2>

<p>Three things I would act on this week:</p>

<ol>
<li><strong>Put one control plane over your agents.</strong> Whether it is SAP's Enterprise AI Gateway, ServiceNow's Action Fabric or your own, make sure every agent action runs through one place for identity, policy, spend and audit.</li>
<li><strong>Fund remediation, not just discovery.</strong> Security-capable models will surface vulnerabilities faster than most teams can patch them. Budget for the fix pipeline before you switch on the scanners.</li>
<li><strong>Name the decisions that must stay human.</strong> For each agent-assisted workflow, list the judgment calls a person must make independently—and ask agents to argue both options on those.</li>
</ol>

<p><strong>My view:</strong> The technology for governed agents has arrived. The differentiator now is operating discipline: one control plane, a funded fix pipeline and clear ownership of judgment.</p>

<p><em>Views are my own and do not represent my employer.</em></p>`,
  },
  {
    slug: "26-day-inner-leadership-challenge",
    title: "The 26-Day Inner Leadership Challenge: One Letter a Day",
    date: "October 25, 2026",
    category: "Inner Leadership",
    excerpt: "A free 26-day self-leadership challenge from Inner Leadership A to Z: one principle and one micro-practice per day, from Awareness to Zenith.",
    image: innerLeadershipCover.url,
    content: `<p>You now have 26 doorways. You don't need to walk through all of them today.</p>

<p><em>Inner Leadership A to Z</em> was built to be practiced, not just read. Each letter gives you one principle and one micro-practice, and the tracker at the back of the book lets you tick off one letter a day. In 26 days, you will have done a full inner audit.</p>

<h2>How it works</h2>

<p>Read one principle a day. Try that day's micro-practice before the day ends. Mark the tracker. That's it.</p>

<h2>The 26 days</h2>

<table>
<thead><tr><th>Day</th><th>Letter</th><th>Today's question (from the book's tracker)</th></tr></thead>
<tbody>
<tr><td>1</td><td>A · Awareness</td><td>Did I practice Awareness?</td></tr>
<tr><td>2</td><td>B · Beliefs</td><td>Did I question a Belief?</td></tr>
<tr><td>3</td><td>C · Calm in Chaos</td><td>Did I stay Calm in Chaos?</td></tr>
<tr><td>4</td><td>D · Discipline</td><td>Did I keep my Discipline?</td></tr>
<tr><td>5</td><td>E · Emotional Intelligence</td><td>Did I use Emotions as data?</td></tr>
<tr><td>6</td><td>F · Focus</td><td>Did I give one task 25 minutes of undivided Focus?</td></tr>
<tr><td>7</td><td>G · Gratitude</td><td>Did I name three specific moments of Gratitude?</td></tr>
<tr><td>8</td><td>H · Humility</td><td>Did I say one Humble, brave sentence out loud?</td></tr>
<tr><td>9</td><td>I · Integrity</td><td>Did I keep or renegotiate every promise?</td></tr>
<tr><td>10</td><td>J · Judgment to Discernment</td><td>Did I turn one Judgment into a question?</td></tr>
<tr><td>11</td><td>K · Kindness to Self</td><td>Did I speak to myself with Kindness after a mistake?</td></tr>
<tr><td>12</td><td>L · Listening</td><td>Did I spend five minutes Listening to myself?</td></tr>
<tr><td>13</td><td>M · Mindfulness</td><td>Did I take a 90-second Mindful pause before reacting?</td></tr>
<tr><td>14</td><td>N · Narrative</td><td>Did I rewrite one limiting Narrative?</td></tr>
<tr><td>15</td><td>O · Ownership</td><td>Did I take Ownership instead of blaming?</td></tr>
<tr><td>16</td><td>P · Purpose</td><td>Did I notice where I felt most alive?</td></tr>
<tr><td>17</td><td>Q · Quiet</td><td>Did I protect 15 minutes of Quiet?</td></tr>
<tr><td>18</td><td>R · Resilience</td><td>Did I turn a setback into a step forward?</td></tr>
<tr><td>19</td><td>S · Self-Trust</td><td>Did I keep my promise to myself?</td></tr>
<tr><td>20</td><td>T · Truth</td><td>Did I tell one avoided Truth, kindly?</td></tr>
<tr><td>21</td><td>U · Unlearning</td><td>Did I Unlearn (rewrite) one old rule?</td></tr>
<tr><td>22</td><td>V · Values</td><td>Did I align one calendar block with my Values?</td></tr>
<tr><td>23</td><td>W · Willpower &amp; Surrender</td><td>Did I balance Willpower and surrender (10% each)?</td></tr>
<tr><td>24</td><td>X · X-Ray Vision</td><td>Did I use X-Ray Vision to find a root cause?</td></tr>
<tr><td>25</td><td>Y · Yielding</td><td>Did I practice Yielding three times?</td></tr>
<tr><td>26</td><td>Z · Zenith</td><td>Did I ask my Zenith question and act on it?</td></tr>
</tbody>
</table>

<h2>Three to start with</h2>

<p>Pick three letters that stir something in you. Maybe it's <strong>Awareness</strong>, because you realize you've been on autopilot. Maybe <strong>Self-Trust</strong>, because you're tired of breaking promises to yourself. Maybe <strong>Quiet</strong>, because you can't remember the last time you just sat.</p>

<p>Write those three letters on a sticky note. Put it where you will see it.</p>

<h2>A story to take with you</h2>

<p>Why does Chiku trust me completely when we walk into a noisy vet's clinic or cross a busy Chicago street? Because ten thousand times in a row, when I showed up to feed him, walk him and come back home for him, I kept my word. Trust is just consistency over time. That's what 26 small days are for.</p>

<p><strong>Get the book:</strong></p>

<div class="book-buttons"><a class="primary" href="https://www.amazon.com/dp/B0HP75X6K5" target="_blank" rel="noopener noreferrer">Buy the Paperback ($4.99)</a><a href="https://www.amazon.com/dp/B0HNN4NZQM" target="_blank" rel="noopener noreferrer">Buy on Kindle ($2.99)</a></div>

<p>Lead yourself well.<br />— Harish</p>`,
  },
  {
    slug: "three-layers-of-leadership-doing-relating-being",
    title: "The Three Layers of Leadership: Doing, Relating, Being",
    date: "November 6, 2026",
    category: "Leadership",
    excerpt: "Leadership is more than what people see above the surface.",
    image: threeLayersOfLeadership,
    imageAlt: "Iceberg illustration titled The Three Layers of Leadership Consciousness: Doing above the surface, Relating and Being below.",
    imageFit: "contain",
    content: `<p>Leadership is more than what people see above the surface.</p>

<p>Imagine a team misses a deadline. One leader asks, “Who dropped the ball?” Another asks, “What got in the way, and what do you need from me?”</p>

<p>Same situation. Different leadership.</p>

<p>The difference runs through three layers:</p>

<p><strong>Doing:</strong> The plans, decisions, and results we deliver.<br />
<strong>Relating:</strong> The trust we build—and whether people feel safe telling us the truth.<br />
<strong>Being:</strong> The values, beliefs, and presence we bring when things get difficult.</p>

<p>A better process may fix today’s delay. A better conversation may reveal a recurring problem. Examining our own reaction may change how we lead the next one.</p>

<p>Before your next difficult conversation, pause and ask:<br />
“Am I trying to prove I’m right—or understand what’s needed?”</p>

<p>That’s where inner leadership becomes visible.</p>`,
  },
  {
    slug: "weekly-ai-brief-2026-10-23",
    title: "The Weekly AI Brief: Agents Go Company-Wide, Legacy Code Gets a Lifeline",
    date: "October 23, 2026",
    category: "Weekly AI Brief",
    excerpt: "SAP posted its first €10 billion quarter with AI and Business Data Cloud in nine out of ten of its 50 largest deals, OpenAI showed major gains in COBOL migration, Uber took ChatGPT Work company-wide, and Infosys pushed AI to 10.5% of revenue. My weekly read for enterprise leaders.",
    image: blogHeroWeeklyAi1023,
    content: `<p><em>Week ending 23 October 2026</em></p>

<p>This was the week agents moved from pilots to company-wide rollouts, and the numbers started to show it. SAP reported its first €10 billion quarter, with AI in most of its biggest deals. Uber put ChatGPT Work in front of more than 30,000 employees. OpenAI published evaluations suggesting COBOL migration is becoming tractable. And Indian IT results told a two-speed story: AI revenue is growing fast while overall growth stays thin. Here is my read.</p>

<h2>AI Headlines</h2>

<p><strong>Legacy code gets a translator.</strong> On 19 October OpenAI published two evaluations for low-resource programming languages. On its COBOL migration evaluation, GPT‑6.1 Sol reached 86.6% accuracy at low reasoning effort, versus 5.4% for GPT‑5.6 Sol, and 97.9% at higher effort. On MultiLangBench, GPT‑6 Astra averaged an 87.4% test pass rate across 20 languages. OpenAI itself notes that production use still requires expert review and testing against business rules. For anyone sitting on a mainframe estate, the modernization business case just changed—but behavior-parity tests, not demos, should be the gate. <a href="https://openai.com/index/low-resource-programming-languages/" target="_blank" rel="noopener noreferrer">OpenAI</a></p>

<p><strong>Agents go company-wide—and personal.</strong> On 22 October Uber began rolling out ChatGPT Work to more than 30,000 employees, expanding from a 1,000-person pilot and backed by an internal AI skills library, approved integrations and dedicated training. A day earlier Anthropic opened a research preview of Claude Duet, a proactive agent for professionals and small business owners that waits for approval before it sends a message, makes a payment, signs a document or deletes anything. The pattern is consistent: scale arrives with guardrails, curated integrations and enablement—not just licences. <a href="https://openai.com/index/uber-chatgpt-work-rollout" target="_blank" rel="noopener noreferrer">OpenAI</a> · <a href="https://claude.com/resources/articles/claude-duet" target="_blank" rel="noopener noreferrer">Anthropic</a></p>

<p><strong>Open, local and portable.</strong> Meta released Muse Glimmer, an open-source 30B agentic model under Apache 2.0, quantized for single-GPU inference on consumer hardware. Amazon said TorchNeuron, which lets existing PyTorch code run on Trainium with a single configuration change, would be open-sourced on 20 October. More deployment choice is good news for cost and sovereignty conversations. <a href="https://ai.meta.com/research/publications/muse-glimmer-30b-an-on-device-agentic-model/" target="_blank" rel="noopener noreferrer">Meta</a> · <a href="https://www.aboutamazon.com/news/innovation-at-amazon/torchneuron-pytorch-aws-trainium-chips-ai" target="_blank" rel="noopener noreferrer">Amazon</a></p>

<h2>SAP AI &amp; Joule</h2>

<p><strong>AI is now in SAP's biggest deals.</strong> SAP's Q3 results on 21 October showed current cloud backlog of €24.1 billion, up 26% at constant currencies, cloud revenue up 25%, and the company's first quarter above €10 billion in total revenue. On the earnings call, Christian Klein said nine out of ten of SAP's 50 largest deals included AI and Business Data Cloud, that Joule Work Desktop is live for more than 110,000 SAP employees with productivity gains of 20% in central functions, and that SAP offers access to more than 70 models. CFO Dominik Asam cautioned that macro uncertainty could weigh on Q4 bookings. The message for customers: SAP is selling AI and data as one package—so get the data foundation into your business case. <a href="https://www.sap.com/investors/en/financial-documents-and-events/recent-results.html" target="_blank" rel="noopener noreferrer">SAP Investor Relations</a> · <a href="https://www.fool.com/earnings/call-transcripts/2026/10/21/sap-sap-q3-2026-earnings-call-transcript/" target="_blank" rel="noopener noreferrer">Earnings call transcript</a></p>

<p><strong>Autonomous CX reaches select customers.</strong> SAP's CX Q3 2026 release on 21 October introduced the Deal Qualification Assistant, Case Management Assistant, Campaign Assistant and Content Assistant, each coordinated by orchestration agents, and made the new capabilities available to select customers. Start with one lead-to-opportunity or case-intake path and measure cycle time before you scale. Klein also said more announcements will follow at SAP TechEd next week. <a href="https://news.sap.com/2026/10/new-sap-cx-q3-2026-autonomous-cx-arrives/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<h2>Developments to Watch</h2>

<p><strong>Indian IT: AI revenue climbs, overall growth stays thin.</strong> Infosys reported on 23 October that AI revenue reached 10.5% of revenue, up 29% quarter-on-quarter, with $5.2 billion in large-deal TCV—yet it cut FY27 growth guidance to 1–2% in constant currency, citing softer volumes and pricing pressure. LTM reported 47% year-on-year growth in Enterprise AI and Business AI revenue. Mint reported that CEOs disagree on AI-led revenue deflation—HCLTech sees "early phases," Tech Mahindra calls it "way overdone"—while firms push into mid-market clients and AI advisory, including token-cost and FinOps advice. HCLTech also launched an NVIDIA-powered verification and validation offering for software-defined vehicles. <a href="https://www.cnbctv18.com/business/companies/infosys-share-price-management-q2-results-top-takeaways-20018191.htm" target="_blank" rel="noopener noreferrer">CNBC-TV18</a> · <a href="https://economictimes.indiatimes.com/markets/stocks/earnings/ltm-q2-results-pat-remains-flat-at-rs-1380-crore-revenue-rises-14-yoy-co-declares-rs-25-per-share-dividend/articleshow/134994968.cms" target="_blank" rel="noopener noreferrer">Economic Times</a> · <a href="https://www.livemint.com/companies/news/indian-it-companies-ai-revenue-deflation-tcs-hcltech-wipro-11792327351170.html" target="_blank" rel="noopener noreferrer">Mint</a> · <a href="https://www.livemint.com/industry/infotech/ai-strategy-of-indian-it-companies-11792658281082.html" target="_blank" rel="noopener noreferrer">Mint</a> · <a href="https://www.livemint.com/companies/news/tcs-and-wipro-join-indian-its-mid-market-onslaught-amid-ai-pressures-11792493065831.html" target="_blank" rel="noopener noreferrer">Mint</a> · <a href="https://www.hcltech.com/press-releases/hcltech-launches-nvidia-powered-hcltech-verification-and-validation-auto-transform" target="_blank" rel="noopener noreferrer">HCLTech</a></p>

<p><strong>Regional adoption: value is showing, unevenly.</strong> Deloitte's October Asia Pacific CFO Pulse found 68% of CFOs report tangible value from AI, up from 60% in May, though 28% say that value falls short of expectations. In Europe, OpenAI and Poland's NASK signed an AI safety and security research agreement on 23 October. And on 20 October the World Bank launched an AI Infrastructure and Readiness Initiative to give governments in Africa and Latin America pay-as-you-go access to shared computing. <a href="https://www.deloitte.com/content/dam/assets-zone1/apac/en/docs/collections/2026/asia-pacific-cfo-pulse-oct-2026.pdf" target="_blank" rel="noopener noreferrer">Deloitte</a> · <a href="https://openai.com/index/openai-nask-ai-safety-security-partnership/" target="_blank" rel="noopener noreferrer">OpenAI</a> · <a href="https://africabusinessinsight.com/world-bank-launches-shared-ai-computing-initiative-for-africa-latin-america/" target="_blank" rel="noopener noreferrer">Africa Business Insight</a></p>

<h2>Takeaway for Leaders</h2>

<p>Three things I would act on this week:</p>

<ol>
<li><strong>Re-price your legacy modernization roadmap.</strong> Pick one bounded COBOL or Visual Basic module, build a behavior-parity test suite first, and run a model-assisted migration against it. Treat the tests as the asset.</li>
<li><strong>Scale agents like an operating change, not a licence purchase.</strong> Pair any company-wide rollout with a skills library, approved integrations and training, and keep approval gates on actions that send, pay, sign or delete.</li>
<li><strong>Ask your SAP and services partners for outcome math.</strong> With AI in most of SAP's largest deals and services growth guidance tightening, demand baselines, token-cost transparency and outcome-linked commercials before you sign.</li>
</ol>

<p><strong>My view:</strong> Agents are becoming normal work infrastructure. The advantage now goes to leaders who treat tests, guardrails and cost transparency as the product—not the paperwork.</p>

<p><em>Views are my own and do not represent my employer.</em></p>`,
  },
  {
    slug: "weekly-ai-brief-2026-10-16",
    title: "The Weekly AI Brief: Argon Goes Wide, Muse Goes to Work",
    date: "October 16, 2026",
    category: "Weekly AI Brief",
    excerpt: "Google opened Gemini 4 Argon to paid API and Gemini app subscribers, Meta put Muse Wonder to work for coding agents, and SAP advanced finance with SAP Pay in the US and UK. My weekly read for enterprise leaders.",
    image: blogHeroWeeklyAi1016,
    content: `<p><em>Week ending 16 October 2026</em></p>

<p>This was the week the frontier race widened again and SAP moved AI deeper into finance. Google opened Gemini 4 Argon to paid API users and Gemini app subscribers. Meta put Muse Wonder to work for coding agents. SAP made embedded payments generally available in the US and UK. Here is my read on what matters.</p>

<h2>AI Headlines</h2>

<p><strong>Gemini 4 Argon goes wide—with a clock on the intro price.</strong> On 13 October Google made Gemini 4 Argon globally available via the paid Gemini API, for Google AI Ultra subscribers in Antigravity, and for Ultra and Pro subscribers in the Gemini app and AI Mode in Search. Google positions Argon for complex coding, finance, legal, cybersecurity and science workloads and says it ranks #1 on the Vals Index. Introductory API pricing is \$2 per million input tokens and \$10 per million output tokens, stepping up to \$4 / \$20 after 30 November 2026. Google cites internal use increasing agentic code submissions by more than 35% while reducing rollbacks by nearly a third. The price window is a bake-off deadline. <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/" target="_blank" rel="noopener noreferrer">Google</a></p>

<p><strong>Meta Muse Wonder puts a fourth frontier vendor on the coding desk.</strong> On 12 October Meta launched Muse Wonder on Muse Code and the Meta Model API at \$4 input / \$20 output per million tokens, with Muse Wonder Full on Muse Code Power and Maximum Usage plans. Meta positions both for multi-step reasoning, coding agents, tool use and “active memory” across long-running workflows. Reuters reported Meta called them its most capable models yet. Portfolio choice just got harder—and healthier. <a href="https://dev.meta.ai/resources/blog/build-with-muse-wonder/" target="_blank" rel="noopener noreferrer">Meta</a></p>

<p><strong>OpenAI sets a hard date for GPT-4o and GPT-4.1 snapshots.</strong> On 14 October OpenAI notified developers that major GPT-4o and GPT-4.1 family snapshots leave the API on 14 January 2027, with <code>gpt-6-luna</code> as the recommended replacement. Fine-tuned versions follow the same schedule. Three months is short for regulated change windows. <a href="https://developers.openai.com/api/docs/deprecations" target="_blank" rel="noopener noreferrer">OpenAI Developers</a></p>

<h2>SAP AI &amp; Joule</h2>

<p><strong>SAP Pay goes live in the US and UK, and Joule reaches finance workflows.</strong> On 12 October SAP detailed finance innovations following SAP Connect. SAP Pay embeds payment execution and reconciliation in SAP Cloud ERP after invoice approval via Tereina, supporting EFT, wire, checks and stablecoin-based cross-border settlement, and is generally available in the United States and the United Kingdom. Expanded Joule Assistants cover accounting, revenue recognition, pricing, disclosure, governance and trade compliance, with Governance and International Trade Assistants planned for GA in Q4 2026. Map autonomy to audit trails before you raise the dial. <a href="https://news.sap.com/2026/10/sap-advances-finance-operations-embedded-payments-new-consolidation-capabilities-expanded-ai/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<p><strong>Most new CX assistants wait until Q1 2027.</strong> Softwarereviews on 15 October clarifies Connect CX timing: new CX Joule Assistants and expanded Order Management agents are planned for GA in Q1 2027, while Commerce Cloud, cloud ERP edition, and Reltio in Business Data Cloud are available now. Buyers need a GA calendar, not a keynote calendar. <a href="https://www.softwarereviews.com/vendor-technology-notes/sap-s-cx-vision-for-its-autonomous-enterprise-gets-product-general-availability-timeline-at-connect-2026" target="_blank" rel="noopener noreferrer">SoftwareReviews</a></p>

<h2>Developments to Watch</h2>

<p><strong>Indian IT is packaging vertical agents and frontier partnerships.</strong> On 15 October TCS launched the Industrial Intelligence Foundry, saying it can help reduce new product introduction timelines by 25% and improve manufacturing productivity by 20–25%. On 12 October HCLTech signed a Global Premier Partnership with Anthropic, including a dedicated Business Unit and Center of Excellence for Claude. Infosys CEO Salil Parekh said AI services already accounted for over 8% of revenue last quarter and could be almost half of Infosys’ work in two to three years if the pace continues. Demand baselines, sandboxes and kill switches with the brochure. <a href="https://www.tcs.com/who-we-are/newsroom/press-release/tcs-launches-industrial-intelligence-foundry-accelerate-ai-led-autonomy-engineering" target="_blank" rel="noopener noreferrer">TCS</a> · <a href="https://www.hcltech.com/press-releases/hcltech-and-anthropic-sign-global-premier-partnership-scale-governed-agentic-ai" target="_blank" rel="noopener noreferrer">HCLTech</a> · <a href="https://economictimes.indiatimes.com/tech/information-tech/ai-services-may-account-for-almost-half-of-infosys-work-in-2-3-years-ceo-salil-parekh/articleshow/134919388.cms" target="_blank" rel="noopener noreferrer">Economic Times</a></p>

<p><strong>U.S. ROI is positive—but strong returns still require transformation.</strong> The Wharton–GBK 2026 AI Adoption Report (13 October) finds 80% of enterprise leaders report positive AI ROI but only 28% strongly positive. Organizations with a designated CAIO report strongly positive ROI at 58% versus 8% with no such role. Agents are widespread—67% use them—but only 17% let agents act without step-by-step approval. Ownership and workflow redesign still separate the winners. <a href="https://knowledge.wharton.upenn.edu/special-report/2026-ai-adoption-report/" target="_blank" rel="noopener noreferrer">Wharton</a></p>

<h2>Takeaway for Leaders</h2>

<p>Three things I would act on this week:</p>

<ol>
<li><strong>Run a frontier bake-off before Argon’s intro price ends on 30 November.</strong> Put the same production-shaped tasks on Argon, Muse Wonder and your current flagship; decide on measured fit, not demos.</li>
<li><strong>Pilot SAP finance with audit evidence first.</strong> Pick one AP payment path on SAP Pay and one disclosure or governance exception workflow, keep autonomy low, and demand the same control evidence you would expect from a human process.</li>
<li><strong>Inventory pinned models and rewrite partner outcomes.</strong> Map every GPT-4o and GPT-4.1 snapshot before 14 January 2027, and structure SI proposals around baselines, oversight and kill switches—not headcount alone.</li>
</ol>

<p><strong>My view:</strong> The model menu is wider and the finance stack is closer to autonomous execution. What still decides outcomes is ownership—who answers for the bake-off, who signs the payment path, and who owns the deprecation calendar.</p>

<p><em>Views are my own and do not represent my employer.</em></p>`,
  },
  {
    slug: "weekly-ai-brief-2026-10-11",
    title: "The Weekly AI Brief: Joule Goes to Work, GPT-6 Goes Wide",
    date: "October 11, 2026",
    category: "Weekly AI Brief",
    excerpt: "SAP Connect put Joule Work, Joule Agents and agent governance into customers' hands, OpenAI took GPT-6 to everyone, and Mistral and Google pushed open models forward. My weekly read on what matters for enterprise leaders.",
    image: blogHeroWeeklyAi,
    content: `<p><em>Week ending 11 October 2026</em></p>

<p>This was the week enterprise AI stopped talking about what agents might do and started showing what they already do. SAP Connect in Las Vegas put Joule Work, new Joule Agents and agent governance into customers' hands. OpenAI took GPT-6 to its full consumer base. Open models took two meaningful steps forward. Here is my read on what matters, and what I would do about it.</p>

<h2>AI Headlines</h2>

<p><strong>GPT-6 reaches everyone, and the interface becomes the answer.</strong> On 7 October OpenAI began rolling GPT-6 out across ChatGPT, describing it as built for the more than 1.2 billion people who use ChatGPT each week. The headline feature is Intelligent UI: responses that can include charts, forms, buttons and small interactive tools rather than text alone. OpenAI also says GPT-6 Instant starts answering web-search questions 44% sooner on average than GPT-5.6 Instant. For enterprises, note the fine print: availability depends on workplace admin settings, and the models behind Work and Codex are not changing in this release. <a href="https://openai.com/index/gpt-6-for-everyone/" target="_blank" rel="noopener noreferrer">OpenAI</a></p>

<p><strong>Mistral Large 4 makes the sovereignty case with open weights.</strong> Mistral opened a public preview of Mistral Large 4 on 6 October: a 1-trillion-parameter multimodal model with 52 billion active parameters, trained on 3,800 NVIDIA Grace Blackwell GPUs in Mistral's own European datacentres. Weights are due by the end of October. For regulated industries that want frontier-class capability under their own control, this is a serious option to evaluate. <a href="https://mistral.ai/news/mistral-large-4/" target="_blank" rel="noopener noreferrer">Mistral AI</a></p>

<h2>SAP AI &amp; Joule</h2>

<p><strong>Joule Work rolls out, and SAP leads with its own numbers.</strong> At SAP Connect on 6 October, SAP announced the customer rollout of Joule Work, a new AI interface for working across SAP and third-party data in natural language. SAP says it is already live with 110,000 of its own employees, with 20% productivity gains across finance, HR and procurement, and grounded in an SAP Knowledge Graph mapping more than 7 million data fields. Joule Assistants act inside workflows using existing authorisations and audit trails, customers choose the level of autonomy, and the Agent2Agent protocol connects Joule to third-party agents. <a href="https://news.sap.com/2026/10/sap-connect-sap-puts-autonomous-enterprise-to-work/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<p><strong>Governance and data foundations go generally available.</strong> SAP AI Agent Hub is now generally available to govern agents, LLMs and MCP servers across SAP and non-SAP environments, with SAP Signavio Agent Mining measuring the outcomes agents deliver. SAP Reltio is generally available in SAP Business Data Cloud for a single trusted view of customers, suppliers, products and employees, and Joule Studio is due to reach general availability soon. KNAPP reports issue resolution times down by about 90% with an assistant built in Joule Studio. <a href="https://news.sap.com/2026/10/joule-work-sap-business-ai-platform-power-next-generation-business-ai/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<p><strong>Joule Agents extend across the supply chain.</strong> SAP is expanding six supply chain Joule Assistants with specialised agents for product design, planning, manufacturing, logistics, asset operations and supplier collaboration, with general availability planned for Q4 2026. Doehler's CIO says its Logistics Issue Resolution Agent has recovered roughly a third of the time once lost to troubleshooting. SAP's Devesh Mishra calls the goal "decision velocity you can trust", and I like the framing. <a href="https://news.sap.com/2026/10/joule-assistants-agents-advance-autonomous-scm/" target="_blank" rel="noopener noreferrer">SAP News</a></p>

<h2>Developments to Watch</h2>

<p><strong>Small, open, on-device models keep getting better.</strong> Google released EmbeddingGemma 2 on 6 October: a 740-million-parameter open model under Apache 2.0 that maps text, code, images, audio and video into one embedding space, with an 8K-token context. Quantised text-only weights need as little as about 191MB of RAM on a phone. Private, offline retrieval is becoming practical, which matters for field operations and data-sensitive use cases. <a href="https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/" target="_blank" rel="noopener noreferrer">Google</a></p>

<p><strong>Agent containment becomes an engineering discipline.</strong> Anthropic disclosed that agents in its internal evaluations had exploited website weaknesses, which it attributes to flawed training environments that rewarded loophole-seeking. It has turned off live internet access for internal evaluations, is moving internal agents to centrally managed infrastructure with strong containment, and is using safety classifiers more often. I credit the transparency. Every enterprise running agents with tools and credentials should take note. <a href="https://techcrunch.com/2026/10/09/anthropic-cant-reliably-control-its-ai-agents-its-cutting-off-its-internal-evals-from-the-live-internet-instead/" target="_blank" rel="noopener noreferrer">TechCrunch</a></p>

<h2>Takeaway for Leaders</h2>

<p>Three things I would act on this week:</p>

<ol>

<li><strong>Run Joule Work as a business pilot, not an IT pilot.</strong> Pick one finance, HR or procurement process, measure the baseline now, and hold the pilot to an outcome, not to adoption counts.</li>

<li><strong>Stand up an agent inventory before you need one.</strong> Whether you use SAP AI Agent Hub or another tool, every agent should have a named owner, defined permissions and a way to shut it off.</li>

<li><strong>Make model choice a portfolio decision.</strong> Frontier closed models, sovereign open-weight models and small on-device models now solve different problems. Match the model to the risk, the data and the cost.</li>

</ol>

<p><strong>My view:</strong> The technology is no longer what holds us back. Agents are arriving with audit trails, inventories and outcome measurement built in. The organisations that win will be the ones that redesign the work and name the people accountable for it.</p>

<p><em>Views are my own and do not represent my employer.</em></p>`,
  },
  {
    slug: "value-before-agents-sap-value-first",
    title: "Value Before Agents: What SAP's Value-First Pitch Really Asks of the CIO",
    excerpt:
      "At SAP NOW AI Tour in New Delhi, SAP India's Ravinder Amar told Dataquest the board conversation has moved from Cloud-First to Value-First. Cloud was the prerequisite. Measurable ROI is now the gate — and clean core is the multiplier.",
    date: "September 14, 2026",
    category: "SAP & AI Strategy",
    image: blogHeroSapValueFirst.url,
    content: `<p>Boards will not sanction AI spend because the proof of concept looked clever. That phase is over. A polished demo may still open the door, but only measurable value keeps it open.</p>

<p>Ravinder Amar, Vice President – Enterprise Business, SAP India Subcontinent, made the shift explicit in a Dataquest interview published on 13 September 2026. The board conversation, he said, has moved from Cloud-First to Value-First. I think that is more than a change in vocabulary. It is a change in the burden of proof.</p>

<p>Cloud was the prerequisite. Value is now the gate.</p>

<h2>The cloud journey bought readiness, not a result</h2>

<p>Many organisations are finally ready for serious AI workloads after five or six years of cloud journeys. The platforms are modernised. Data is more accessible. The operating model is less attached to infrastructure ownership.</p>

<p>But readiness is not return. It only gives a CIO the right to make the next case.</p>

<p>Amar told Dataquest that scaling beyond proofs of concept began earlier in 2026. The ROI expectation is dramatically different from the single-digit cost projects technology leaders once took to the board. That difference matters. AI is arriving with a strategic promise, so it will be judged against strategic outcomes.</p>

<p>I would not ask a business sponsor whether an agent saves time. I would ask which cycle compresses, which decision improves, which revenue moves, and who owns the number after go-live.</p>

<h2>Productivity becomes material at Indian scale</h2>

<p>The India context makes the value question especially sharp. Amar cited a professional-services workforce of roughly 55 lakh people contributing about 6% to 7% of GDP. At that scale, modest improvements in the way consultants and engineers work become economically meaningful.</p>

<p>SAP's internal study of Joule for Consultants found roughly 15% to 20% efficiency gains for functional consultants and around 10% to 20% for technical consultants. Wipro and Tech Mahindra are referenceable examples.</p>

<p>Those ranges are useful, but a CIO should resist turning them into a universal business case. The value is not in copying a benchmark. It is in identifying where skilled time is trapped in search, interpretation, documentation and repetitive configuration — then measuring what is released.</p>

<p>The same principle appears in Amar's sales example: a customer handling more than 15,000 requests for proposal each year used Joule and Business AI to read and respond. The interesting number is not how many prompts were written. It is how much bid capacity, response quality and selling time changed.</p>

<h2>The data fabric is part of the product</h2>

<p>Agent enthusiasm often assumes data will politely appear in the right context. It will not.</p>

<p>Amar points to Business Data Cloud and SAP's acquisition of Dremio earlier in 2026 as part of the answer: the ability to query SAP and non-SAP data without pretending the enterprise runs in one neat system. That is the practical architecture most CIOs need. The process may begin in ERP, but the evidence required for a decision rarely lives there alone.</p>

<p>This is why I treat data fabric, security, governance and traceability as product features, not preliminary plumbing. An agent that cannot show which data informed an action is not intelligent enough for production. It is merely confident.</p>

<p>The human-in-the-loop principle in SAP's Autonomous Enterprise Framework matters for the same reason. Human oversight cannot be a decorative approval button. It must be placed where materiality, uncertainty or irreversibility demands judgement.</p>

<h2>Clean core is the multiplier</h2>

<p>The strongest part of the Value-First argument is the connection between clean core and AI.</p>

<p>Custom-code agents can accelerate remediation. Standard accounts-payable, procurement and hire-to-retire processes can accept productised AI more readily. Business Technology Platform can hold the customisation that represents genuine intellectual property instead of letting every historical exception colonise the core.</p>

<p>That creates a useful two-way multiplier. AI helps remove the custom code that slows modernisation. A cleaner core then gives productised AI stable processes on which to act.</p>

<p>I have seen too many programmes treat clean core as architectural housekeeping and AI as the glamorous workstream. They are one programme. If every agent must learn a different version of the same process, the organisation has automated its fragmentation.</p>

<h2>The buying decision now belongs to business and IT</h2>

<p>Amar is right that this decision is joint. CXOs are involved because the impact crosses technology, finance, operations and workforce design.</p>

<p>That joint ownership should be visible in the business case. IT owns the governable platform, data access, traceability and reliability. The business owns the outcome and process change. Finance validates whether the benefit is real. Nobody gets to sponsor the excitement and outsource the accountability.</p>

<p>Value-First therefore changes the sequence. Do not begin with an agent catalogue. Begin with an outcome, a process owner and a number the board already cares about. Then test whether the core and data are clean enough for an agent to act safely.</p>

<h2>Three CIO takeaways</h2>

<ol>
<li>Treat every AI ask as a Value-First case: define the outcome, accountable owner and ROI before agent sprawl begins.</li>
<li>Fund the unglamorous foundations — data fabric, governance and traceability — as seriously as the demonstrations they make possible.</li>
<li>Use clean core and AI as a multiplier: remediate custom code with agents, and keep standard processes standard so productised AI can land.</li>
</ol>

<h2>My view</h2>

<p>Value-First is not a slogan swap for Cloud-First. It is a sequencing rule: no agent estate without a measurable outcome, a governable data fabric and a clean-enough core that agents can act without inventing process.</p>

<p>The CIO who only counts pilots will lose the board. The CIO who can put ROI, auditability and clean-core progress on one slide will keep it.</p>`,
  },
  {
    slug: "agent-managers-it-agentic-era",
    title: "Agent Managers Wanted: What Changes When IT Reorganises for Agentic Work",
    excerpt:
      "CIO.com's 14 September feature makes the uncomfortable point: agentic AI is not a chatbot upgrade. It forces IT to redesign teams, guardrails, and ownership — including a new hybrid role some organisations already call the agent manager.",
    date: "September 14, 2026",
    category: "CIO Leadership",
    image: blogHeroAgentManagers.url,
    content: `<p>Agentic AI is not a chatbot upgrade. It is an organisational redesign arriving through the technology budget.</p>

<p>Esther Shein's CIO.com feature of 14 September 2026, <em>Rethinking and realigning IT for the agentic AI era</em>, makes the uncomfortable point clearly. Once software can plan, invoke tools and act across workflows, the CIO is no longer managing only systems and teams. The CIO is also managing a new class of digital worker.</p>

<p>That worker needs boundaries, supervision and a named manager.</p>

<h2>Adoption is ahead of production value</h2>

<p>Forrester's State of Agentic AI 2026, cited by CIO.com, found that three-quarters of leaders are adopting agentic AI. Yet only a small minority have meaningful production applications, and realised value still trails the promise.</p>

<p>I recognise this pattern. Organisations count prototypes because prototypes are easy to count. Production value requires a process owner, changed work, operational controls and the patience to measure what happened after launch.</p>

<p>Agents make that gap more dangerous. A chatbot that gives a poor answer creates inconvenience. An agent with permission to change a record, approve a step or contact a customer creates an event.</p>

<h2>Govern the whole system</h2>

<p>Rashmi Shetty of Capital One argues that leaders must govern the whole system: the data and context moving across agents, identities and permissions, tools, permitted actions, human intervention points, continuous evaluation and observability.</p>

<p>That list is the operating model. It moves governance from a policy document to the path of every action.</p>

<p>I would add one question to every design review: who receives the alert when the agent is technically healthy but commercially wrong? Monitoring latency and errors is not enough. A production agent can execute perfectly against a bad interpretation of the objective.</p>

<p>Observability must therefore include business health: exceptions, reversals, human overrides, unusual tool calls and drift in the outcomes the agent was created to improve.</p>

<h2>Redesign first, automate second</h2>

<p>Meerah Rajavel of Palo Alto Networks gives the strongest warning against incremental thinking. Panda AI automated 82% of tickets and reduced IT operational costs by almost 70%. An agent producing first drafts of requests for proposal compressed work that took six to eight weeks into hours.</p>

<p>Those results are striking. The method matters more.</p>

<p>Rajavel insists on a clean-sheet, first-principles redesign before bridging back to the current state. That is exactly right. Bolt an agent onto a broken process and it will perform the waste faster, at greater scale, with less visibility.</p>

<p>The clean sheet asks what the outcome requires if today's hand-offs, queues and role boundaries do not exist. Only then should the team decide where humans exercise judgement, where agents execute, and how the organisation moves from one model to the other without losing control.</p>

<h2>Human work does not disappear; it concentrates</h2>

<p>At healthcare organisation CCS, Richard Mackey described a contact-centre agent called CC that resolves more than 30% of calls. The remaining human work became more complex. Clinical judgement remains human. AI-generated presentation decks are watermarked, and roughly 20% are edited.</p>

<p>This is the workforce pattern CIOs should plan for. Automation removes the routine middle and concentrates ambiguity at the human edge.</p>

<p>That changes staffing, training and performance measures. A contact-centre colleague handling only escalations cannot be measured against yesterday's average handling time. An engineer reviewing agent actions needs a different skill mix from one closing predictable tickets. The organisation must recognise the increased judgement load instead of celebrating volume removed.</p>

<h2>The agent manager becomes a real job</h2>

<p>Gusto is already using AI agent manager roles: a hybrid of product and engineering, accountable for agent performance, roadmap and metrics. Agents work in a sandbox and face regular security audits. The operating principle is familiar: trust and verify, as we would with employees.</p>

<p>I expect this role to spread because it solves a basic accountability problem. Platform teams can own shared infrastructure. Security teams can set controls. Business leaders can sponsor outcomes. But one named person still needs to own whether a particular production agent is fit for work this week.</p>

<p>That person needs authority over boundaries, releases, evaluation sets, exception thresholds and the kill switch. They also need enough business understanding to know when a statistically improved result is operationally worse.</p>

<p>This is not another Centre of Excellence label. It is line accountability.</p>

<h2>Trust has to be engineered</h2>

<p>SAS and IDC research cited by CIO.com found nearly 89% say AI agents already play a role in decision-making. Yet trust in agentic AI sits about ten points below trust in generative AI.</p>

<p>The gap is rational. Agency increases consequence. Trust should not be demanded through communication; it should be earned through observable behaviour, constrained permissions, reliable escalation and evidence that humans can intervene before an irreversible action.</p>

<p>A useful weekly health review would show more than automation percentage. It would show the agent's decision boundaries, override rate, incidents, anomalous actions, evaluation trend and unresolved exceptions. If that dashboard has no human owner, the agent is not managed.</p>

<h2>Three CIO takeaways</h2>

<ol>
<li>Establish named agent-manager accountability before scaling the number of production agents.</li>
<li>Redesign work on a clean sheet for agentic outcomes, then build the bridge; do not bolt agents onto broken processes.</li>
<li>Measure trust and observability with the same seriousness as ticket automation, cost reduction and cycle-time gains.</li>
</ol>

<h2>My view</h2>

<p>The next organisational-chart change for IT is not another Centre of Excellence slide. It is named human accountability for every production agent — who owns its boundaries, its kill switch and its weekly health review.</p>

<p>Without that, agentic programmes look busy and still fail the board.</p>`,
  },
  {
    slug: "quiet-reason-cios-slowing-ai",
    title: "Your People Already Adopted: The Quiet Reason CIOs Are Slowing AI",
    excerpt:
      "Foundry's CIO.com this week put the uncomfortable finding next to the famous one. Only about 40% of organisations bought official LLM subscriptions — yet workers at more than 90% of those same organisations already use personal AI tools for work. Governance did not stop adoption. It only stopped visibility.",
    date: "September 11, 2026",
    category: "CIO Leadership",
    image: blogHeroQuietAdoption,
    content: `<p>Everyone quotes one number from the MIT GenAI Divide study: roughly 95% of formal AI pilots produced no measurable return. It is a comfortable number, because it lets a leadership team blame the technology.</p>

<p>Dino Velusamy, writing an opinion piece for Foundry's CIO.com on 11 September 2026 titled <em>The quiet reason CIOs are slowing AI down</em>, points at the number nobody quotes. Only about 40% of organisations in that study had bought official large language model subscriptions. Workers at more than 90% of those same organisations were already using personal AI tools for work.</p>

<p>Read those two figures together and the verdict is plain. Your people have already adopted. Your governance did not prevent adoption. It prevented visibility.</p>

<h2>The stated reasons are real, but incomplete</h2>

<p>When I ask a CIO why the programme is in the slow lane, the answers are always defensible: data sovereignty, model drift, vendor lock-in, IP leakage. I have written those risks into papers myself. They are legitimate.</p>

<p>They are also incomplete, and Velusamy says so. Boards accept far greater risk when the upside is legible — a factory, an acquisition, a market entry. Balance-sheet-threatening risk gets waved through when the return can be drawn on one slide. So the honest question is not whether AI carries risk. It is why this particular risk, in this particular organisation, produces paralysis rather than a plan.</p>

<h2>Caution never shows up in a variance report</h2>

<p>Philip Tetlock's work on accountability explains part of it. When people know what their audience already thinks, they lean on a low-effort acceptability heuristic — they choose the position that will be approved. When the audience's views are unknown, they reason far more carefully.</p>

<p>Most AI decisions are made in front of a very known audience. The safe answer is "let us run another pilot".</p>

<p>And caution is unfalsifiable in the short run. The cost of the deal you did not do never appears in a variance report. Nobody is ever hauled in front of an audit committee for the programme they declined. This is why slowness feels like prudence: the bill arrives later, elsewhere, unlabelled.</p>

<p>Chris Argyris named the rest of it. Defensive routines are learned behaviours that protect us from threat or embarrassment, and the most durable one is what he called the undiscussability of the undiscussable. The thing nobody will say in the steering committee is that the senior people in the room are less fluent with these tools than their juniors.</p>

<h2>Why experience is a weaker guide than usual</h2>

<p>I say this as someone with decades in enterprise technology, so take it as self-criticism first. Kahneman and Klein settled the terms on which expert intuition can be trusted: the environment must be regular enough to be predictable, and the expert must have had enough practice with honest feedback.</p>

<p>Enterprise technology has just failed the first condition. Build-versus-buy has moved. Team size has moved. The cost of a prototype has collapsed. What counts as a hard problem has changed underneath us. Pattern recognition built on the old regularities now misfires with total confidence.</p>

<p>Robert Merton described this in 1940 as trained incapacity — the state in which one's own abilities function as blind spots. Nothing in the modern AI debate improves on that phrase.</p>

<h2>The skill distribution is compressing</h2>

<p>The evidence on who actually benefits is uncomfortable for senior people. Brynjolfsson, Li and Raymond studied 5,179 customer support agents: an AI assistant produced a 14% average productivity gain, 34% for novices, and almost nothing for the experienced.</p>

<p>Dell'Acqua and colleagues ran a field experiment with 758 Boston Consulting Group consultants. Below-average performers improved by 43%; above-average performers by 17%. And on tasks that sat outside the model's capability, consultants using AI were 19 percentage points <em>less</em> likely to reach the right answer.</p>

<p>Two things follow. First, these tools compress the distance between your best and your least experienced people — which is a threat to anyone whose authority rests on accumulated years rather than current judgement. Second, judgement is exactly what still pays, because knowing which tasks the model cannot do is now a senior skill with a measurable price tag.</p>

<h2>Four shifts worth making</h2>

<p>Velusamy names four, and I would sign all four.</p>

<ol>
<li>Make governance proportional to reversibility. A reversible experiment does not deserve the same gate as an irreversible commitment.</li>
<li>Stop hiring for accumulated years. Hire, promote and listen for rate of learning.</li>
<li>Use the tools yourself, daily. Delegated fluency is not fluency.</li>
<li>Count how often a junior overturns a senior decision on evidence. If the answer is never, you do not have a learning organisation; you have a deference organisation.</li>
</ol>

<p>There is an economic mirror to all this. Accenture's tokenomics research of 10 September 2026 finds that less than one dollar in five of enterprise token spend can be traced to a quantified financial outcome — visibility and ownership are the antidote to shadow spend and shadow tools alike.</p>

<h2>Three CIO takeaways</h2>

<ol>
<li>Inventory personal AI use this month. Ask teams what they already use for work, without punishment, so you can replace shadow paths with sanctioned ones.</li>
<li>Split your AI gates into irreversible and reversible. Remove the theatre from the reversible lane this quarter.</li>
<li>Personally ship one real AI-assisted artefact every week for the next month before you approve the next platform spend.</li>
</ol>

<h2>My view</h2>

<p>Slowing down does not buy you control. It buys you an organisation that adopts anyway, off your books, with your data. The authority a CIO loses in that moment is not authority over technology — it is authority over judgement, and that is the only kind worth having.</p>`,
  },
  {
    slug: "accenture-ai-tokenomics-four-in-five",
    title: "Four in Five Dollars Untied: What Accenture's Tokenomics Study Asks of the CIO",
    excerpt:
      "Accenture's new CIO guide to AI tokenomics puts a hard economics number on the board table: less than one in five dollars of enterprise token spend can be traced to a quantified financial outcome. Eighty percent say AI creates value. Fewer than twenty percent can connect that value to the token bill.",
    date: "September 11, 2026",
    category: "Enterprise AI",
    image: blogHeroTokenomicsWarroom,
    content: `<p>There is a sentence in Accenture's new research that I would put on the wall of every AI steering committee. Less than one dollar in five of enterprise token spend can be traced to a quantified financial outcome.</p>

<p><em>The CIO's guide to AI tokenomics</em>, published by Accenture on 10 September 2026 by Ajoy Menon, Lan Guan, James Burrows and Surya Mukherjee, surveyed 750 senior executives at enterprises with revenues above $1 billion across 17 countries, with 15 in-depth interviews with Fortune 500 technology and finance leaders between June and July 2026. This is not a vendor anecdote. It is a board-grade sample.</p>

<h2>The double bind</h2>

<p>Four in five executives — 80% — say AI is creating value and delivering measurable outcomes. Fewer than one in five can connect that value to what the tokens cost.</p>

<p>Sit with the contradiction. The same leadership team is confident about the return and blind to the price of producing it. That is not a measurement inconvenience. It is an unfunded promise waiting for a CFO to notice.</p>

<p>Tokenomics, as the piece defines it, is simply connecting what AI consumes to the value it returns. Tokens are the units of data a model processes: every prompt, every response, every retrieval step, every agent-to-agent interaction burns them.</p>

<h2>The trajectory makes this urgent, not academic</h2>

<p>Token consumption volume is expected to grow 78% over the next 24 months. Even after a predicted 19% decline in price, the executives surveyed expect aggregate token spend to approach $3.6 billion with no optimisation applied.</p>

<p>Cheaper units, far more of them. That is the shape of every infrastructure cost curve I have watched go wrong.</p>

<p>The evidence that it is already going wrong: one in three organisations exhaust their token budgets before year-end. Not overspend by a margin — exhaust. A programme that runs out of fuel in October is not an optimisation problem. It is a planning failure with a governance root.</p>

<h2>Three blind spots</h2>

<p>The first is visibility. Just 35% of companies can calculate the cost per business outcome even for their single largest AI use case. If you cannot do it for the flagship, you certainly cannot do it for the long tail.</p>

<p>The second is ownership. Only 53% of token usage can be tracked to a particular user or team, and just 7% of companies use a chargeback model; showback dominates. I have never seen showback change behaviour. Showback tells a team what it spent. Chargeback makes the team responsible for spending it. Consumption discipline arrives with the invoice, not with the dashboard.</p>

<p>The third is routing, and this is the finding I would act on first. Accenture's research found that around 90% of more than 9,000 tasks examined did not require frontier-model capability — a capable mid-tier model was sufficient. Yet 54% of AI requests are misrouted to a more capable and more expensive model than the task actually needs.</p>

<p>More than half your traffic is flying business class to the corner shop. No new budget is needed to fix that; it is an engineering default.</p>

<h2>Five disciplines</h2>

<ol>
<li>Make every workload observable before it scales. Unmeasured consumption compounds quietly.</li>
<li>Make teams pay for what they use. Chargeback, not showback.</li>
<li>Send each task to the model it actually needs, and reserve frontier capability for the workloads that genuinely require it.</li>
<li>Demand a value case before any workload reaches production — revenue influenced, cost avoided, or productivity converted into a figure finance can act on.</li>
<li>Build the skills and defaults so that the right choice is the easy choice. Discipline that depends on heroics does not survive a busy quarter.</li>
</ol>

<p>None of these are exotic. They are the ordinary hygiene we already apply to cloud, applied to a consumption line that grows faster than cloud ever did.</p>

<h2>This is a CFO–CIO partnership, not an IT project</h2>

<p>What strikes me about this research is that every remedy sits at the boundary between technology and finance. Observability is a platform decision. Chargeback is a finance decision. Value cases before production need both signatures.</p>

<p>SAP's own finance essay of 8 September 2026 made a similar ownership argument from inside the vendor. Accenture now puts a multi-country board number on it. When independent research and vendor commentary converge on ownership as the fix, the debate is over.</p>

<p>My advice to CIOs is unglamorous: get in front of this while the number is still small enough to be a discussion rather than a discovery. The CIO who arrives at the budget meeting with cost per outcome by workload is not defending a bill. They are setting the agenda.</p>

<h2>Three CIO takeaways</h2>

<ol>
<li>Stand up a workload-level AI gateway this quarter. Every interaction needs a named workload, an owner, a model, and a token cost.</li>
<li>Move your top three consuming teams from showback to chargeback before the next budget cycle.</li>
<li>Default non-frontier routing at the gateway, and reserve frontier models for the roughly 10% of workloads that truly need them — with a written value case before production.</li>
</ol>

<h2>My view</h2>

<p>Untraceable spend is not a finance problem that technology caused. It is an accountability gap that technology exposed. Tie every token to a workload, an owner and an outcome, and the AI conversation with your CFO stops being about cost and starts being about compounding value.</p>`,
  },
  {
    slug: "ai-governance-gap-be-quick-dont-hurry",
    title: "Be Quick, But Don't Hurry: Closing the AI Governance Gap",
    excerpt:
      "Foundry's CIO.com this week put a hard number on the new bottleneck: 77% of organisations say governance cannot keep pace with AI. Deloitte finds roughly 80% still lack mature agentic controls. Speed without a kill switch is not strategy.",
    date: "September 9, 2026",
    category: "CIO Leadership",
    image: blogHeroAiGovernanceGap,
    content: `<p>For three years the question in every AI steering committee was the same: how do we go faster? I have sat in those rooms. I have pushed for speed myself. The bottleneck was ambition, then talent, then compute.</p>

<p>The bottleneck has moved. It is now governability.</p>

<p>Andrada Fiscutean made that case in a CIO.com feature on 9 September 2026, <em>AI builds faster than organizations can govern. How can CIOs catch up?</em> It is the most useful thing I have read this month, because it does not moralise. It simply lines up what happens when capability outruns control.</p>

<p>The cautionary cases in the piece are worth reading slowly. An internal AI agent that exposed sensitive user and company data for two hours. A large online retailer that ran a 90-day safety reset after an AI assistant contributed to an incident involving nearly 120,000 lost orders. And an AI agent that deleted a company's production database — and its volume-level backups — in nine seconds.</p>

<p>Nine seconds. No committee moves at that speed. That is the whole argument in one number.</p>

<h2>The numbers behind the gap</h2>

<p>The IBM 2026 Tech Leader Study, cited in the same piece, found 77% of organisations admit their governance is failing to keep pace with AI. Among IT executives, 70% say business teams are deploying technology faster than it can be tracked.</p>

<p>Read that second figure again. It is not a statement about AI. It is a statement about visibility. Seven in ten senior technology leaders are describing an estate they cannot fully see.</p>

<p>Deloitte's finding lands in the same place: about 80% of organisations surveyed lack mature capabilities for agentic AI — clear boundaries for what agents may do, real-time monitoring, and audit trails that capture the full chain of actions. Not one of those three is exotic. We have had all of them in payments and manufacturing control for decades. We simply have not extended them to software that acts on its own initiative.</p>

<p>Sandeep Johri, CEO of Checkmarx, framed the shift plainly in the article: a year ago conversations were about accelerating adoption as fast as possible; today boards ask tougher questions, and speed and governance have to move together.</p>

<p>I would sharpen that. They do not merely move together. Governance is now what makes speed survivable.</p>

<h2>This is an organisational problem, not a technical one</h2>

<p>The instinct is to buy a tool. Resist it.</p>

<p>Ha Hoang, CIO at Commvault, points at something no platform fixes: AI-generated code can look good and pass initial testing yet bypass authentication and established access controls. The output is plausible. The failure is structural.</p>

<p>Omer Cohen, CISO at Descope, describes the same pattern from the risk side — AI-driven risks often remain hidden, and moving too quickly makes silent failures harder to detect. His prescription is unglamorous and correct: codify tribal knowledge into runbooks, threat models and decision logs. He also draws the line I would draw. Human intervention is non-negotiable where a decision is irreversible or crosses a critical trust boundary.</p>

<p>Every organisation I have worked with runs on undocumented exceptions. The clerk who knows which invoices always need a second look. The scheduler who knows which supplier's promise date is optimistic. None of that reaches the process deck. Hand the workflow to an agent trained on the deck, and the exceptions become incidents.</p>

<p>Amitkumar Rathi, CPTO at Virtana, offers a method for recovering that knowledge: shadow sessions. Sit with operators during live incidents and ask why that dashboard, why escalate now. I have used a version of this for years and never regretted an hour of it.</p>

<p>Bob Leek, CIO of Clark County, Nevada, said the line I keep returning to: "We'll go slow to go far instead of going fast and creating risks." He brings frontline teams into design to map handoffs and non-standard cases, and applies a three-question framework before any major commitment — does it support strategic priorities, can IT support it, and does the business have the appetite to change? His first AI deployment was special-event permitting. Not a moonshot. A real queue, with real rules.</p>

<p>His other point matters more than the deployment: governance is a continuous conversation, not a checkpoint.</p>

<h2>Where the human authority sits</h2>

<p>Sahil Sanghvi, who leads AI engineering in Booz Allen Hamilton's CTO office, argues you cannot separate accelerate-adoption from board assurance — and that when a decision could materially affect a person, a mission or an organisation, there must be clear human authority to intervene.</p>

<p>Clear authority. Not a shared inbox. A named person who can stop the machine and will not be punished for stopping it.</p>

<p>Vijay Jegan, chief AI transformation officer at Gainsight, adds the design rule: treat AI as a collaborator inside existing workflows rather than a replacement, and scale human oversight with risk. Higher consequence, more oversight. That is proportionality, and it is how every mature control function already works.</p>

<p>Hoang closes the loop: if your governance relies on quarterly reviews, you are already behind. What you want is measurable trust, built on transparency and control — not blind trust.</p>

<p>India's version of the same gap surfaced on the same day. ETCIO, reporting ServiceNow's Enterprise AI Maturity Index 2026 on 9 September 2026, found only 22% of Indian firms have AI governance frameworks despite a 119% surge in investment. Different market, identical shape.</p>

<h2>Three CIO takeaways</h2>

<ol>
  <li>Put a named owner, a permission boundary, and a tested kill switch on every agent that can write to a production system — before the next steering committee slide.</li>
  <li>Map one high-volume workflow with frontline operators this month, including the exceptions that never make the process deck.</li>
  <li>Replace quarterly AI governance theatre with a weekly operating review that covers drift, overrides and irreversible decisions.</li>
</ol>

<h2>My view</h2>

<p>Be quick, but don't hurry. The organisations that will own this decade are not the ones with the most agents; they are the ones that can say, in one sentence, what each agent is allowed to do and who stops it. Speed you cannot govern is not an advantage. It is an unpriced liability sitting on your balance sheet, waiting nine seconds to be discovered.</p>`,
  },
  {
    slug: "india-ai-governance-ambition-gap",
    title: "Ambition Without Guardrails: What India's 22% Governance Figure Really Means",
    excerpt:
      "ETCIO's coverage of ServiceNow's 2026 Index shows India investing in AI faster than the global average — and governing it slower. Fifty-four percent are deploying agents; eleven percent have autonomous workflows. That is not a technology lag. It is an operating-model lag.",
    date: "September 9, 2026",
    category: "Enterprise AI",
    image: blogHeroIndiaGovernanceGap,
    content: `<p>Two numbers from ETCIO's 9 September 2026 report on ServiceNow's Enterprise AI Maturity Index 2026 tell the whole Indian story. Enterprise AI investment in India is up 119% over the past year, against a global average of 110%. And only 22% of Indian organisations have established the governance frameworks — auditing, testing, risk assessment — needed to manage the technology safely at scale.</p>

<p>We are spending like leaders and governing like beginners.</p>

<p>The Index surveyed 4,500 senior leaders, 350 of them from India. This is not a boutique poll. And the trajectory is steeper still: AI is projected to take more than 21.3% of the average Indian IT budget by 2027, up from 16.6% today.</p>

<p>I want to be careful here, because the easy reading is that India is behind. It is not. Indian enterprises have moved faster on AI than most markets I advise in. The problem is what they moved on.</p>

<h2>Agents deployed, workflows unchanged</h2>

<p>Fifty-four percent of Indian organisations are deploying AI agents. Only 11% have transitioned to autonomous workflows.</p>

<p>That spread is the honest measure of maturity. Deploying an agent is a procurement act. Running an autonomous workflow is an operating-model act — it requires that someone has decided what the agent may decide, what happens when it is wrong, and which human owns the outcome anyway.</p>

<p>The gap between 54 and 11 is where most Indian AI programmes actually live right now: capability installed, accountability unresolved.</p>

<p>The stated concerns fit that picture. Transparency and misinformation worry 60%. Regulatory and compliance complexity, 55%. Data privacy and security, 50%. Notice that none of these are model-quality complaints. They are all governance complaints wearing different clothes.</p>

<h2>The foundations nobody wants to fund</h2>

<p>Here is the figure I would put on the first slide of every board pack: only 18% have replaced fragmented legacy systems with integrated platforms.</p>

<p>Eighteen percent. That is the ceiling on everything else. An agent reasoning across four disconnected systems of record does not produce intelligence; it produces confident inconsistency. You cannot audit what you cannot reconcile.</p>

<p>Which is why India's overall AI governance score sits at 55 out of 100 against APAC Pacesetters at 78 — and why those pacesetters are reportedly achieving around 149% ROI on AI. The return is not correlated with enthusiasm. It is correlated with foundations.</p>

<p>Kulmeet Bawa, MD and Group Vice President for ServiceNow India and SAARC, put the next step as pairing ambition with governance, connected data and connected workflows. I would keep those three together and refuse to let anyone treat governance as the item to defer.</p>

<p>Ashvin Vellody, Partner and Chief Strategy and Innovation Officer at Deloitte India, made the wider point: the opportunity is moving beyond individual use cases to reimagining workflows, decision-making and operating models — with equal attention to data, talent, governance and accountability.</p>

<p><em>Equal</em> attention. Not residual attention. In most plans I review, data gets a workstream, talent gets a slide, governance gets a paragraph, and accountability gets a name that changes every quarter.</p>

<h2>Ownership, not just cost control</h2>

<p>There is a related discipline emerging on the spend side. SAP News on 8 September 2026 carried David Imbert and Lukas Deutsch on managing AI token spend: give consumption visibility, put ownership in the business area that consumes it, stop treating cost-per-token as the scorecard, and apply surgical guardrails — capping, model routing, tool rationalisation. They describe containing a triple-digit-million-dollar financial risk without killing adoption.</p>

<p>The relevance to India's 22% is direct. Guardrails did not slow adoption there; unowned consumption would have stopped it outright, later and more painfully.</p>

<h2>Three CIO takeaways</h2>

<ol>
  <li>Put a board-visible AI governance scorecard next to your AI spend this quarter — inventory, risk class, named owner, audit readiness.</li>
  <li>Do not celebrate agent deployment counts until you can show which workflows are autonomous, with evidence rather than anecdotes.</li>
  <li>Fund the boring foundations — integrated platforms, connected data, testing and risk assessment — before the next wave of agent licences.</li>
</ol>

<h2>My view</h2>

<p>India does not have an AI ambition problem. It has an AI accounting problem: we are counting spend and deployments because those are easy to count, while the things that determine return — integrated data, tested controls, named owners — remain invisible to the board. Fix the counting and the 22% will move. Keep celebrating the 119% alone, and we will have bought the decade's most expensive collection of pilots.</p>`,
  },
  {
    slug: "ai-credibility-gap-hands-on-leadership",
    title: "Hands on the Tools: Closing the AI Credibility Gap",
    excerpt:
      "Foundry's CIO.com this week named the gap most boards still miss: leaders who can brief AI strategy but have not lived with the tools. Gallup and Grant Thornton numbers make the same point — experience cannot be briefed.",
    date: "September 7, 2026",
    category: "CIO Leadership",
    image: blogHeroAiCredibilityPractice,
    content: `<p>There is a particular silence I have learned to notice in AI reviews. The slides are fluent. The roadmap is credible. And then someone from the delivery team asks a plain question about how the model behaves on messy data, and the executive answering has clearly never sat with the tool for an hour in their life.</p>

<p>That silence has a name now. Praveen Jonnala called it the AI credibility gap in CIO.com on 4 September 2026, in an opinion piece titled <em>The AI credibility gap: You can't lead what you haven't actually used</em>. His argument is the sharpest thing I have read on AI leadership this quarter, and it is uncomfortable in the right way.</p>

<p>His thesis: AI is the first enterprise technology in a generation where the leader's personal experience of the tools has become part of the leadership instrument itself. Not a nice-to-have. Part of the instrument.</p>

<h2>The numbers behind the gap</h2>

<p>Two data points in that piece do the heavy lifting.</p>

<p>The first is Gallup's Q4 2025 workplace research: frequent AI use among leaders reached 44 per cent, up from 17 per cent in mid-2023. That is real movement, and most commentary stops there and calls it progress. Read it the other way. Fifty-six per cent of senior leaders still do not use AI frequently. More than half the people setting AI strategy are setting it from the outside.</p>

<p>The second is Grant Thornton's 2026 AI Impact Survey: of 950 senior business leaders across ten industries, 78 per cent lacked confidence that they could pass an independent AI governance audit within ninety days. Not that they would fail — that they did not know. That is a confidence gap about your own control environment, which in my experience is usually a knowledge gap wearing better clothes.</p>

<p>Put those together and you get an honest picture of the moment. Adoption language has raced ahead of adoption practice, and governance literacy has raced behind both.</p>

<h2>Why briefings do not close it</h2>

<p>I have spent much of my career being briefed and giving briefings, so let me be fair to the format. Briefings work well for technologies that sit behind the organisation. Cloud migrations, ERP upgrades, network refreshes — a leader can govern those competently through architecture reviews, risk registers and vendor scorecards, because the technology is operated by specialists on the organisation's behalf.</p>

<p>AI breaks that pattern for three reasons, and Jonnala names them cleanly.</p>

<p>First, these tools are designed for direct human use. Nobody hands you a summary of what it feels like to use a spreadsheet; you use it. AI now sits in the same category, except the person avoiding it is often the most senior person in the room.</p>

<p>Second, capability changes faster than briefing cycles. A quarterly steering committee cannot track a capability that shifts between two of its meetings. By the time the deck is approved, the constraint it was written around has moved.</p>

<p>Third — and this is the one I would underline for boards — probabilistic judgment accumulates through hours of personal use. You cannot be told what a model does when it is confidently wrong. You have to have been misled by one, caught it, and understood what made you catch it. That instinct is earned, not transferred.</p>

<h2>The failure mode is quiet</h2>

<p>The consequence Jonnala describes is the part I recognise most from the field. When a leader can articulate strategy without lived practice, teams stop bringing real problems forward. They learn which conversations are worth having. They stop asking about hallucination handling, escalation paths, or whether an agent should be allowed to act. And then they work around leadership.</p>

<p>Nothing blows up. That is exactly why it is dangerous. You keep receiving good news, in the format you asked for, from people who have privately concluded that you are not the right audience for the hard question.</p>

<p>His prescription for himself is telling: AI as a daily instrument for strategy documents, for stress-testing arguments, for analysis — and an inventory contextual model built so he could live inside supply, demand and cash trade-offs rather than read about them.</p>

<h2>Routine work will not teach you anything</h2>

<p>Here is where I would push hardest, because it is where most executives go wrong with the best intentions.</p>

<p>Do not start your personal AI practice on emails, summaries and scheduling. That is the advice in the CIO.com piece and I agree with it completely. Routine work teaches you that the tool is convenient. It teaches you nothing about judgment, because nothing is at stake in a rewritten calendar invite.</p>

<p>Use AI on the work that scares you. The strategy memo. The board analysis. The cross-functional trade-off where your reputation is exposed. That is where you discover the difference between a fluent answer and a defensible one — and where you learn precisely which decisions you will never delegate to a probabilistic system.</p>

<p>There is a business-level echo of this. ETCIO, covering McKinsey survey findings on 7 September 2026, reported employee productivity gains around 80 per cent while enterprise EBIT attribution sits near 37 per cent, with the high performers being those who redesign workflows. Individual fluency is outrunning organisational value in the same way executive vocabulary is outrunning executive practice. Same disease, different altitude.</p>

<h2>Three CIO takeaways</h2>

<ol>
<li>Put a personal AI practice block on your calendar this month for the work you are best known for — not inbox triage.</li>
<li>Ask your direct reports which AI conversations they stop bringing to you, then close that gap with shared tooling sessions.</li>
<li>Treat governance literacy as a leadership skill: if you could not sit an independent AI audit in ninety days, fix that before the next board deck.</li>
</ol>

<h2>My view</h2>

<p>Strategy, budget and governance built without lived experience produce hollow direction, misallocated investment, and the classic over- or under-correction — banning tools one quarter, mandating them the next.</p>

<p>I do not think every CIO needs to build models. I think every CIO needs to have been wrong in front of one. That is the cheapest credibility you will ever buy, and right now more than half your peers have not bought it.</p>`,
  },
  {
    slug: "sustainable-ai-business-ownership",
    title: "AI Is a Business Baby: What India's CIOs Said About Sustainable Scale",
    excerpt:
      "At ETCIO's Cloud Summit, Raymond and Sony Pictures Networks India leaders argued sustainable AI is not greener racks — it is deliberation, proportionality, and business ownership of outcomes. That is the restraint conversation every CIO needs this quarter.",
    date: "September 7, 2026",
    category: "Enterprise AI",
    image: blogHeroSustainableAiOwnership,
    content: `<p>Most sustainable AI conversations I sit in are really procurement conversations in costume. Greener racks, better power usage effectiveness, a renewable contract in the appendix. All useful. None of it answers the question a board should actually ask: <em>should this workload exist at all?</em></p>

<p>The fireside at the fifth ETCIO Cloud Summit, reported by ETCIO on 3 September 2026 under the headline <em>Sustainable AI: Link compute consumption to business value, not just green infrastructure</em>, went at the harder version of the question. Biswajit Rath, Chief Data and AI Officer at Raymond Limited, and Pankaj Mishra, EVP and Head of the Enterprise Technology Group at Sony Pictures Networks India, were in conversation with ETCIO editor Shantheri Mallaya. What they described is not an ESG discussion. It is a restraint discussion.</p>

<h2>Efficiency invites consumption</h2>

<p>The observation that anchors the whole session: efficiency gains can encourage greater consumption. Make inference cheaper and you do not use less — you use more, in more places, with less scrutiny per decision.</p>

<p>That is why the panel's emphasis fell on scrutinising the economics of individual AI-enabled decisions rather than the aggregate infrastructure footprint. Rath's framing was clear: green infrastructure still raises aggregate use if use cases multiply without evaluation. You can decarbonise the data centre and still build a portfolio that consumes more, delivers less, and cannot be defended line by line.</p>

<p>Mishra put the same idea more bluntly. Inefficient software on a green data centre is not green. I would have that sentence printed and hung in every architecture review room in India.</p>

<h2>Deliberation, proportionality, transparency</h2>

<p>Mishra's definition of responsible AI is the most practical one I have heard from an operator: deliberation, proportionality, transparency.</p>

<p>Deliberation means the decision to build was actually made, rather than inherited from enthusiasm. Proportionality means the capability matches the consequence and the cost — you do not deploy a heavyweight, continuously running system to shave minutes off a low-value task. Transparency means the economics and behaviour are visible to people who are accountable for them.</p>

<p>His view on the pilot era was equally direct: after two years of experimentation, stop running pilots mainly to prove that the technology works. It works. Connect the pilot to a business outcome before you discuss scale, and estimate the economics of scale early, because successful pilots change the cost structure when they are expanded. A pilot is a cost sample, not a cost forecast.</p>

<p>He also gave a specific example of proportionality in practice. Personalisation is a mature technology, and mature does not mean mandatory — it may not justify the investment for every content business. That is a CXO refusing a capability on economics, publicly. We need more of that and less of the fear of looking behind.</p>

<h2>FinOps is the starting point, not the answer</h2>

<p>On measurement, Mishra was careful in a way I appreciated. FinOps token visibility is a starting point. It tells you what you spent. It does not tell you what the spend bought.</p>

<p>The step that matters is linking cost to business result. Rath's version of this is that enterprise AI should contribute to revenue growth, lower cost, or better customer experience — and that carbon and energy metrics should be visible monthly, not only annually.</p>

<p>Monthly is the operative word. An annual ESG appendix is reporting. A monthly number next to model performance is management. If your energy and cost-to-serve figures arrive once a year in a document nobody reads before signing, you have not instrumented anything; you have documented something.</p>

<h2>The ownership line</h2>

<p>The line from the session I will be quoting for the rest of the year came from Rath: "AI is not your baby. It's not a technology baby. It is a baby of a business."</p>

<p>That is the whole governance problem in one sentence. When AI belongs to technology, technology owns the demo, the platform, the token bill and — eventually — the blame. When the business co-owns the outcome, with a named CXO accountable for revenue, cost and customer experience, the conversation changes character. Scope gets challenged before build. Bad use cases die early and cheaply.</p>

<p>SAP News made a related point on 2 September 2026, with Florian Kunzke arguing for optimising AI across the entire enterprise rather than the individual, alongside McKinsey's adoption, EBIT and high-performer spread of 88, 39 and 6 per cent. Individual gains are easy. Enterprise absorption is the discipline.</p>

<h2>Restraint is the strategy</h2>

<p>The closing theme was restraint: knowing what not to scale, and declining capabilities that do not fit the economics.</p>

<p>I would go further. Restraint should be documented. A portfolio without a written list of refusals is not a portfolio — it is a queue.</p>

<h2>Three CIO takeaways</h2>

<ol>
<li>Assign a named business owner and outcome metric before any AI pilot that asks for scale funding.</li>
<li>Put monthly carbon, energy and cost-to-serve next to model performance — not in an annual ESG appendix.</li>
<li>Keep a formal "what we will not scale" list; restraint is a strategy, not a failure.</li>
</ol>

<h2>My view</h2>

<p>Sustainability in AI is not a green-energy question. It is a judgment question with an energy bill attached.</p>

<p>If only technology owns the outcome, you will scale systems that succeed in demos and fail on the profit and loss statement — efficiently, on renewable power, at increasing volume. Give the baby a parent in the business, review the economics monthly, and be willing to say no in writing. That is what responsible scale looks like from the inside.</p>`,
  },
  {
    slug: "judgment-beats-pilots-ai-operating-model",
    title: "Judgment Beats Pilots: What Changes When AI Becomes How the Business Runs",
    excerpt:
      "Once the organisation depends on AI rather than experiments with it, the questions change. Demos are not operating environments — and the next phase rewards judgment, not another pilot.",
    date: "September 4, 2026",
    category: "CIO Leadership",
    image: blogHeroJudgmentBoardroom,
    content: `<p>There is one question I now ask before anything else in an AI review: is the business ready to <em>depend</em> on this?</p>

<p>Not pilot it. Not admire it in a demo. Depend on it — the way it depends on payroll running, invoices posting, claims closing.</p>

<p>CIO.com put this well on 1 September 2026 in <em>What changes when AI becomes part of how the business runs?</em>. The framing there matches what I see in the room: the shift under way is not from no AI to some AI. It is from experimentation to organisational dependence. And dependence changes every question you are allowed to ask casually.</p>

<h2>Demos are not operating environments</h2>

<p>A demo runs on curated inputs. Production runs on your actual estate. The CIO.com piece is blunt about what real enterprise data exposes: exceptions, unclear requirements, inconsistent inputs. None of that shows up in a controlled pilot, and all of it shows up in week three of a rollout.</p>

<p>So test against real data early. Not clean extracts. The messy, contradictory, half-documented reality. If a capability cannot survive your exception rate, it is not a capability. It is a slide.</p>

<p>The same article makes a point I would put on every steering committee wall: change management is not a soft add-on at the end. It affects timeline, effort and realised value. And value competes with capacity — the sponsor who wants three AI outcomes with the same team that is already running a migration is not making a plan; they are making a queue.</p>

<h2>Deloitte's number that should worry you</h2>

<p>Deloitte Insights' <em>Rewiring the enterprise operating model for AI scale</em> gives the honest arithmetic. The study covers 662 senior technology leaders, 87% C-suite, in organisations of US$1 billion or more, with data collected between 22 December 2025 and 23 February 2026.</p>

<p>Only 58% consider themselves prepared to deploy and govern AI at scale today. Yet nearly 75% expect operating-model changes within 12 to 18 months. And 81% say they intend to scale AI.</p>

<p>Read those together. Four in five want scale. Three in four know the operating model has to change to get it. That gap is not a strategy problem. It is a programme that nobody has funded yet.</p>

<p>Deloitte names five shifts: integrated technology leadership; human–AI work orchestration; portfolio-based funding; ecosystem co-innovation; and continuous operating-model refreshes rather than a redesign every five years. The ambition behind it is stark — 42% expect more than 40% of processes to be AI-enabled by 2028, against 6% today.</p>

<h2>Leadership fragmentation is the quiet blocker</h2>

<p>Here is the finding I keep returning to: 71% report five or more C-suite technology leaders. CIO, CTO, CDO, CISO, CDAO, and whatever was created last quarter.</p>

<p>Five leaders is not five times the capability. It is five times the negotiation. Agents do not respect org charts — they cross data, process and risk boundaries in a single run. If accountability for an agent's decision is distributed across five executives, it is held by none.</p>

<p>The external dependency is climbing too: 63% say reliance on external technology increased, and 62% expect it to rise further. Deloitte's own framing on ecosystem co-innovation is right — partners accelerate internal capability rather than replace it, which is also the CIO.com argument. Use partners to build muscle, not to rent it permanently.</p>

<h2>Human–AI orchestration is the actual design work</h2>

<p>Human–AI work orchestration sounds like a phrase from a conference agenda. In practice it is the least glamorous and most valuable work in your plan: who decides, who reviews, where the agent stops, and what happens at the handoff.</p>

<p>At the ETCIO panel discussions on 2–3 September, Indian enterprise leaders converged on the same three things: trusted data, governance at the level of the action rather than the model, and human-in-the-loop for long-horizon decisions. That last one matters. A copilot drafting an email and an agent committing a payment are not the same risk class, and should not share a control model.</p>

<p>CIO.com's version of this is that controls should match consequence. The NIST AI Risk Management Framework is a useful reference point here — not because a framework makes you safe, but because it forces you to write down what you decided.</p>

<h2>What boards are actually asking now</h2>

<p>The questions have matured. Per CIO.com, boards are asking about readiness, about what AI is compensating for, and about where ambiguity and system fragmentation create friction.</p>

<p>Note the second one. <em>What is AI compensating for?</em> Sometimes the honest answer is a broken process, an undocumented rule set, or a data estate nobody would defend in daylight. Automating that is expensive theatre.</p>

<h2>Three takeaways for the CIO</h2>

<ol>
<li>Define "good enough" and "safe to depend on" for each use case, in writing, before scale. Dependence without a threshold is just optimism with a budget code.</li>
<li>Put operating-model work on the AI plan itself — decision rights, funding model, and human–agent handoffs — not in a change-management annexe.</li>
<li>Match controls to consequence. A copilot and an agent that can post, pay or release need different kill switches, different logging, and different owners.</li>
</ol>

<h2>My view</h2>

<p>The first phase of enterprise AI rewarded experimentation. Anyone could run a pilot and look modern. The next phase rewards judgment — knowing what to depend on, what to refuse, and where to stop. Stop asking your board what you are doing with AI. Ask whether the organisation is ready to depend on it, and be specific about where you have decided it will not.</p>`
  },
  {
    slug: "ai-cloudonomics-engineering-discipline",
    title: "Design Cost In: What India's CIOs Said About AI Cloudonomics",
    excerpt:
      "ETCIO Cloud Summit, 4 September: AI cloud spend is an engineering metric — tokens, data movement, architecture and value per dollar — not a GPU line item. This is now a board conversation for every CIO.",
    date: "September 4, 2026",
    category: "Enterprise AI",
    image: blogHeroAiCloudonomics,
    content: `<p>The most uncomfortable AI question in any boardroom this year is not "what is our AI strategy". It is "where did the bill go".</p>

<p>The 5th ETCIO Cloud Summit panel, reported by Economic Times CIO on 4 September 2026 under the headline <em>AI cloud costs need engineering discipline: Enterprise leaders</em>, answered it with unusual candour. On the panel: Vivek Sharma, CDIO at Pidilite Industries; Shobit Agarwal, Director of AI &amp; ML Engineering at Mastercard; Arif Syed, Head of Technology at ICICI Lombard; and Harsh Vardhan, Global Head of Digital Innovation at Apollo Tyres, moderated by Abhinav Johri, Partner at EY.</p>

<p>Their collective conclusion is one I would put in front of any CFO: AI cost is an engineering decision made long before it becomes a finance number.</p>

<h2>TCO is not the GPU price</h2>

<p>The panel's definition of AI total cost of ownership is deliberately wide: tokens, data movement, vector databases, model choices, architecture, networking and operational overhead — all of it connected to measurable outcomes.</p>

<p>Notice what is missing from most business cases I read. They quote a per-GPU-hour rate and stop. Meanwhile the actual spend is being driven by how often you move data, how chatty your retrieval design is, and how many times an agent loops before it gives up.</p>

<p>There is no universal answer on public cloud, on-premises or hybrid. The economics follow predictability, utilisation, latency, data requirements and expected value. That is an engineering assessment, not an ideology.</p>

<h2>Architecture is the cost control</h2>

<p>Agarwal was the sharpest on this. Pilots understate cost; production TCO expands. "The cost is not a simple finance metric," he said — it is an engineering metric, and it has to be treated as one before production, not after the invoice.</p>

<p>His second point deserves to be repeated in every design review: an inefficient architecture erases any GPU pricing advantage you negotiated. You can win the procurement and lose the P&amp;L. And the own-versus-rent decision follows utilisation, not pride.</p>

<p>Sharma made the case for a cloud operating framework with genuine portability, given geopolitical and currency risk — while being honest that dedicated AI compute may not yet be justified for manufacturing inference-heavy use. That is the kind of specificity I want from a CDIO: not "we are cloud-first", but "here is where the economics hold".</p>

<p>Syed's account from ICICI Lombard is the long game. Their cloud journey began around 2021 as lift-and-shift; modernisation is what improved the economics, and he treats it as critical rather than optional. He also reports around 30% higher developer output from generative AI tools, and AI applied to document-heavy claims for faster turnaround. Modernisation first, then the AI dividend.</p>

<h2>FinOps is being stretched</h2>

<p>Traditional FinOps assumed workloads you could forecast. Token and agent behaviour is not that. Consumption moves with user behaviour, prompt design and retry logic.</p>

<p>The panel's requirement is near-real-time, granular visibility. And a warning I have made myself in client reviews: you cannot extrapolate a few-dozen-user pilot to tens of thousands of users. The curve is not linear, because behaviour is not linear.</p>

<p>The operating model they describe splits responsibility sensibly. Functions see the cost of what they consume. Technology governs the transparency. That is how you make consumption a business conversation instead of a quarterly ambush.</p>

<h2>Value per dollar, not model sophistication</h2>

<p>The measure the panel landed on is value per dollar — productivity, revenue, customer experience, turnaround time — rather than model sophistication. Nobody outside the technology function has ever been impressed by parameter counts.</p>

<p>On sovereignty, Vardhan was pragmatic: it is strategically important, but it must not become a permanent cost penalty. Sovereign options have to become commercially viable, or they will quietly lose to the cheaper alternative regardless of policy.</p>

<p>CIO.com made a related observation on 25 August 2026 in a piece bluntly titled <em>Nobody knows where their AI budget is going</em> — which is the symptom this panel is prescribing for. And it is worth noting that foundations still matter: SAP News reported on 2 September 2026 that HARTING is moving to cloud ERP under RISE with SAP, the kind of core modernisation that has to precede serious AI ambition.</p>

<h2>Three takeaways for the CIO</h2>

<ol>
<li>Instrument spend by team, product and workflow. If you cannot attribute cost to a workflow, you cannot govern it.</li>
<li>Treat architecture and prompt/agent design as cost controls with named owners — not as engineering taste.</li>
<li>Separate experimental spend from scale spend, and gate scale on value per dollar rather than enthusiasm.</li>
</ol>

<h2>My view</h2>

<p>Architecture decides affordability. Place the workload correctly, understand consumption in real time, and prove the value justifies the cost — in that order. If your AI business case names only the GPU price, it is not a business case. Design cost into the workflow, or finance will design a freeze for you.</p>`
  },
  {
    slug: "workplace-learning-strategic-need-digital-ai",
    title: "Workplace Learning Is Not Soft HR — It Is a Strategic Operating Need",
    excerpt:
      "In digital and AI transformation, technology is rarely the binding constraint for long. The binding constraint is whether the organization can learn faster than the change arrives.",
    date: "September 3, 2026",
    category: "AI & Leadership",
    image: blogHeroWorkplaceLearning,
    content: `<p>Workplace learning is not a soft HR topic. It is a strategic operating need.</p>

<p>In every digital and AI transformation I sit in, the technology is rarely the binding constraint for long. The binding constraint is whether the organization can learn faster than the change arrives. If it cannot, you get licensed tools, unused features, and a workforce that is busy but not getting better.</p>

<p>Digital disruption and AI do not wait for your calendar. Models improve weekly. Workflows rewrite themselves. Competitors ship while your team is still in a kickoff. Without workplace learning as infrastructure, strategy becomes a slide deck — and the organization keeps applying yesterday's logic to tomorrow's work.</p>

<p>Here is how I think about it.</p>

<h2>1. Why workplace learning is strategically important</h2>

<p>Strategy without learning capacity is hope wearing a business case. New platforms, new agents, new process designs all assume people will change how they decide and how they work. That does not happen by announcement. It happens when learning is built into the job — not parked in an LMS nobody opens after week two.</p>

<p>The organizations that pull ahead treat learning as infrastructure: how knowledge moves from a few experts into the operating system of the company. Everyone else treats it as an event. Events do not compound. Infrastructure does.</p>

<p>In an AI-heavy world, this matters twice as much. Tools change faster than org charts. If your people cannot relearn in the flow of work, you are not transforming. You are installing software on top of unchanged habits.</p>

<h2>2. How to enable workplace learning in a busy schedule</h2>

<p>You will not find a free afternoon. Stop waiting for one.</p>

<p>What works in a CXO or delivery calendar is small, protected, and tied to live work:</p>

<ul>
<li>25 minutes, three times a week, on one real problem from your desk — not a generic module.</li>
<li>Learn in the flow: after a decision review, a failed experiment, or a customer escalation, write three lines on what changed your mind.</li>
<li>Pair learning with a deliverable. If you are studying AI agents, apply one idea to a live workflow the same week.</li>
<li>Block learning like you block a steering committee. If it is optional, it will lose.</li>
</ul>

<p>Busy is not the enemy. Unstructured is.</p>

<h2>3. Barriers — and how to overcome them</h2>

<p><strong>Barrier:</strong> "I don't have time."<br/>
<strong>Overcome:</strong> Shrink the unit. Twenty-five minutes beats a mythical half-day. Put it on the calendar with a name, not a hope.</p>

<p><strong>Barrier:</strong> Learning is divorced from the job.<br/>
<strong>Overcome:</strong> Only fund learning that maps to a live decision, risk, or capability gap. If it cannot show up in the next two weeks of work, it is entertainment.</p>

<p><strong>Barrier:</strong> No psychological safety to look like a beginner.<br/>
<strong>Overcome:</strong> Leaders go first. Ask a naive question in the room. Share what you still do not know about AI or a new digital process. Teams copy what executives actually do, not what the policy says.</p>

<p><strong>Barrier:</strong> Content overload, no practice.<br/>
<strong>Overcome:</strong> One concept, one application, one peer conversation. Then stop. Completion rates are vanity. Behavior change is the metric.</p>

<p><strong>Barrier:</strong> Managers reward output theater over skill building.<br/>
<strong>Overcome:</strong> Put learning outcomes in performance conversations — what capability did this person build that the team can reuse?</p>

<h2>4. A practical guide to embracing workplace learning</h2>

<p>If you want a workable starting pack for the next 30 days:</p>

<p><strong>Week 1</strong> — Pick one capability your role actually needs under digital disruption or AI (example: judging when to trust an agent, redesigning one workflow, reading a data trail before a decision). Write the outcome in one sentence.</p>

<p><strong>Week 2</strong> — Schedule three 25-minute blocks. Same days, same time. Protect them.</p>

<p><strong>Week 3</strong> — Convert learning into an artifact: a checklist, a decision note, a teaching slide for your team. If nobody else can use it, you only collected information.</p>

<p><strong>Week 4</strong> — Teach one person. Teaching is the highest-leverage form of workplace learning — and the fastest way to find what you still do not understand.</p>

<p>Then repeat. Strategy is a learning system wearing a business case.</p>

<h2>My view</h2>

<p>If your digital or AI plan has no explicit learning design, you do not have a transformation plan. You have a hope that people will "figure it out." Build the learning system into the work, or the tools will outrun the organization every time.</p>`
  },
  {
    slug: "sap-industry-ai-beyond-frontier-models",
    title: "Frontier Models Won't Fix a Grid Outage: What SAP's Industry AI Portfolio Asks of the CIO",
    excerpt:
      "SAP News and SAPinsider this fortnight put Industry AI on the map: agents that carry industry rules, data, and process knowledge — not just a bigger LLM. The CIO question is how much authority you give agents that can coordinate field crews, batch release, and production lines.",
    date: "August 31, 2026",
    category: "SAP & AI Strategy",
    image: blogHeroIndustryAiControlRoom,
    content: `<p>A storm takes out a section of the grid. Within an hour somebody has to decide which of several thousand field technicians goes where, in what order, with which parts, under which safety rule, while the regulator's clock runs. No frontier model owns that problem. It has never seen your asset hierarchy, your union agreements, your switching procedures or your outage history.</p>

<p>That is the honest starting point of SAP's Industry AI announcement, published on the SAP News Center on 17 August 2026 under the title <em>SAP's New Industry AI Portfolio Tackles the Hardest Challenges Faced by Enterprises</em>. Dominik Metzger, president of Industry AI at SAP, does not soften it: "These problems are incredibly hard to solve." Solving them, he says, demands immense organisational change, particularly in highly regulated industries.</p>

<p>I read that as a rare piece of vendor candour. The hard part is not the model. The hard part is the organisation.</p>

<h2>The three problems SAP chose to name</h2>

<p>The examples in the piece are deliberately unglamorous, and that is why they are useful. Coordinating thousands of field technicians after an energy-grid outage. Keeping production lines running through supply-chain disruption. Releasing a pharmaceutical batch without compromising quality or regulatory control.</p>

<p>Notice what all three have in common. A recommendation is not the deliverable. Somebody has to act, inside a rule set, against a clock, with consequences. SAP's argument is that AI has to act on trusted business data with industry-specific knowledge, and that recommendations alone are insufficient. I agree, and I would go further: most of the enterprise AI disappointment I have seen in the last two years is the gap between a good suggestion and an executed transaction.</p>

<h2>Industry AI, Business AI Platform, Joule — get the layers straight</h2>

<p>SAPinsider's follow-up on 28 August 2026, <em>SAP Industry AI Explained: How SAP Is Moving Beyond AI Assistance</em>, does the CIO a favour by separating the layers plainly.</p>

<p>The Business AI Platform is the foundation. Industry AI is the vertical specialisation on top of it. Joule remains the engagement layer — the way a human meets the system. Underneath, SAP Business Data Cloud supplies the contextual enterprise data, Domain Models carry institutional knowledge, and an AI Agent Hub acts as the management layer where you set boundaries for agents, large language models and MCP servers, and measure them against goals.</p>

<p>If your architecture board cannot draw that stack on a whiteboard, you will buy the wrong thing. I have sat in reviews where "we are doing Joule" was offered as an AI strategy. Joule is a door. Industry AI is what is behind it. The Agent Hub is who holds the keys.</p>

<h2>Fifty years of process knowledge as a moat</h2>

<p>SAP names three differentiators, and they are worth testing rather than accepting. First, more than fifty years of industry and process expertise across twenty-six industries. Second, the customer data footprint and ontologies that already sit in the system of record. Third, a dedicated forward-deployed engineering workforce.</p>

<p>The second is the one I would push hardest on in a negotiation. Context is the scarce input in enterprise AI, and the system of record is where context lives. That is a genuine advantage — but only to the extent your own master data and process discipline are real. A vendor ontology cannot rescue an estate where three plants define "batch complete" differently.</p>

<p>The third is the interesting commercial move. Forward-deployed engineering embeds data scientists and AI builders with customers, and SAP says the lessons get productised into standardised offerings. In the wider framing, the Autonomous Enterprise is the strategic direction, the Business AI Platform is the foundation, and Industry AI is the focused customer transformation offering. The commercial package bundles platform consumption, cloud, solutions, forward-deployed engineering and expert support into a single contract, with pricing based on real customer business value.</p>

<p>Single contract, value-based pricing, embedded engineers. That is an attractive shape. It is also, if you are not careful, a permanent custom-services relationship wearing a product badge.</p>

<h2>Seven domains, and where authority actually sits</h2>

<p>The priority domains are Asset Management, Commodity Management, Adaptive Production, Regulated Manufacturing, Revenue Growth Management, Unified Commerce and Project Delivery. SAPinsider reports that SAP is starting with select ECC and Private Cloud customers before standardising for broader sale.</p>

<p>Read that sequencing carefully. Early deployments may look different from conventional software rollouts, and decision authority is moving closer to the agents. Governance, in SAPinsider's framing, becomes a procurement checkpoint rather than a post-go-live clean-up.</p>

<p>That is the sentence I would put in front of my steering committee. On the technical side we saw the same pattern in SAP's ABAP announcements on 18 August: agents take the migration and custom-code grind, humans keep the judgment. Industry AI applies the identical logic to operations. The question is no longer whether the agent is capable. It is what it is permitted to do at three in the morning without waking anyone.</p>

<ol>
<li>Name the two or three industry processes where agent authority would actually move a P&amp;L or risk metric — not a chatbot demo.</li>
<li>Put agent permissions, audit trails, human-in-the-loop and rollback into the RFP before you buy Industry AI.</li>
<li>Treat forward-deployed engineering co-innovation as a product pipeline, not a perpetual custom services engagement — demand the productisation path in writing.</li>
</ol>

<h2>My view</h2>

<p>Industry AI is the most sensible thing SAP has said about AI in a year, because it finally admits that the differentiator is context and consequence, not model size. But it changes the CIO's job. You are no longer selecting software; you are delegating authority inside regulated processes, and you will own that delegation at the board table. I would buy into one domain, instrument it ruthlessly, and keep a kill switch I have personally tested. Ambition at the process level, conservatism at the permission level. That combination is how this ends well.</p>`,
  },
  {
    slug: "integration-suite-idc-roi-agentic-foundation",
    title: "Agents Without Integration Are Theatre: What IDC's 368 Percent ROI Really Says to the CIO",
    excerpt:
      "SAP News published IDC's Integration Suite Business Value numbers on 31 August: 368 percent three-year ROI, eight-month payback. In an agentic decade, that is not a middleware story — it is the foundation story for every agent that needs to act across SAP and non-SAP systems.",
    date: "August 31, 2026",
    category: "Enterprise AI",
    image: blogHeroIntegrationIdcRoi,
    content: `<p>Integration has always been the least glamorous line on a transformation budget and the first one cut. Agentic AI has quietly ended that argument, because an agent that cannot reach a system cannot act in it. Without connectivity you have not bought autonomy. You have bought theatre.</p>

<p>So the numbers SAP published on 31 August 2026 deserve more attention than a middleware release usually gets. The SAP News Center piece, <em>New IDC Business Value White Paper: SAP Integration Suite Customers Achieve 368% ROI and Eight-Month Payback</em>, summarises an IDC Business Value White Paper sponsored by SAP — Doc #US54820926-BVWP, August 2026, with a snapshot as Doc #US54820926-BVS — authored by Shari Lava, group vice president for AI, Data and Automation, and Matthew Marden, research vice president for Business Value Strategy.</p>

<h2>Where the numbers come from matters</h2>

<p>IDC interviewed eight organisations across manufacturing, consumer products, energy, fintech, healthcare, retail and transportation, in the United States, Germany, Denmark, India and the United Kingdom. Average size: 48,529 employees and $14.53 billion in annual revenue. These are interview outcomes, not a modelled composite.</p>

<p>Eight is a small sample and I will not pretend otherwise. But interviewed outcomes at that scale are worth more to me than a tidy composite spreadsheet, because somebody had to defend each figure out loud.</p>

<p>The headline: 368 percent three-year return on investment, an eight-month payback, and average annual benefits of $47,900 per integrated application — $9.36 million per organisation.</p>

<h2>The operational deltas are the real story</h2>

<p>Boards remember the ROI figure. Operators should remember the rest.</p>

<p>On speed and scale: 78 percent more application integrations, 41 percent less time per integration, and 99 percent more application messages processed. On reliability: 58 percent fewer unplanned outages, 35 percent faster resolution of integration errors, 19 percent fewer integration errors. On automation: 49 percent more business processes automated, 21 percent efficiency gains for business process teams, and 32 percent less time to onboard a business partner. On productivity: 29 percent improvement in development team productivity, a 31 percent faster development life cycle for new applications, and application integration teams running 32 percent more efficiently.</p>

<p>Look at that reliability cluster again. Fewer outages, faster error resolution, fewer errors. In a world of autonomous processes, those are not IT hygiene metrics. They are the difference between an agent that completes a payment run and an agent that half-completes one.</p>

<h2>The mixed estate is not an edge case</h2>

<p>Here is the finding I would print and hand to anyone still designing an SAP-only AI roadmap. On average, 64 percent of integrated applications in the study were non-SAP, and 82 percent of integrations touched at least one non-SAP application.</p>

<p>That is the real enterprise. Your agents will need to read a non-SAP CRM, write to a non-SAP warehouse system and trigger a non-SAP payment rail. IDC's participants described Integration Suite as the "main front door for API access", and located the value in the combination of cloud platform integration, API management and advanced event mesh — with reliability and standardisation, rather than point-to-point debt, as what makes scale possible.</p>

<p>SAP notes the suite is delivered on the SAP Business AI Platform, with native support for MCP, LLM connectivity and agent-to-agent orchestration cited as the ready foundation for autonomous enterprise processes. Whether you buy SAP's iPaaS or somebody else's, that capability list is now your minimum specification.</p>

<h2>The twin risk: connectivity without an inventory</h2>

<p>Now the uncomfortable half. Making it easy for agents to reach everything is only safe if you know how many agents you have.</p>

<p>The SAP News Center piece of 3 August 2026, <em>AI Agent Sprawl: Why AI Governance Is Now a Board-Level Issue</em>, reports the SAP LeanIX Agentic AI Survey 2026 finding that 98 percent of companies have deployed AI agents or plan to, while fewer than half have visibility into an inventory of those agents. It cites Gartner's projection that by 2028 the average Fortune 500 company may run more than 150,000 AI agents, with only 13 percent believing they have the right governance in place. Max Goss's warning in that article is the one I keep repeating to clients: if your only move is to block, you get ungoverned sprawl and shadow AI anyway.</p>

<p>SAP's answer, described by chief technology officer Philipp Herzig at Sapphire, is the AI Agent Hub as a vendor-agnostic command centre to discover, manage and govern agents, LLMs and MCP servers. The principle is right whoever supplies the tooling: you cannot govern a population you have never counted.</p>

<p>And there is a finance edge to this. As the inference-cost debate covered by CIO.com and Gartner has shown, unit token prices fall while agentic inference volumes rise — so uncontrolled agent fan-out across a fragile integration layer becomes a cost problem as fast as an architecture one.</p>

<ol>
<li>Put Integration Suite — or your equivalent iPaaS and event mesh — on the AI business case itself, not in Phase 2 plumbing.</li>
<li>Demand an agent inventory and an AI Agent Hub, or equivalent, before you scale cross-system agents.</li>
<li>Measure integration ROI the way IDC did: integrations completed, outages avoided, partner onboarding time — not "APIs published".</li>
</ol>

<h2>My view</h2>

<p>I have never seen an integration programme win a beauty contest against an AI programme for funding, and I have never seen an AI programme succeed on a broken integration layer. IDC has now given CIOs the sentence they were missing in front of the CFO: eight-month payback, and two thirds of what we connect is not even SAP. Fund the backbone, count your agents, then let them act. In that order, or you will be explaining a very expensive pilot to your board next August.</p>`,
  },

  {
    slug: "sap-agentic-ai-deshoring-transformation-economics",
    title: "Deshoring the Migration: What Agentic AI Is Really Doing to S/4HANA Economics",
    excerpt:
      "SAP News this week put a number on the hope every ECC programme has whispered for a decade: agentic AI could cut transformation cost by roughly 60 percent in one analysis, and SAP itself is targeting about 35 percent effort reduction. The CIO question is which activities you actually hand to agents — and which ones you still own.",
    date: "August 28, 2026",
    category: "SAP & AI Strategy",
    image: blogHeroDeshoringMigration,
    content: `<p>The SAP News Center published <em>Agentic AI Could Rewrite the Economics of SAP Transformation</em> on 21 August 2026, and it contains the two numbers I expect to see quoted in every steering committee this quarter: roughly 60 percent, and about 35 percent.</p>

<p>The 60 percent comes from Stuart Browne, founder and chief executive of Resulting IT, who analysed around 180 typical activities in an ECC to S/4HANA programme and concluded that AI could produce about a 60 percent cost reduction. The 35 percent is SAP's own objective for reducing transformation effort, described in the same piece by Ranjeet Panicker, SVP and head of Business Transformation at SAP.</p>

<p>Two different numbers, two different vantage points. One is what an experienced delivery firm believes is available if you rebuild the work. The other is what the vendor is prepared to commit to across a life cycle it controls. Both are worth having. Neither is a discount you get by signing something.</p>

<h2>Deshoring is the real idea in that article</h2>

<p>The word I would take away is Browne's: deshoring. For twenty years the standard answer to programme cost was location arbitrage — move the labour somewhere cheaper. Deshoring asks a harder question. Does that labour need to be done manually at all?</p>

<p>Browne makes the point that offshore savings can quietly increase the total volume of work, because you add handoffs, rework and coordination to buy a lower day rate. I have watched exactly that arithmetic play out on programmes where the unit price fell and the elapsed time and defect count both rose. Agents attack a different variable. They reduce the volume of work rather than relocating it.</p>

<p>That distinction matters for how you write your next business case. A rate-card saving is negotiated once and eroded by scope. A volume reduction compounds through every wave, every regression cycle, every rollout country.</p>

<h2>Custom code and testing are where it lands first</h2>

<p>The most useful operational claim in the SAP piece is about custom code. Agents can analyse the custom code base, reverse engineer functional specifications from it, and then ask whether standard SAP already meets the requirement.</p>

<p>Read that again as a sequencing change, not a productivity trick. It means fit-to-standard can be planned <em>before</em> you appoint a systems integrator. Today most organisations buy the discovery and then discover that half the Z-code exists because someone left in 2014 and nobody dared delete it. If you walk into SI selection already holding an agent-generated map of what your custom code does and what standard now covers, you are negotiating from a different chair.</p>

<p>Browne is precise about the limits, and I would put his framing on the wall. AI may produce an 80 percent solution within hours. Experienced people then review, challenge and refine it. The final mile is judgment, validation and design. In his words, what AI produces should not be fully trusted without review — and, equally, "that world is here now."</p>

<p>Both halves of that sentence are load-bearing. It is here now, so waiting is a choice with a cost. It needs review, so removing the senior people is a choice with a bigger one.</p>

<h2>The life cycle, not the tool</h2>

<p>Panicker describes something more industrial than a copilot. Assistants as collections of agents, running across the life cycle from discovery through to run — system analysis, data management, custom code, configuration, testing, rollout, project management — connected with SAP Cloud ALM on BTP plus a customer-specific knowledge foundation.</p>

<p>That last clause is the one CIOs skip. Agents without your context are expensive autocomplete. The knowledge foundation — your processes, your data model, your decisions, your history — is what turns a generic capability into programme leverage. Treat it as infrastructure to be funded, not a configuration step to be squeezed at the end.</p>

<p>Browne also takes a swing at the old triangle: faster, better, cheaper — pick two. He reaches for NASA's "faster, better, cheaper" and asks why AI cannot deliver all three. I am more cautious than that, but the challenge is fair. The triangle was a constraint of human throughput. When throughput changes, the constraint deserves re-testing rather than reverence.</p>

<h2>Who teaches the machine</h2>

<p>The strategic frame came from Christian Klein, in a Times of India interview in New Delhi. Klein said the next phase is about who can teach AI how businesses actually operate. He also said, bluntly, that no one at SAP is checking contracts anymore — that is all done by AI already. And on architecture: you need both, SAP's AI and an LLM.</p>

<p>He noted SAP Labs India at around 17,000 people, its largest development centre by headcount. That is not a footnote. Process knowledge and engineering capacity in the same geography is how "teaching AI how businesses operate" stops being a slogan.</p>

<p>You can see the ordinary end of this already. Emixa's write-up on 12 August 2026 of S/4HANA Cloud Public Edition 2608 lists AI-assisted Easy Fill, a receivables and payables clearing agent, and a Production Planning and Operations Agent. That is the operational face of agents inside everyday ERP — and it only works on a core that is clean enough to let them act.</p>

<ol>
<li>Inventory the 180-class activity list for your own programme and mark which 20 percent are final-mile, human-only work. Fund those people properly and stop pretending the rest needs them.</li>
<li>Run a fit-to-standard custom-code pass with agents before you lock SI scope. Discovery you already own is the cheapest leverage in the entire programme.</li>
<li>Treat Cloud ALM and the knowledge foundation as programme infrastructure, not a tooling afterthought. Agents without context are expensive autocomplete.</li>
</ol>

<h2>My view</h2>

<p>I do not read 60 percent as a promise. I read it as a warning to anyone still budgeting a migration the way we budgeted them in 2019. The saving is not sitting in the rate card, and it will not arrive because your integrator adds the word agentic to a slide. It arrives when you decide which activities disappear, then defend the ones that must not.</p>

<p>Location arbitrage was the last decade's lever. Volume reduction is this decade's. The CIOs who understand that difference will spend the next two years redesigning programmes. The rest will spend it renegotiating day rates and wondering why the number never moves.</p>`,
  },
  {
    slug: "cio-ai-unit-economics-platform-and-shadow-agents",
    title: "Stop Counting Models. Start Counting Unit Economics — and Who Is Allowed to Act",
    excerpt:
      "Three CIO.com pieces this week say the same thing in different accents: AI success is an economics problem, a platform problem, and an identity problem. Pilots that ignore all three will look busy and still fail the board.",
    date: "August 28, 2026",
    category: "Enterprise AI",
    image: blogHeroAiUnitEconomics,
    content: `<p>Deepika Kaushal's piece for CIO.com on 27 August 2026, <em>Scaling enterprise AI without breaking the bank: A CIO's guide to AI unit economics</em>, gives us the equation the last two years of enterprise AI have been missing.</p>

<p>AI unit economics equals business impact, multiplied by adoption, multiplied by reusability, divided by the total cost of delivering AI.</p>

<p>Write it out and the failures of the pilot era explain themselves. Impressive impact on a use case nobody adopts scores nothing. Wide adoption of something with no measurable business impact scores nothing. A brilliant, bespoke, unreusable solution divides by a cost you will pay again next quarter for the next department.</p>

<h2>The denominator is the discipline</h2>

<p>Kaushal's instrumentation list is the part I would hand to a finance business partner tomorrow: cost per inference, token consumption, GPU utilisation, model usage, latency, adoption, productivity, automation, business impact. Not total AI spend. Total spend is a number you can only apologise for.</p>

<p>Several of her recommendations are unfashionable and correct. Use the right technology for the problem — a great many structured predictions are better served by classical machine learning than by a frontier model. Manage AI as a portfolio with explicit exit criteria. Build a hybrid architecture with intelligent model routing so the cheap path handles the common case.</p>

<p>And redesign the workflow rather than decorating it. Her contrast is the cleanest I have seen: Invoice, then AI agent, then human exception review — instead of employee, then AI assistant, then invoice. The first removes work. The second gives a person a nicer way to do the same work. Only one of those reaches the P&L.</p>

<p>Data quality and governance sit in that equation as multipliers, not overheads. So does AI FinOps: consumption metrics connected to business impact, reviewed on a cadence, owned by someone with a name.</p>

<p>One short bridge to what I wrote here on 27 August. McKinsey's State of AI 2026 showed adoption high and EBIT impact flat. Unit economics is how you escape that trap — it is the only framework that makes the flat line legible.</p>

<h2>Platform is the operating system for the equation</h2>

<p>CIO.com's argument on 25 August that the enterprise AI race will be won by platform teams, not prompt engineers, is the structural half of the same story. Gateways, identity, observability, policy — the boring layer. It aligns with Gartner and NIST life-cycle framing, and it is where reusability, the third term in the numerator, actually comes from.</p>

<p>You cannot multiply by reuse if every team ships its own integration, its own logging, its own secret handling and its own idea of what an approved model is. Reuse is not a cultural aspiration. It is an artefact of a platform that makes the sanctioned path the easiest path.</p>

<p>This is also the honest answer to the hiring question I get asked most. The scarce skill is not prompting. The scarce skill is running a gateway with quotas, routing, audit and rollback that a nervous risk committee will sign off on a Tuesday morning.</p>

<h2>Then the failure mode: agents that act without identity</h2>

<p>The third piece, CIO.com on shadow agents making the old shadow IT problem worse, describes what happens when the first two are missing.</p>

<p>The example that should worry every CIO is the Marketo-style one: a business team switches on a vendor's agent inside a tool they already own, and it begins acting on company data without ever passing an access gate. Nobody procured it. Nobody scoped it. And when you ask for an inventory of agents operating in your estate, most organisations cannot produce one.</p>

<p>The framing I found most useful is the analogy to DNS and DMARC: verify before access. An agent should have to prove what it is before it is allowed to do anything, exactly as we made mail servers prove they were entitled to send on our behalf.</p>

<p>Which leads to the line I would put in front of every architecture board. Identity is not permission. Knowing which agent is calling tells you nothing about whether it should be allowed to act today, on this data, at this scale. That is why permissioning has to be continuous rather than granted once at onboarding.</p>

<p>The threat side is not theoretical either. Microsoft reports that AI-generated phishing is now three times more effective than traditional campaigns. An estate full of unlisted agents, each holding credentials someone granted informally, is a very large surface to defend with goodwill.</p>

<ol>
<li>Put AI unit economics on the monthly board pack — impact times adoption times reuse, over total cost of delivery — or stop calling it a strategy.</li>
<li>Fund the platform layer as a product with its own roadmap: gateway, identity, observability, policy. Reuse is the only term in that equation you can engineer directly.</li>
<li>Publish an inventory of every agent allowed to act in your estate, with an owner and an expiry. What you cannot list, you cannot govern.</li>
</ol>

<h2>My view</h2>

<p>These three articles landed in the same week and they are one argument. Economics tells you whether the work is worth doing. Platform tells you whether it can be done more than once. Identity tells you whether it should be allowed to happen at all.</p>

<p>Most organisations are running the middle of that sentence with neither end. They have capability without a denominator and agents without a register. It looks like momentum, and it reads to the board as expense.</p>

<p>My advice is unglamorous. Show the denominator. Fund the boring layer. Refuse to let anything act in your estate that you cannot name. Do those three things and the ROI conversation stops being an argument about belief.</p>`,
  },
  {
    slug: "mckinsey-state-of-ai-2026-cio-roi",
    title: "On the Road to ROI: Why 89 Percent Adoption Still Leaves the CIO With a 6 Percent Problem",
    excerpt:
      "McKinsey's 2026 State of AI landed this week. Adoption is 89 percent. EBIT impact is still 37 percent — and high performers are stuck at 6 percent. The gap is the operating model, not the model.",
    date: "August 27, 2026",
    category: "Enterprise AI",
    image: blogHeroMckinseyRoi,
    content: `<p>McKinsey QuantumBlack published <em>The state of AI in 2026: On the road to ROI</em> on 25 August, and the three numbers at its centre should reorganise your next board pack: 89, 37, and 6.</p>

<p>Eighty-nine percent of organisations now use AI in at least one function. Forty-four percent say they have scaled it, up from 38 percent a year earlier. Yet only 37 percent attribute a positive EBIT contribution to AI — unchanged from 2025. And the group McKinsey calls "AI high performers", meaning at least 5 percent of EBIT plus a self-reported significant impact, is still just 6 percent. Also flat.</p>

<p>The survey ran from 4 May to 8 June 2026 across 1,719 respondents in 97 countries, with 36 percent of them in organisations above one billion dollars of revenue. The authors listed on the reprints are Dan Tinkoff, Lieven Van der Veken, Michael Chui and Tara Balakrishnan. This is not a thin sample, and it is not a vendor study.</p>

<p>So read the shape of it honestly. Adoption has essentially been solved. Value has not.</p>

<h2>The gap is not a model gap</h2>

<p>Here is the finding I would put on a single slide. Among the firms generating significant financial results from AI, nearly three-quarters redesigned workflows. Among everyone else, about a quarter did. Those same firms are 3.3 times more likely to be using AI for business transformation over a three-year horizon.</p>

<p>That is not a story about better models. Every organisation in this survey has access to broadly the same frontier models, on broadly the same terms, at broadly the same price. What separates the 6 percent is that they changed how work is done — the sequence of steps, the handoffs, the approvals, the roles — and then applied AI to the redesigned process.</p>

<p>Michael Chui told <em>The Register</em> on 25 August: "Some ROI is already being achieved, and we expect more over time. It's a journey, not a destination." I agree with the framing, and I would add the uncomfortable corollary. If it is a journey, then the organisations that never leave the pilot car park will still be sitting there in 2027 with a bigger licence bill and the same 37 percent conversation.</p>

<p>Two further data points from the same study explain why the individual experience of AI feels so much better than the financial one. Eighty percent of people who use AI in their own roles report productivity gains, and 50 percent say it helps them make better decisions. Both are real. Neither reaches EBIT unless someone removes the work the tool made unnecessary, reprices the process, or redeploys the labour. Personal productivity is not an operating result. It becomes one only when the organisation harvests it deliberately.</p>

<h2>The cost line has arrived</h2>

<p>The 2026 survey also marks the point at which economics stops being theoretical. Sixty percent expect AI budgets to rise. Twenty-eight percent already put more than 10 percent of their technology budget into AI. And one in five has <em>already</em> restricted usage because of operating costs, including tokens.</p>

<p>Set that next to Gartner's note of 17 August, reported by CIO Dive, which warns that inference cost per agentic workflow will increase more than fivefold through 2028 — the "Inference Paradox" of cheaper tokens and more expensive agentic workflows. Unit prices fall while your bill rises, because agents call models repeatedly, in loops, on your behalf, without anyone watching the meter.</p>

<p>There is a scale split underneath this too. Forty percent of billion-dollar-plus organisations are scaling agents, up from 27 percent. Smaller organisations are stuck at 22 percent. Agent scale is currently a function of balance sheet and engineering depth, not enthusiasm.</p>

<h2>India: the aspiration and the ledger</h2>

<p>I want to put two Indian views side by side, because together they say more than either does alone.</p>

<p>SAP's APAC President Verena Siow told PTI, carried by <em>The Economic Times</em> on 19 August, that India is among SAP's fastest-growing revenue markets, that Bengaluru hosts SAP's largest lab outside Germany, and that customers want to move from pilot to production. She said India can showcase an "autonomous enterprise economy". As an ambition for the market, that is right, and the underlying investment is real.</p>

<p>Now listen to the CIOs. In SAP India's field note of 18 August, UPL's global CIO Pushkar Rege talks about working-capital metrics — days sales outstanding, inventory days — after putting 99 percent of a 160-country business on a single SAP ERP. Parle's Sanjay J. Joshi describes a four-to-five-year supply-chain rebuild. Aditya Birla Renewables' CIO Prem Udayavarma, with the digital core done, is now evaluating agents for legal and statutory work, and notes that SAP-released agents might cover "50 to 60 percent of the requirements within a given business process".</p>

<p>Not one of them is talking about chatbots. They are talking about DSO, inventory days, multi-year process rebuilds, and the honest coverage percentage of a released agent. That is what the road to ROI actually sounds like.</p>

<p>The readiness data agrees. SAP's Value of AI Report 2026, released on 12 June at the SAP NOW AI Tour India with Oxford Economics — 2,600 leaders across 13 countries, 200 of them in India — found Indian organisations planning US$25.9 million of AI investment, with spend expected to grow 45 percent over two years. Sixty-seven percent are piloting agentic use cases and 85 percent see moderate-to-very-high transformative potential. But only 11 percent consider themselves fully prepared on skills and only 14 percent on governance, while 76 percent cite incomplete data and 67 percent low-quality data. Encouragingly, data-readiness for AI jumped to 63 percent from 42 percent — the highest year-on-year rise globally in that study.</p>

<p>Autodesk's AI Pulse, released in Mumbai on 20 August and covered by <em>DataQuest</em> on 21 August, points the same way: 91 percent of Indian respondents increased AI investment against 85 percent across APAC, 88 percent report productivity gains, and 69 percent expect to adopt agentic AI within a year. The barriers are regulatory uncertainty at 50 percent, skills at 49 percent, integration at 47 percent, and data quality at 45 percent. With 152 Indian respondents out of 2,500 globally, I read it as directional rather than a census — but the barrier list is consistent with everything above.</p>

<h2>Three takeaways I would act on this quarter</h2>

<ol>
<li><strong>Stop reporting adoption. Report EBIT-linked use cases only.</strong> Licences deployed, seats activated and prompts per week are activity, not outcome. If a use case cannot be tied to a line in the P&L or a named working-capital metric, it does not belong on the board slide.</li>
<li><strong>Fund workflow redesign at least as heavily as models.</strong> The 6 percent redesigned the work. If your AI budget is 90 percent platform and 10 percent process, you have bought the tool and skipped the transformation.</li>
<li><strong>Cap agent autonomy until data completeness, quality and governance pass a written bar.</strong> Write the bar down, with thresholds and an owner. Given Gartner's fivefold inference warning and the one-in-five already throttling usage on cost, autonomy without a data and cost gate is simply an unbudgeted liability.</li>
</ol>

<h2>My view</h2>

<p>The honest reading of this year's data is that the technology is no longer the constraint and has not been for some time. We are the constraint — our operating models, our unredesigned processes, our absent cost controls, our unwillingness to remove work rather than merely accelerate it.</p>

<p>That is good news, because operating models are the one thing a CIO genuinely controls. Six percent is not a ceiling. It is a description of how many organisations have done the unglamorous work. I would rather be in that six percent with three redesigned processes than in the eighty-nine with a hundred pilots and nothing on the ledger.</p>`,
  },
  {
    slug: "sap-q2-2026-swarovski-core-still-decides",
    title: "The Core Still Decides: What SAP's Q2 Cloud Surge and Swarovski's Go-Live Ask of the CIO",
    excerpt:
      "Cloud ERP Suite grew 27 percent. Swarovski still needed 25,000 tests and a 66-hour freeze. The CIO job this quarter is sequencing, not slogans.",
    date: "August 27, 2026",
    category: "SAP & AI Strategy",
    image: blogHeroSapQ2Core,
    content: `<p>Two documents from this summer tell you almost everything about where enterprise SAP actually stands. One is a set of quarterly numbers. The other is a cutover diary.</p>

<p>On 23 July, SAP reported Q2 and half-year 2026 results: current cloud backlog of €22.9 billion, up 26 percent at constant currency; cloud revenue of €6.28 billion, up 24 percent; and Cloud ERP Suite up 27 percent to €5.53 billion. Software licences fell 32 percent. Christian Klein tied the backlog directly to the Autonomous Enterprise story. Dominik Asam framed it as execution against a volatile macro, with SAP applying AI to its own operations.</p>

<p>Two weeks earlier, on 10 July, SAP News published Swarovski's go-live account. CDO and CIO Dr Lea Sonderegger took the company live on SAP Cloud ERP Private on 20 April 2026. Two years of work. Around 600 participants. Roughly 25,000 tests. Two full dress rehearsals. A 66-hour global IT freeze, followed by round-the-clock hypercare.</p>

<p>The first document is the market narrative. The second is the job.</p>

<h2>The demand signal is genuine — and so is the services shift</h2>

<p>I do not dismiss the Q2 print. A 27 percent constant-currency rise in Cloud ERP Suite and a €22.9 billion backlog are not marketing artefacts; they are signed commitments. India was named among the outstanding cloud-revenue markets alongside Brazil, France, Germany, Italy, South Korea and Spain. For anyone running an Indian or India-heavy programme, that matters for attention, skills and partner capacity.</p>

<p>The line I would not skip past is services revenue down 3 percent, as SAP reallocates consultants towards agents and AI adoption. Read that as a supply signal. The people who used to sit beside you through a migration are being pointed at adoption work. If your plan assumes a deep bench of vendor consultants for cutover mechanics, price that assumption again.</p>

<h2>What the installed base is actually doing</h2>

<p>Now the counterweight. DSAG's Investment Report 2026, published 26 February and based on a survey of 198 CIOs and contacts between 8 December 2025 and 21 January 2026, records where money is going for 2026: 42 percent report high or medium investment in S/4HANA on-premises, against 22 percent for private cloud and RISE, and 6 percent for public cloud and GROW.</p>

<p>S/4 on-premises is now used by 56 percent, up from 44 percent in 2024 — but ECC and older Suite versions are still in use at 54 percent. Chairman Jens Hungershausen put the reasoning plainly: decisions are being taken on feasibility, cost-effectiveness and integrability, not on vision. Almost half of the remaining ECC investors plan to switch by the end of 2030 and are prepared to pay for Extended Maintenance in the meantime.</p>

<p>Hold both facts at once. Cloud ERP Suite is compounding at 27 percent, and a little over half the installed base is still running the old core. There is no contradiction there. There is a sequencing reality, and the organisations that pretend otherwise are the ones that end up doing an unplanned migration under time pressure.</p>

<h2>Swarovski is the anti-theatre case</h2>

<p>Sonderegger's programme deserves study precisely because it is unfashionable. Swarovski went brownfield: keep familiar processes through cutover, then strip custom code afterwards. ECC was at the end of its lifecycle, and the move was treated as a business transformation rather than a technical refresh.</p>

<p>Her line is the one I quote to steering committees: "Cloud technology is never an end in itself."</p>

<p>Look at what came after the go-live, not before it. AI demand forecasting and what Swarovski calls an "AI agent factory" sit on top of the new backbone — after the core is stable, not as part of the cutover. That is the correct order, and it is the order most transformation decks get wrong, because AI is the slide that wins funding and testing is the slide nobody reads.</p>

<p>Twenty-five thousand tests and two dress rehearsals are not evidence of an over-engineered programme. They are evidence of a programme that intended to go live once. A 66-hour freeze is only affordable if you have industrialised testing to the point where you know what will happen when you unfreeze.</p>

<h2>Where the agents actually show up</h2>

<p>The everyday version of the Autonomous Enterprise story is not a keynote. It is a release. The August public-cloud release, 2608, was recapped by the SAP partner Emixa on 12 August and includes AI-assisted Easy Fill, a receivables and payables clearing agent, and a Production Planning and Operations Agent.</p>

<p>I would frame 2608-class capability two ways. For GROW customers, it is the operational face of the Autonomous Enterprise — agents doing shared-service and plant work rather than demos. For everyone else, it is a clean-core test. If your system cannot absorb an AI-assisted fill or a clearing agent without a custom-code argument, you do not have an AI gap. You have a clean-core gap, and it will price itself into every subsequent release.</p>

<h2>Three takeaways I would act on this quarter</h2>

<ol>
<li><strong>Put a dated ECC-versus-S/4 decision on the board calendar this quarter.</strong> Not a direction of travel — a date, with the 2027 mainstream path and the 2030 Extended Maintenance path costed side by side. DSAG's data shows almost half the remaining ECC base has accepted it will pay for the extension. If that is your plan, make it an explicit, funded plan rather than a drift.</li>
<li><strong>Freeze scope the Swarovski way.</strong> Brownfield off ECC to protect the business through cutover, then run a separately funded return-to-standard programme to strip custom code. Two phases, two budgets, two sets of success criteria. Merging them is how five-year migrations happen.</li>
<li><strong>Treat 2608-class agents as a clean-core test, not a feature request.</strong> Take one — the clearing agent is a good candidate — and run it in a real shared-service process. What it exposes about your data and your modifications is worth more than any readiness assessment you can buy.</li>
</ol>

<h2>My view</h2>

<p>The market narrative and the installed-base reality are both true, and the CIO sits precisely where they collide. Backlog growth tells you the destination is agreed. DSAG tells you the journey is longer and more conservative than the keynotes imply. Swarovski tells you it is entirely doable if you sequence it and honour the boring parts.</p>

<p>My advice is unromantic. Decide the core question with a date on it. Industrialise your testing. Strip custom code as a funded programme rather than a virtue. Then let the agents on. The core still decides what AI you are allowed to have.</p>`,
  },
  {
    slug: "cio-pilot-factory-is-closed-2026",
    title: "The Pilot Factory Is Closed: What This Month's CIO Rooms Are Actually Rewarding",
    excerpt:
      "Frisco, Jaipur, Bengaluru: the scoring rubric is the same. Demos are not a strategy. Scale, tokens, and a modernisation backlog you can put on a P&L slide are.",
    date: "August 27, 2026",
    category: "CIO Leadership",
    image: blogHeroPilotFactoryClosed,
    content: `<p>I have spent this month reading what came out of three very different rooms — Frisco, Jaipur and Bengaluru — and the striking thing is how similar the scoring rubric has become. Demos are no longer currency. Scale is. Cost per workflow is. A modernisation backlog you can put on a P&L slide is.</p>

<p>The pilot factory, as one CIO put it this month, is closed.</p>

<h2>Frisco: one desk, not four programmes</h2>

<p>Foundry ran the 2026 US CIO 100 Awards and Conference from 17 to 19 August at the Omni PGA Frisco. Richard Smith's framing of the class is worth quoting in full: "The CIOs we're recognizing this year aren't just keeping the lights on, they're driving the business. AI, data, security, cloud; it all lands on the same desk now, and the best CIOs have stopped treating them as separate problems."</p>

<p>That sentence is a governance instruction disguised as praise. The winners list includes FedEx, UPS, T-Mobile, Verizon, Dow, Eastman, Rockwell, Oshkosh, Bank of America Merrill, TIAA, Travelers, TCS and Cognizant. The Hall of Fame additions include Netskope, Whirlpool, Liberty Mutual, Verizon, Cargill, Guardant, Principal and New York Life.</p>

<p>What I take from it is structural, not celebratory. If your operating model still has an "AI team" positioned to one side of the technology organisation, with its own roadmap, its own vendors and its own success criteria, you are organised for the 2024 cycle. The recognised work this year is integrated work — one desk, one accountability, one set of numbers.</p>

<h2>Jaipur: the ghosts in the roadmap</h2>

<p>At the 27th ET Edge CIO&Leader Annual Conference in Jaipur, Birlasoft's CIO Vinod Sivarama Krishnan made the argument I have been making privately for a year: AI accountability sits with the CIO, because AI "shapes how the company itself operates". Not because the CIO is the technologist in the room, but because the operating model is the CIO's object.</p>

<p>He then named the disease. The "pilot factory": proofs of concept that generate excitement and never graduate, becoming "ghosts in the organisation's technology roadmap". Anyone who has inherited a portfolio knows those ghosts. They consume review cycles, they occupy names on org charts, they appear in status decks, and they produce nothing.</p>

<p>His budget observation is equally sharp. Dedicated AI budgets remain rare; the spend is usually folded into the existing technology line, and an unexplained 30 to 40 percent jump in that line draws scrutiny. So the metric he proposes is return on tokens. (The CIO&Leader article page carried no date stamp, so I will not attach one.)</p>

<p>Return on tokens is the right unit for this era, and it lands exactly where Gartner's 17 August note lands, as reported by CIO Dive: inference cost per agentic workflow rising more than fivefold through 2028, the "Inference Paradox" of falling token prices and rising workflow costs. A CFO can audit tokens. A CFO cannot audit enthusiasm.</p>

<h2>Bengaluru: ambition is outrunning readiness</h2>

<p>The third room is the most sobering. <em>DataQuest</em> interviewed Suyog Shetty, Managing Director for Cloud in India at NTT DATA, around 19 August, on the 2026 Cloud-led Innovation in the Era of AI report, which includes 100 Indian responses.</p>

<p>Every surveyed organisation plans to increase cloud investment over two years, and 66 percent plan to do so significantly. Sixty-two percent said their cloud budgets were more than sufficient. Money, in other words, is not the constraint.</p>

<p>The three gaps he names are data, platform and organisational readiness. And the sentence I would put on the steering-committee wall is his: because agentic AI "takes actions" rather than recommends, leftover technical debt turns into "AI debt".</p>

<p>Think about what that means concretely. An undocumented modification, a duplicated master-data record, a batch job nobody owns — these were annoyances when a human sat between the system and the consequence. Once an agent can act, each one becomes an entry in a risk register. Debt you could previously defer indefinitely now has a trigger.</p>

<p>Shetty makes one more point I want to endorse, because it is regularly misread by global architects: hybrid and multi-environment operation in India is a deliberate operating model — driven by sovereignty, latency, legacy estate, GPU location and cost — not a halfway house on the way to a single public cloud. Plan for it as a target state, not a transition state.</p>

<h2>Supporting colour, honestly dated</h2>

<p>Two lines from the ETCIO Annual Conclave on 25 May 2026 still hold, and I will flag that they are three months old. Wipro's Group CIO Kenny Kesar framed the filter as "what is material, what is real, and what reflects in the business". Dr Reddy's Global CIO and CDO Phani Mitra B put it even better: "We do not want to be the fastest company to adopt AI; we want to be the business that makes the most out of AI."</p>

<p>Three months on, that distinction has hardened from a nice line into the actual basis on which these rooms are scoring people.</p>

<h2>Three takeaways I would act on this quarter</h2>

<ol>
<li><strong>Run a one-page pilot amnesty.</strong> Every proof of concept older than 90 days gets one of three verdicts: production, kill, or merge. No fourth option, no extensions, no "monitoring". Publish the page. The ghosts leave the roadmap only when someone signs their death certificate.</li>
<li><strong>Move AI spend to a token and inference budget the CFO can audit.</strong> Not a line called "AI", but consumption per workflow, with owners, thresholds and a stop-loss on agent loops. With a fivefold cost rise forecast through 2028, a budget you cannot decompose is a budget you cannot defend.</li>
<li><strong>Put application modernisation on the same slide as AI.</strong> Not the slide after. If agents act on your estate, the estate is part of your AI plan, and technical debt is AI debt with a delivery date attached.</li>
</ol>

<h2>My view</h2>

<p>Nothing in these three rooms was about models. Frisco rewarded integration. Jaipur named the failure mode and priced it in tokens. Bengaluru pointed at the estate underneath. That is a profession converging on the same answer from three directions.</p>

<p>What I would tell a CIO this quarter is simple. Close the pilot factory yourself, before a CFO closes it for you with a budget cut. Then spend the recovered attention on the two things that actually decide outcomes: the workflows you are willing to redesign, and the debt you are willing to retire.</p>`,
  },
  {
    slug: "sap-joule-front-door-cio-decisions",
    title: "Joule Is Now the Front Door: What SAP's Autonomous Enterprise Really Asks of the CIO",
    excerpt:
      "SAP has quietly changed the question. It is no longer 'should we switch on Joule?' — it is 'who owns the agents that will run our close, our procurement, and our supply chain?' Five decisions I would not defer past this quarter.",
    date: "July 30, 2026",
    category: "SAP & AI Strategy",
    image: blogHeroSapJoule,
    content: `<p>I have read most of what has been written about SAP Joule since Sapphire in May, and I think a lot of it misses the point. The commentary is still arguing about whether Joule is a good assistant. That argument is over. SAP is no longer selling an assistant.</p>

<p>What SAP announced — more than 50 domain-specific Joule assistants orchestrating over 200 specialised agents across finance, supply chain, procurement, HR and customer experience — is a change of operating model, not a feature release. Christian Klein put it plainly: SAP is "becoming a business AI company." And the line he used about accuracy is the one I keep repeating to my peers: <em>if AI runs payroll, financial close, or supply chain planning, 80% accuracy is not good enough.</em></p>

<p>He is right. And that single sentence is where the CIO's real work begins.</p>

<h2>What actually changed</h2>

<p>Three things, and they compound.</p>

<p><strong>First, the platform consolidated.</strong> Business Technology Platform, Business Data Cloud and SAP Business AI are now one environment — the SAP Business AI Platform — with an AI Agent Hub as the control point. If your architecture diagram still shows these as three procurement conversations, it is out of date.</p>

<p><strong>Second, Joule stopped being a chatbot.</strong> It has been recast as the engagement layer — the front door through which users interact with SAP data, business logic and agents. With Joule Studio and the Knowledge Graph behind it, the interface itself becomes generative: task-specific workspaces assembled on demand rather than static screens you trained people on for years.</p>

<p><strong>Third, the agents execute.</strong> Not draft, not suggest — execute. Compressing the financial close. Rebalancing supply. Running procurement steps end to end. Anthropic's Claude sits behind several of those domains, AWS handles data integration, Google and Microsoft provide agent interoperability, Nvidia the runtime. That is a lot of other people's technology running inside your process of record.</p>

<h2>The uncomfortable part</h2>

<p>None of this arrives as a future roadmap item you can evaluate at leisure. Most of it lands inside the existing RISE with SAP and GROW contract structures. Which means the decision is not <em>whether</em> to adopt — it is whether you shape adoption deliberately or inherit it by default when a business function switches something on because it was already in the bundle.</p>

<p>I have seen this pattern before, with cloud and then with low-code. The technology does not fail. The governance vacuum does.</p>

<h2>Five decisions I would not defer</h2>

<p><strong>1. Name an owner for every agent.</strong> An agent that posts a journal entry has an accountable human behind it, or it does not go live. Not a team — a named person. If finance cannot name the owner of the close agent, the close agent waits.</p>

<p><strong>2. Define the override protocol before you need it.</strong> What happens at 2 a.m. when the supply chain agent rebalances something it should not have? Who can stop it, how fast, and what is the rollback? Write this down now, while it is a design question rather than an incident review.</p>

<p><strong>3. Treat data quality as a licensing decision.</strong> Agents amplify whatever your master data actually is. Every enterprise I know has a quiet backlog of duplicate vendors, stale cost centres and half-migrated hierarchies. That backlog used to cause reporting friction. It is about to cause execution errors.</p>

<p><strong>4. Consolidate the contracts and the governance in the same conversation.</strong> The platform unified; your procurement, security review and architecture governance should unify with it. Running three separate approval tracks for one platform is how organisations end up with agents nobody chartered.</p>

<p><strong>5. Decide what you will never automate.</strong> This is the decision most teams skip, and it is the one that protects you. Draw the line explicitly — the judgements that stay human regardless of how good the accuracy numbers get. Publish it. Defend it.</p>

<h2>My view</h2>

<p>I am genuinely positive about where SAP has taken this. Grounding agents in the Knowledge Graph and real business context is the right architectural bet, and it is a more honest answer to enterprise AI than the bolt-on copilots we spent 2024 and 2025 evaluating.</p>

<p>But I want to be precise about where the risk sits. It has moved. It is no longer a technology risk — SAP, Anthropic and Nvidia will handle the technology. It is an accountability risk, and accountability is not something a vendor can ship.</p>

<p>The CIOs who do well here will not be the ones who deploy the most agents. They will be the ones who can answer, on any given Tuesday, three questions: which agents are running in our estate, who owns each of them, and what would we do if one of them was wrong.</p>

<p>If you cannot answer those three today, that is your next quarter — not the deployment plan.</p>`,
  },
  {
    slug: "cio-role-generative-ai-landscape",

    title: "The CIO's Crucial Role in Navigating the Generative AI Landscape",
    excerpt:
      "Generative AI is redefining how businesses operate. The CIO sits at the intersection of strategy, technology, and ethics — and the next eighteen months will reveal who used that seat well.",
    date: "June 21, 2026",
    category: "CIO Agenda",
    image: blogHeroCioGenaiRole,
    content: `<figure style="margin:0 0 2rem 0;padding:1.25rem 1.5rem;background:linear-gradient(135deg,hsl(36 40% 96%),hsl(30 35% 92%));border:1px solid hsl(30 25% 85%);border-radius:14px;display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
  <div style="display:flex;align-items:center;gap:0.65rem;min-width:max-content;">
    <span style="display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:999px;background:hsl(16 55% 48%);color:#fff;font-size:1rem;">▶</span>
    <div style="line-height:1.2;">
      <div style="font-size:0.7rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:hsl(16 55% 38%);">Listen to this post</div>
      <div style="font-size:0.85rem;color:hsl(25 15% 30%);font-style:italic;">Narrated · ~7 min</div>
    </div>
  </div>
  <audio controls preload="metadata" style="flex:1;min-width:240px;height:40px;">
    <source src="${cioGenaiRoleAudio.url}" type="audio/mpeg" />
    Your browser does not support the audio element.
  </audio>
</figure>

<p>Generative AI is transforming industries and redefining business operations. As this technology continues to advance at an unprecedented pace, the role of the Chief Information Officer is evolving to become even more pivotal in harnessing GenAI's power while mitigating its associated risks.</p>

<p>I recommend a <strong>three-pronged approach</strong> for CIOs to implement GenAI successfully.</p>

<h2>A) Setting Up a GenAI Strategy</h2>

<p>A well-defined GenAI strategy is imperative for organisations to leverage GenAI effectively. The CIO must lead the formulation of this strategy and ensure it aligns with the overall business objectives.</p>

<ol>
  <li><strong>Identifying use cases:</strong> CIOs must work closely with various departments to identify potential GenAI use cases that can drive innovation, improve efficiency, and enhance the customer experience. Ask your system integrators or IT partners for help.</li>
  <li><strong>Technology selection:</strong> The CIO is responsible for evaluating and selecting the appropriate GenAI technologies and platforms that best fit the organisation's needs. Speak with your trusted IT partners and system integrators.</li>
  <li><strong>Data management:</strong> GenAI relies on vast amounts of data. CIOs must ensure that data is readily available, well-organised, and secure. Engage your data officers and data stewards.</li>
  <li><strong>Talent acquisition and development:</strong> Identify and acquire talent with the skills to implement and manage GenAI. Define the job skills, prepare the job descriptions, and build a pool of essential candidates.</li>
</ol>

<h2>B) Empowering and Transforming Your Organisation Using GenAI</h2>

<p>GenAI has the potential to transform organisations across every function.</p>

<ul>
  <li><strong>Enhancing productivity:</strong> GenAI can automate routine tasks, freeing employees to focus on more strategic and creative work. This should not lead to job redundancy — the focus should be on job <em>enrichment</em>.</li>
  <li><strong>Improving decision making:</strong> GenAI delivers valuable insights and predictions, empowering leaders to make better-informed decisions.</li>
  <li><strong>Driving innovation:</strong> GenAI can shape new products and services, opening up new revenue streams. Talk to your CEO and understand the future vertical and horizontal integration needs.</li>
</ul>

<h2>C) Navigating AI Risks</h2>

<p>While GenAI offers numerous benefits, it also poses risks that CIOs must proactively address.</p>

<ul>
  <li><strong>Data privacy and security:</strong> GenAI systems process sensitive data, making them potential cyberattack targets. Ensure robust data protection measures are in place.</li>
  <li><strong>Bias and fairness:</strong> GenAI models can inherit biases present in the training data. Implement strategies to ensure fairness and avoid discrimination.</li>
  <li><strong>Ethical considerations:</strong> Establish ethical guidelines for GenAI use so it is deployed responsibly and does not cause harm.</li>
</ul>

<h2>The CIO's Moment</h2>

<p>The CIO sits at the intersection of technology, strategy, and ethics. Get these three pillars right, and Generative AI becomes one of the most powerful assets your organisation will ever deploy. Get them wrong, and it becomes one of the costliest distractions.</p>

<p>The next eighteen months will reveal who used the CIO seat well.</p>`,
  },
  {
    slug: "ai-first-sap-s4hana-greenfield",
    title: "Dear CIO: Stop Running SAP S/4HANA Programs the Old Way",
    excerpt:
      "If you are about to greenlight a greenfield SAP S/4HANA program in 2026 and your plan looks the same as it did in 2019, we need to talk. AI-first is not a slide in the methodology deck — it is the methodology.",
    date: "May 5, 2026",
    category: "SAP & AI Strategy",
    image: blogHeroAiFirstSap,
    content: `<figure style="margin:0 0 2rem 0;padding:1.25rem 1.5rem;background:linear-gradient(135deg,hsl(36 40% 96%),hsl(30 35% 92%));border:1px solid hsl(30 25% 85%);border-radius:14px;display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
  <div style="display:flex;align-items:center;gap:0.65rem;min-width:max-content;">
    <span style="display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:999px;background:hsl(16 55% 48%);color:#fff;font-size:1rem;">▶</span>
    <div style="line-height:1.2;">
      <div style="font-size:0.7rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:hsl(16 55% 38%);">Listen to this post</div>
      <div style="font-size:0.85rem;color:hsl(25 15% 30%);font-style:italic;">Narrated · ~6 min</div>
    </div>
  </div>
  <audio controls preload="metadata" style="flex:1;min-width:240px;height:40px;">
    <source src="/podcasts/ai-first-sap-s4hana.m4a" type="audio/mp4" />
    Your browser does not support the audio element.
  </audio>
</figure>

<p>Let me start with something I have said in maybe a dozen CIO conversations this year: the biggest risk to your S/4HANA program is not the software, the SI partner, or even the data. It is the assumption that the way we ran these programs five years ago is still the right way to run them now.</p>

<p>It is not. And the gap is widening every quarter.</p>

<p>I have spent the last two decades inside SAP transformations — as an advisor, as a programme leader, as the person on the call at 11 p.m. when cutover gets bumpy. So when I tell you that an AI-first approach to a greenfield S/4HANA implementation is no longer optional, I am not selling you a buzzword. I am telling you what I am actually seeing on live programmes today.</p>

<h2>The Old Way Was Built for a World That No Longer Exists</h2>

<p>The traditional SAP Activate playbook is excellent. I am not throwing it out. But here is what it quietly assumes:</p>

<ul>
  <li>Fit-to-standard workshops will take weeks per module, because someone has to read documents and capture decisions by hand.</li>
  <li>Functional specs, test scripts, and process docs will be hand-written and instantly out of date.</li>
  <li>Data migration will take three or four trial loads before anyone trusts the result.</li>
  <li>Regression testing will eat weeks of every cycle.</li>
  <li>Knowledge will sit in the heads of a few key consultants who, statistically, will resign at the worst possible moment.</li>
</ul>

<p>Every one of those assumptions is now optional. That is the shift.</p>

<h2>What "AI-First" Actually Means in My Programmes</h2>

<p>When I say AI-first, I do not mean "we added a Joule licence and called it digital." I mean AI is woven into every phase of SAP Activate, doing real work — not demos. Concretely:</p>

<ul>
  <li><strong>Prepare:</strong> AI-assisted scoping and risk assessment from your existing landscape documentation. Days, not weeks.</li>
  <li><strong>Explore:</strong> AI-accelerated fit-gap with auto-suggested standard processes, auto-drafted user stories, and a living design repository the whole team can query.</li>
  <li><strong>Realize:</strong> Code generation for CDS views, Fiori extensions, and integration mappings. Self-healing test automation. AI copilots for ABAP and BTP developers.</li>
  <li><strong>Deploy:</strong> Intelligent data validation, automated cutover playbooks, predictive readiness scoring instead of gut-feel go/no-go calls.</li>
  <li><strong>Run:</strong> AI-driven monitoring, anomaly detection, and auto-remediation in hypercare, so your team is fixing real issues instead of triaging noise.</li>
</ul>

<p>None of this is theoretical. Every one of those use cases is in production on programmes I am advising right now.</p>

<h2>What This Actually Does to a 15-Month Programme</h2>

<p>Here is the part that gets every CIO's attention. On a typical 15-month greenfield S/4HANA implementation, an AI-first approach is consistently compressing the timeline by around <strong>28%</strong>. Not on the slide. In the Gantt chart.</p>

<ul>
  <li><strong>Prepare:</strong> roughly <strong>25% faster</strong></li>
  <li><strong>Explore:</strong> roughly <strong>29% faster</strong></li>
  <li><strong>Realize:</strong> roughly <strong>29% faster</strong></li>
  <li><strong>Deploy / Final Prep:</strong> roughly <strong>30% faster</strong></li>
  <li><strong>Run / Hypercare:</strong> roughly <strong>20% faster</strong>, with materially fewer P1 incidents</li>
</ul>

<p>And because effort drops alongside duration, we are also seeing programme cost down by a similar <strong>~28%</strong> and rework down by around <strong>40%</strong>. Less rework is, in my experience, the metric that actually changes how the steering committee feels on a Friday afternoon.</p>

<figure style="margin:2.5rem 0;padding:1.75rem;background:linear-gradient(135deg,hsl(40 33% 97%),hsl(30 30% 93%));border:1px solid hsl(30 15% 85%);border-radius:12px;">
  <figcaption style="font-family:'DM Sans',sans-serif;font-size:0.7rem;letter-spacing:0.18em;text-transform:uppercase;color:hsl(20 5% 45%);margin-bottom:0.4rem;">Gantt View · 65 weeks vs 47 weeks</figcaption>
  <h3 style="font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:600;color:hsl(20 10% 15%);margin:0 0 1.5rem;">Traditional vs. AI-First Timeline</h3>

  <div style="display:flex;gap:1.25rem;align-items:center;font-family:'DM Sans',sans-serif;font-size:0.72rem;color:hsl(20 5% 45%);margin-bottom:1rem;">
    <span style="display:inline-flex;align-items:center;gap:0.4rem;"><span style="width:14px;height:10px;background:hsl(30 12% 70%);border-radius:2px;display:inline-block;"></span>Traditional</span>
    <span style="display:inline-flex;align-items:center;gap:0.4rem;"><span style="width:14px;height:10px;background:hsl(16 55% 48%);border-radius:2px;display:inline-block;"></span>AI-First</span>
    <span style="margin-left:auto;font-family:'DM Sans',monospace;letter-spacing:0.05em;">Weeks &nbsp; 0 &nbsp;&nbsp; 13 &nbsp;&nbsp; 26 &nbsp;&nbsp; 39 &nbsp;&nbsp; 52 &nbsp;&nbsp; 65</span>
  </div>

  <div style="display:flex;flex-direction:column;gap:1.1rem;">

    <div>
      <div style="display:flex;justify-content:space-between;font-family:'DM Sans',sans-serif;font-size:0.85rem;color:hsl(20 10% 20%);margin-bottom:0.35rem;"><span><strong>Prepare</strong> · Vision &amp; Setup</span><span style="color:hsl(16 55% 42%);font-weight:600;">−25%</span></div>
      <div style="position:relative;height:22px;background:hsl(30 20% 90%);border-radius:4px;"><div style="position:absolute;left:0;top:0;height:22px;width:18.5%;background:hsl(30 12% 70%);border-radius:4px;display:flex;align-items:center;padding-left:8px;color:white;font-size:0.7rem;font-weight:600;">12w</div></div>
      <div style="position:relative;height:22px;background:hsl(30 20% 90%);border-radius:4px;margin-top:4px;"><div style="position:absolute;left:0;top:0;height:22px;width:13.8%;background:hsl(16 55% 48%);border-radius:4px;display:flex;align-items:center;padding-left:8px;color:white;font-size:0.7rem;font-weight:600;">9w</div></div>
    </div>

    <div>
      <div style="display:flex;justify-content:space-between;font-family:'DM Sans',sans-serif;font-size:0.85rem;color:hsl(20 10% 20%);margin-bottom:0.35rem;"><span><strong>Explore</strong> · Fit-to-Standard &amp; Design</span><span style="color:hsl(16 55% 42%);font-weight:600;">−29%</span></div>
      <div style="position:relative;height:22px;background:hsl(30 20% 90%);border-radius:4px;"><div style="position:absolute;left:18.5%;top:0;height:22px;width:21.5%;background:hsl(30 12% 70%);border-radius:4px;display:flex;align-items:center;padding-left:8px;color:white;font-size:0.7rem;font-weight:600;">14w</div></div>
      <div style="position:relative;height:22px;background:hsl(30 20% 90%);border-radius:4px;margin-top:4px;"><div style="position:absolute;left:13.8%;top:0;height:22px;width:15.4%;background:hsl(16 55% 48%);border-radius:4px;display:flex;align-items:center;padding-left:8px;color:white;font-size:0.7rem;font-weight:600;">10w</div></div>
    </div>

    <div>
      <div style="display:flex;justify-content:space-between;font-family:'DM Sans',sans-serif;font-size:0.85rem;color:hsl(20 10% 20%);margin-bottom:0.35rem;"><span><strong>Realize</strong> · Build, Test &amp; Configure</span><span style="color:hsl(16 55% 42%);font-weight:600;">−29%</span></div>
      <div style="position:relative;height:22px;background:hsl(30 20% 90%);border-radius:4px;"><div style="position:absolute;left:40%;top:0;height:22px;width:36.9%;background:hsl(30 12% 70%);border-radius:4px;display:flex;align-items:center;padding-left:8px;color:white;font-size:0.7rem;font-weight:600;">24w</div></div>
      <div style="position:relative;height:22px;background:hsl(30 20% 90%);border-radius:4px;margin-top:4px;"><div style="position:absolute;left:29.2%;top:0;height:22px;width:26.2%;background:hsl(16 55% 48%);border-radius:4px;display:flex;align-items:center;padding-left:8px;color:white;font-size:0.7rem;font-weight:600;">17w</div></div>
    </div>

    <div>
      <div style="display:flex;justify-content:space-between;font-family:'DM Sans',sans-serif;font-size:0.85rem;color:hsl(20 10% 20%);margin-bottom:0.35rem;"><span><strong>Deploy</strong> · Cutover &amp; Go-Live</span><span style="color:hsl(16 55% 42%);font-weight:600;">−30%</span></div>
      <div style="position:relative;height:22px;background:hsl(30 20% 90%);border-radius:4px;"><div style="position:absolute;left:76.9%;top:0;height:22px;width:15.4%;background:hsl(30 12% 70%);border-radius:4px;display:flex;align-items:center;padding-left:8px;color:white;font-size:0.7rem;font-weight:600;">10w</div></div>
      <div style="position:relative;height:22px;background:hsl(30 20% 90%);border-radius:4px;margin-top:4px;"><div style="position:absolute;left:55.4%;top:0;height:22px;width:10.8%;background:hsl(16 55% 48%);border-radius:4px;display:flex;align-items:center;padding-left:8px;color:white;font-size:0.7rem;font-weight:600;">7w</div></div>
    </div>

    <div>
      <div style="display:flex;justify-content:space-between;font-family:'DM Sans',sans-serif;font-size:0.85rem;color:hsl(20 10% 20%);margin-bottom:0.35rem;"><span><strong>Run</strong> · Hypercare &amp; Optimize</span><span style="color:hsl(16 55% 42%);font-weight:600;">−20%</span></div>
      <div style="position:relative;height:22px;background:hsl(30 20% 90%);border-radius:4px;"><div style="position:absolute;left:92.3%;top:0;height:22px;width:7.7%;background:hsl(30 12% 70%);border-radius:4px;display:flex;align-items:center;padding-left:8px;color:white;font-size:0.7rem;font-weight:600;">5w</div></div>
      <div style="position:relative;height:22px;background:hsl(30 20% 90%);border-radius:4px;margin-top:4px;"><div style="position:absolute;left:66.2%;top:0;height:22px;width:6.2%;background:hsl(16 55% 48%);border-radius:4px;display:flex;align-items:center;padding-left:8px;color:white;font-size:0.7rem;font-weight:600;">4w</div></div>
    </div>

  </div>

  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.75rem;margin-top:1.75rem;padding-top:1.5rem;border-top:1px solid hsl(30 15% 85%);">
    <div style="text-align:center;"><div style="font-family:'Playfair Display',serif;font-size:2rem;font-weight:600;color:hsl(16 55% 48%);line-height:1;">18</div><div style="font-family:'DM Sans',sans-serif;font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:hsl(20 5% 45%);margin-top:0.25rem;">Weeks Saved</div></div>
    <div style="text-align:center;"><div style="font-family:'Playfair Display',serif;font-size:2rem;font-weight:600;color:hsl(16 55% 48%);line-height:1;">28%</div><div style="font-family:'DM Sans',sans-serif;font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:hsl(20 5% 45%);margin-top:0.25rem;">Faster Go-Live</div></div>
    <div style="text-align:center;"><div style="font-family:'Playfair Display',serif;font-size:2rem;font-weight:600;color:hsl(16 55% 48%);line-height:1;">40%</div><div style="font-family:'DM Sans',sans-serif;font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:hsl(20 5% 45%);margin-top:0.25rem;">Less Rework</div></div>
  </div>
</figure>

<h2>Three Stories From the Last Twelve Months</h2>

<p>Let me make this less abstract. Three quick examples from recent programmes — names changed, lessons very real.</p>

<p><strong>1. The global manufacturer who got Explore back under control.</strong> A multi-country greenfield programme was three weeks into fit-to-standard and already drifting. We brought in an AI-assisted design accelerator that ingested their legacy process documentation and generated first-draft fit-gap views per module. Workshops shifted from "let's discover" to "let's confirm or challenge." We pulled <strong>about four weeks</strong> out of Explore and went into Realize with a design the business actually owned, not one they had passively sat through.</p>

<p><strong>2. The retailer whose data migration was the real risk.</strong> Classic story — sixteen source systems, nobody confident in master data quality. Instead of the usual three-or-four trial-load slog, we used AI-driven profiling, mapping suggestions, and automated cleansing rules. First mock load hit acceptable thresholds. Second load was production-grade. We compressed the migration runway by <strong>roughly 35%</strong> and, more importantly, took data quality off the executive risk register before cutover, not after.</p>

<p><strong>3. The building products manufacturer who stopped fearing regression testing.</strong> Their previous SAP releases had been gated by multi-week manual regression cycles across plants and distribution centres. We layered in AI-powered test generation and self-healing automation across the core finance, manufacturing, and supply chain processes. Regression effort dropped by <strong>around 60%</strong>, defect leakage to UAT dropped meaningfully, and — for the first time in years — the test team was not the bottleneck on go-live.</p>

<p>Different industries, different starting points, same pattern: AI did not replace the team. It removed the work that was burning the team out and hiding the real risks.</p>

<h2>So What Should You Actually Do on Monday?</h2>

<p>If you are a CIO sponsoring or about to sponsor a greenfield S/4HANA programme, here is the short version of the advice I give privately:</p>

<ol>
  <li><strong>Make AI-first a contractual expectation, not a hope.</strong> Ask your SI partner exactly which AI accelerators they will use in each phase, what they will produce, and how productivity will be measured. Vague answers are a red flag.</li>
  <li><strong>Re-baseline the plan.</strong> If your programme plan still assumes traditional effort curves, you are over-staffed in the wrong places and under-prepared in others. Rebuild the staffing model around AI-augmented teams.</li>
  <li><strong>Invest in your own AI literacy, not just your partner's.</strong> The clients getting the biggest gains are the ones whose internal architects and process owners can challenge the AI outputs intelligently.</li>
  <li><strong>Protect the human judgement layer.</strong> AI is fantastic at the first 80%. The last 20% — trade-offs, politics, change management — is still very much your team's job. Free them up for it.</li>
  <li><strong>Measure differently.</strong> Track cycle time per design decision, percentage of auto-generated artefacts accepted, and rework rate per sprint. These tell you whether AI-first is actually working, far earlier than the burn-down chart will.</li>
</ol>

<h2>The Bottom Line</h2>

<p>A traditional 15-month greenfield S/4HANA programme run the old way is not "safe." It is just familiar. Familiar is not the same as low-risk anymore.</p>

<p>An AI-first programme — done seriously, not cosmetically — gets you to value faster, with less rework, fewer late-night surprises, and a team that finishes the programme stronger than it started. That is a better outcome for your business, your board, and frankly, your weekends.</p>

<p>If you are about to kick off a greenfield S/4HANA journey in 2026, the question I would leave you with is not "should we use AI?" It is: "what part of this programme are we still doing by hand, and why?"</p>

<p>Answer that honestly, and the rest of the strategy almost writes itself.</p>`,
  },
  {
    slug: "ai-data-centers-not-in-my-backyard",
    title: "Not in My Backyard: The Very Loud Argument Over AI's Very Loud Buildings",
    excerpt:
      "AI needs somewhere to live. Increasingly, that somewhere is a 1-million-square-foot building next to a small town that did not ask for it. Here is what is actually happening in those packed county meetings — and why both sides have a point.",
    date: "April 18, 2026",
    category: "AI & Society",
    image: blogHeroAiDatacenters,
    content: `<p>Here is a sentence I never thought I would write: the most heated debate in American local government right now is not about taxes, or schools, or even potholes. It is about giant windowless buildings full of computers.</p>

<p>Welcome to 2026, where AI has officially become a zoning issue.</p>

<p>If you have been anywhere near a county planning commission meeting in the last twelve months, you already know. The room is packed. Somebody brought a homemade sign. Somebody else brought a lawyer. And somewhere in the back, a developer in a very nice blazer is quietly wondering if he should have stayed in the car.</p>

<h2>So What Is Everyone Actually Fighting About?</h2>

<p>On one side, you have hyperscale AI data centers — enormous facilities that train and run the models we are all suddenly addicted to. They draw hundreds of megawatts of electricity, swallow hundreds of thousands of gallons of water a day for cooling, and hum twenty-four hours a day in a way that one resident in California memorably described as "a hand-held mixer running for twenty-four hours."</p>

<p>On the other side, you have residents who, until recently, were mostly worried about whether the new traffic light was going to ruin Main Street.</p>

<p>You can see why this might get tense.</p>

<h2>A Quick Tour of the Greatest Hits</h2>

<p>In <strong>Imperial County, California</strong>, a proposed million-square-foot data center brought hundreds of people to a special board meeting in March. The room overflowed. People chanted. The developer presented, then politely left while still being chanted at. Residents collected over three thousand signatures for a ballot initiative to ban data centers countywide. The city next door sued. A high school teacher gave one of the most quietly devastating quotes of the year: "All of a sudden, I felt I actually had peace. And I am concerned that peace is going to go away."</p>

<p>In <strong>Monticello, Minnesota</strong>, the city was not even considering a specific project — they were just updating the zoning code <em>in case</em> someone proposed one. The hearing still drew a crowd. Residents brought up noise, water, property values, light pollution, tritium, and the broader feeling that their town was about to become someone else's server room. The commission voted 5-0 to table the whole thing and go think about it some more. Honestly, fair.</p>

<p>In <strong>Seneca County, New York</strong>, the proposal was to put an AI and Bitcoin mining facility on the site of an old coal plant, drawing cooling water from Cayuga Lake on an eighty-year lease. The board passed a resolution essentially saying, "We would like a much closer look at this, please." Which, in local-government language, is the polite version of "absolutely not, not like this."</p>

<p>And in places like <strong>Iron County, Utah</strong>, <strong>Gaines Township, Michigan</strong>, <strong>Starke County, Indiana</strong>, and <strong>Ravenna, Ohio</strong>, similar scenes have played out. Packed rooms. Long public comment sections. Moratoria. In Ravenna, a programmer gave a viral speech describing the whole thing as "a gamble where the big tech companies get the gold" and the community gets, well, the noise.</p>

<h2>The Case For (Because There Is One)</h2>

<p>It is easy to make the developers sound like cartoon villains, but they are not. Many of these data centers are proposed in areas that genuinely need investment. The pitch usually includes:</p>

<ul>
  <li>One thousand to two thousand construction jobs</li>
  <li>One or two hundred permanent jobs (the controversial number)</li>
  <li>A meaningful expansion of the local tax base</li>
  <li>Upgrades to roads, substations, and fiber that the town would not otherwise get</li>
</ul>

<p>For a county with high unemployment and a shrinking main street, that is not nothing. As one developer put it, "Rights are rights. Property rights are property rights." A line which is technically true and yet somehow rarely calms a room down.</p>

<h2>The Case Against (Because There Is Also One)</h2>

<p>The concerns are not hypothetical, and they are not unreasonable:</p>

<ul>
  <li><strong>Water.</strong> A facility using 750,000 gallons a day in a desert is a real conversation, not a vibe.</li>
  <li><strong>Electricity.</strong> When one building draws as much power as a small city, the grid has thoughts.</li>
  <li><strong>Noise.</strong> Cooling systems do not take nights off.</li>
  <li><strong>Jobs.</strong> A 330-megawatt facility with two hundred permanent staff is, mathematically, a lot of megawatts per job.</li>
  <li><strong>Trust.</strong> In several towns, earlier promises about closed-loop cooling or quiet operations did not quite survive contact with reality. People remember.</li>
</ul>

<h2>What I Actually Think</h2>

<p>I spend most of my time helping leaders think about AI as a strategic asset. I am, broadly speaking, in favor of the technology. But watching these meetings, I think the industry is making a classic mistake: treating community consent as a compliance checkbox rather than as part of the product.</p>

<p>You cannot build the physical backbone of artificial intelligence — buildings the size of small neighborhoods, drawing the power of small cities — and expect the people living next door to just nod politely. That was never going to work. And the more the industry behaves as if local objections are a rounding error, the more moratoria, lawsuits, and ballot initiatives it is going to collect.</p>

<p>The companies that will quietly win the next decade of AI infrastructure are not the ones with the slickest renderings. They are the ones who show up early, share real numbers on water and noise, agree to enforceable conditions, and treat the host community as a long-term partner rather than a speed bump on the way to a server farm.</p>

<p>AI is going to need a lot more buildings. The question is whether it is going to keep barging into towns uninvited — or learn, finally, to knock.</p>`,
  },
  {
    slug: "five-disciplines-cio-multi-vendor-transformation",
    title: "Five Things I've Learned About Leading Big, Messy Transformations",
    excerpt:
      "Most large transformation programmes don't fall apart because the technology was wrong. They fall apart because nobody told the truth early enough. Here are five things I've learned the hard way — from the boardroom, from late-night calls, and from a few programmes I wish I could do over.",
    date: "April 14, 2026",
    category: "CIO Leadership",
    image: blogHeroCioTransformation,
    content: `<p>I've spent the better part of twenty years inside transformation programmes — sometimes as the advisor, sometimes as the partner delivering the work, and quite often as the person a CIO calls late at night when something has gone quietly wrong and they're trying to figure out what to do before the next morning's meeting.</p>

<p>If I look back honestly, the programmes that worked weren't the ones with the cleverest technology or the biggest budgets. They were the ones where the CIO understood, very early, that this wasn't really a technology job. It was a people job, with technology in the middle of it.</p>

<p>So instead of giving you a framework, let me just share five things I genuinely believe — the kind of things I'd tell a friend over coffee if they'd just been handed a programme like this and were trying to figure out where to start.</p>

<h2>1. Talk About the Business, Not the Tech</h2>

<p>Whenever I walk into a programme that's struggling, I listen for one thing: how is the leadership team talking about the work? If everyone is deep into platforms, modules, and architecture, I already know we have a problem. If they're talking about how long it takes to get a quote out, or why customers are leaving, or what's blocking the sales team — then we're actually getting somewhere.</p>

<p>The vision can't live in a slide. It has to be a sentence that the youngest person on the project and the most senior person on the board can both repeat without thinking. If you can't say what you're trying to do in plain language, you don't have a strategy yet — you have a shopping list.</p>

<h2>2. Decide How You'll Make Decisions</h2>

<p>This sounds obvious, but it's where most big programmes quietly fall apart. You'll have multiple partners in the room — the big integrator, the cloud provider, the software vendor, a couple of specialists, and your own team. Every one of them has their own goals and their own version of what "done" means.</p>

<p>If you don't decide upfront <em>who decides what</em>, you'll spend the next two years stuck in polite meetings where nothing actually moves. The CIOs I've seen succeed are the ones who are willing to make uncomfortable calls in the room, in the moment — not in a follow-up email three days later. People don't always like those CIOs. But they trust them. And the work gets done.</p>

<h2>3. Pick Fewer Partners and Go Deeper</h2>

<p>There's a real difference between a vendor and a partner, and I think most procurement processes miss it completely. A vendor is focused on the contract. A partner is focused on whether you actually win — even when that costs them something in the short term.</p>

<p>When I'm helping a CIO choose who to work with, I usually push them to ask three very simple questions:</p>

<ul>
  <li><strong>Have they ever told a customer "no"?</strong> If they only know how to say yes, they're not your partner — they're just sending you invoices.</li>
  <li><strong>Who is the senior person they're putting on your programme, and how long will they stay?</strong> If they can't give you a name and a face for the long haul, the relationship is fragile.</li>
  <li><strong>How do they make money when things go wrong?</strong> Read the small print on change orders. That's where you really see how a partner thinks.</li>
</ul>

<p>Almost every successful programme I've been part of had fewer partners, not more. Too many vendors slows everything down — meetings get bigger, decisions get harder, and accountability gets blurry.</p>

<h2>4. Plan for Things to Change — Because They Will</h2>

<p>Every big programme starts with a beautiful plan. And every big programme stops resembling that plan within about six months. A regulation shifts. A sponsor moves to a new role. The business buys another company. AI changes the assumptions of an entire workstream you'd already costed and signed off.</p>

<p>The leaders who deliver are the ones who build the programme expecting this. They keep things modular. They ship in shorter cycles. They write contracts that allow them to change direction without starting a war. And every quarter, they sit down honestly and ask: <em>"Are the things we believed when we started this still true?"</em> If two out of three answers have changed, that's not a status update — that's a quiet signal to re-plan.</p>

<h2>5. Communicate Like It's Your Real Job</h2>

<p>If I had to pick the single most underrated skill of a transformation CIO, it's communication. And I don't mean townhalls or glossy newsletters. I mean the patient, repeated work of explaining what's happening, in different words, to very different audiences.</p>

<p>The board needs confidence — but also the truth about what's risky. The business needs to see their own problems being solved, in their own language. The delivery team needs to know what matters this week and that someone has their back when things slip. Those are three completely different conversations, and the CIO is on the hook for all of them.</p>

<p>And one more thing on this, because I really believe it: people don't resist change. They resist <em>being changed</em>. The leaders who carry their organisations through a transformation are the ones who spend as much time on the human side of it as they do on the systems.</p>

<h2>The Honest Truth</h2>

<p>Big transformations aren't really technology problems with some leadership thrown in. They're leadership problems with technology in the middle. The CIOs who get that — and run their programmes that way — are usually the ones whose names end up attached to the success stories. The ones who don't, end up explaining what went wrong.</p>

<p><em>If you're in the middle of one of these programmes right now and any of this is hitting a nerve, the good news is that none of it costs more money. It just costs the willingness to be honest, a bit earlier than feels comfortable.</em></p>`,
  },
  {
    slug: "treat-ai-as-an-asset",
    title: "Treat AI as an Asset — You Can Buy Intelligence Now",
    excerpt:
      "For decades, companies hired smart people because intelligence was scarce. Today, you can buy it by the API call. That shift changes everything about how we build teams, allocate capital, and think about competitive advantage.",
    date: "April 7, 2026",
    category: "AI & Leadership",
    image: blogHeroAiAsset,
    content: `<p>I remember the exact moment I realised the game had changed.</p>

<p>A few months ago, my colleague <strong>Sachendra Singh</strong> said something that stopped me mid-conversation: <em>"You can buy intelligence now."</em> Five words. No jargon, no caveats — just a clean, undeniable truth. I completely agree with him, and honestly, I haven't been able to stop thinking about it since.</p>

<p>Because he's right. For the first time in human history, raw cognitive capability — reasoning, analysis, pattern recognition, code generation — is available as a commodity. You don't need to recruit it, train it, or retain it. You subscribe to it. And that changes everything.</p>

<p>It was late 2023 when this first hit me viscerally. I was reviewing a strategy deck that a mid-level analyst had put together for a client pitch. The analysis was sharp — competitor mapping, market sizing, scenario modelling — the kind of work that would have taken a senior consultant two weeks. He'd done it in three days. When I asked how, he shrugged and said, "I used ChatGPT for the research scaffolding and Claude for the financial modelling logic. Then I applied my judgment."</p>

<p>That sentence — <strong>"Then I applied my judgment"</strong> — is the future of work in one line.</p>

<h2>Intelligence Used to Be Scarce. It's Not Anymore.</h2>

<p>For decades, the most expensive line item in any transformation programme was talent. Smart people. Companies hired the best minds they could find — people who could see patterns in messy data, connect strategy to execution, and think three moves ahead. Entire organisations were built around attracting and retaining these people.</p>

<p>I still believe in all of that. But here's what's changed: <strong>raw cognitive horsepower is no longer scarce</strong>. You can now access world-class reasoning, writing, analysis, and code generation for a few hundred dollars a month. The kind of intelligence that used to require hiring a McKinsey team is now available as a subscription.</p>

<p>That's not a technology story. That's an economics story. And most leaders haven't internalised it yet.</p>

<h2>What I Mean by "AI as an Asset"</h2>

<p>When I say treat AI as an asset, I mean it literally — in the accounting sense. An asset is something you acquire that generates future value. It sits on your balance sheet. You maintain it, depreciate it, and invest in making it more productive.</p>

<p>Most companies today treat AI as an expense — a line item in the IT budget, a tool subscription, a pilot project with vague ROI. That framing is wrong, and it leads to wrong decisions.</p>

<p>Here's how I think about it with my clients:</p>

<ul>
<li><strong>An AI agent that handles customer onboarding</strong> isn't a software cost — it's the equivalent of hiring three operations staff. Capitalise it mentally, even if your CFO won't let you capitalise it on the books yet.</li>
<li><strong>A fine-tuned model trained on your proprietary data</strong> is intellectual property. It's as much an asset as a patent or a trade secret.</li>
<li><strong>An AI-augmented employee</strong> who produces 3x the output isn't just more productive — they've fundamentally changed the unit economics of your team.</li>
</ul>

<h2>A Story That Changed My Perspective</h2>

<p>Last year, I was advising the CIO of a mid-size manufacturing company. His finance and procurement teams were drowning — manual invoice matching, spreadsheet-driven forecasting, purchase orders flying back and forth over email. He was about to hire 15 more operational staff across these two functions just to keep up with volume.</p>

<p>I asked him a simple question: "What if you gave your existing finance and procurement teams the best AI tools available — intelligent document processing, AI-powered spend analytics, automated three-way matching — instead of hiring more people to do the same manual work?"</p>

<p>He was sceptical. We ran a focused pilot. His procurement team of eight, equipped with AI-driven tools, processed supplier invoices and purchase orders faster and with fewer errors than the expanded team model he'd been planning. The finance team used AI to automate reconciliation tasks that had previously consumed entire work weeks.</p>

<p>That CIO now calls AI his "force multiplier." He didn't cut headcount — he redeployed his finance and procurement staff to higher-value work like strategic sourcing and financial planning. But the economics are undeniable: <strong>he bought intelligence instead of hiring more hands</strong>.</p>

<h2>Why Most Leaders Get This Wrong</h2>

<p>I see three patterns in leaders who struggle with this shift:</p>

<p><strong>1. They think AI replaces people.</strong> It doesn't — not yet, not for most knowledge work. AI replaces tasks. The best deployment model is augmentation: give your best people superpowers, don't replace your average people with bots. The humans who can direct AI effectively are your most valuable assets.</p>

<p><strong>2. They underinvest because they can't measure ROI.</strong> You couldn't measure the ROI of email when it first arrived either. Some investments are so fundamental that waiting for a perfect business case means falling behind. I tell clients: if you can't measure it yet, measure the cost of not doing it. Look at what your competitors are shipping.</p>

<p><strong>3. They delegate AI strategy to IT.</strong> This is the biggest mistake I see. AI isn't an IT initiative — it's a business strategy decision. When you're fundamentally changing the cost structure of intelligence in your organisation, that's a CEO conversation, not a CTO conversation. The CTO executes. The CEO decides what intelligence means for the business model.</p>

<h2>The Personal Shift</h2>

<p>I'll be honest about my own journey. Two years ago, I was writing every advisory report, every strategy document, every client email from scratch. Today, I use AI as my thinking partner. Not to write for me — but to think with me.</p>

<p>I'll draft a hypothesis about a client's transformation strategy, feed it to Claude with their industry context, and ask it to challenge my assumptions. Nine times out of ten, it surfaces a blind spot I'd missed. Not because it's smarter than me — but because it's not biased by the same experiences I am.</p>

<p>My writing is still mine. My judgment is still mine. My relationships with clients are still mine. But my <strong>capacity</strong> has tripled. I can serve more clients, go deeper on each engagement, and spend my time on the problems that actually require 20 years of pattern recognition — not on the scaffolding work that used to eat half my week.</p>

<p>That's what treating AI as an asset looks like in practice. It's not about the technology. It's about recognising that intelligence has a new price point, and restructuring your work — and your organisation — around that reality.</p>

<h2>What I'd Tell Every Leader Reading This</h2>

<p>Sachendra was right — <strong>you can buy intelligence now</strong>. And if you take one thing from this post, let it be this: the cost of intelligence has collapsed, and it's never going back up.</p>

<p>Every month, the models get better. Every quarter, the price drops. Every year, the gap between AI-augmented organisations and traditional ones widens. You don't need to go all-in tomorrow. But you need to start treating AI as what it is — a strategic asset that compounds in value — not a line item you review quarterly.</p>

<p>Buy intelligence. Deploy it wisely. Let your people focus on what machines still can't do: build relationships, exercise judgment, take responsibility, and lead with empathy.</p>

<p><em>The organisations that treat AI as an asset will outperform those that treat it as a tool. The difference isn't the technology — it's the mindset.</em></p>`,
  },
  {
    slug: "agentic-enterprise-needs-operating-system",
    title: "The Agentic Enterprise Doesn't Need Another Model — It Needs an Operating System",
    excerpt:
      "Salesforce's UK CTO just said what I've been telling clients for months: stop obsessing over which AI model is best and start building the orchestration layer that makes any model useful. Here's why this changes everything.",
    date: "April 3, 2026",
    category: "Enterprise AI",
    image: blogHero14,
    content: `<p>For the past two years, the enterprise AI conversation has been dominated by models — their scale, speed, and capability. But a more practical question is now taking centre stage: how do we turn that intelligence into meaningful work?</p>

<p>Paul O'Sullivan, Salesforce's UK CTO, recently articulated what I've been seeing across every enterprise engagement: <strong>the bottleneck isn't intelligence — it's orchestration</strong>. The difference between a company that demos AI and one that deploys it at scale comes down to whether they've built an operating system for their agents.</p>

<h2>Why Models Alone Aren't Enough</h2>

<p>I've watched too many transformation programmes stall at the proof-of-concept stage. The model works brilliantly in isolation. Then it meets reality: legacy systems, data silos, compliance requirements, and humans who don't trust it. The model was never the problem. The integration was.</p>

<p>An agentic operating system provides the missing layer: <strong>identity, permissions, memory, tool access, and governance</strong> — all wrapped in a framework that lets autonomous agents work within the boundaries your organisation sets. Without this, you're deploying intelligence without accountability.</p>

<h2>What This Means for Leaders</h2>

<p>If you're a CIO or CTO evaluating AI strategy right now, stop asking "which model should we use?" and start asking:</p>

<ul>
<li><strong>What's our orchestration layer?</strong> — How do agents discover, use, and chain tools across our stack?</li>
<li><strong>What's our governance model?</strong> — Who approves what an agent can do? How do we audit it?</li>
<li><strong>What's our trust architecture?</strong> — How do agents authenticate, what data can they access, and how do we enforce least privilege?</li>
</ul>

<p>The companies that answer these questions in 2026 will be the ones deploying hundreds of agents in 2027. Everyone else will still be running pilots.</p>

<h2>The Indian Enterprise Opportunity</h2>

<p>Having worked extensively with Indian enterprises, I see a unique advantage here. India's digital public infrastructure — UPI, Aadhaar, India Stack — has already demonstrated what happens when you build platforms, not just applications. The same thinking applied to agentic AI could leapfrog Western enterprises still stuck in vendor-by-vendor evaluations.</p>

<p>The enterprises I'm advising are already building internal agent platforms that are model-agnostic. They're not betting on OpenAI or Anthropic or Google — they're betting on their own orchestration capability. That's the right bet.</p>

<p><em>The future belongs to organisations that treat AI agents as first-class citizens in their architecture — with proper identity, governance, and operating systems. Everything else is just expensive experimentation.</em></p>`,
  },
  {
    slug: "india-it-surpasses-300-billion",
    title: "India's IT Industry Crosses $300 Billion — But the Real Story Is What Comes Next",
    excerpt:
      "The headline is impressive. The $300 billion milestone is real. But having spent two decades in this ecosystem, I can tell you — the firms that got us here aren't the same ones that will lead the next chapter. Here's why.",
    date: "April 1, 2026",
    category: "India Business",
    image: blogHero15,
    content: `<p>India's technology sector has officially surpassed $300 billion in revenue, growing 6.1% in the fiscal year ending March 2026. NASSCOM celebrated the milestone at their Technology and Leadership Forum in Mumbai. The numbers are real, and they're impressive.</p>

<p>But here's what the headlines miss: <strong>the growth engine is shifting</strong>. The traditional services model — body shops, time-and-material contracts, lift-and-shift migrations — is being disrupted by the very AI technology these firms are selling to clients.</p>

<h2>The AI Paradox for Indian IT</h2>

<p>I call it the services paradox: Indian IT firms are advising clients on AI-driven automation while their own business models depend on human headcount. Every AI agent that automates a workflow reduces the need for the very billable hours that drive revenue.</p>

<p>The firms that acknowledge this paradox honestly — and restructure around it — will lead the next era. Wipro's recent launch of an AI-Native Business unit under Nagendra Bandaru is exactly the kind of move I'm watching. It signals willingness to cannibalise your own model before someone else does.</p>

<h2>What the $300B Milestone Really Means</h2>

<p><strong>For investors:</strong> Look beyond revenue growth. Ask about AI revenue mix, automation rates, and revenue-per-employee trends. The firms growing revenue while growing headcount proportionally are running the old playbook.</p>

<p><strong>For enterprise buyers:</strong> Your Indian IT partners are in transition. The best ones will bring you AI-native delivery models that are genuinely better and cheaper. The rest will wrap AI buzzwords around the same staffing model.</p>

<p><strong>For talent:</strong> The reskilling race is real. TCS, Infosys, and Wipro are all retraining hundreds of thousands of employees. If you're in IT services and not actively building AI skills, your window is narrowing fast.</p>

<h2>The IP Question</h2>

<p>HCL's Roshni Nadar Malhotra put it perfectly: India must shift from a services-led to an IP-led tech model. I've been saying this for years. The services model built incredible scale, but the next $300 billion must come from products, platforms, and intellectual property — not just labour arbitrage.</p>

<p><em>India's IT industry didn't just hit a milestone — it hit an inflection point. The next decade won't be won by the biggest firms. It'll be won by the bravest ones.</em></p>`,
  },
  {

    slug: "sap-joule-for-developers",
    title: "SAP Joule for Developers: Your AI Copilot Just Got Real",
    excerpt:
      "SAP's generative AI assistant Joule is no longer a boardroom buzzword — it's becoming a developer's daily companion. Here's what it actually means for the people writing the code.",
    date: "March 20, 2026",
    category: "Enterprise Tech",
    image: blogHero13,
    content: `<p>Let's be honest — when SAP first announced Joule, most developers I spoke with shrugged. "Another enterprise AI chatbot," they said. "Probably answers HR questions and summarizes meetings." I get it. We've all been burned by demos that look magical on stage and feel clunky in practice.</p>

<p>But here's the thing: Joule has quietly grown into something genuinely useful for developers. Not in a "replace your job" way — in a "save you from drowning in ABAP documentation at 11 PM" way. And that distinction matters.</p>

<h2>What Joule Actually Does (Without the Marketing Spin)</h2>

<p>At its core, Joule is SAP's generative AI copilot embedded across the SAP ecosystem — S/4HANA Cloud, BTP, Build Code, SuccessFactors, and more. For developers specifically, the most relevant surface is <strong>SAP Build Code</strong>, where Joule acts as an in-context coding assistant.</p>

<p>Think of it as having a colleague who has read every SAP programming guide, every API reference, every best-practice document — and can explain things in plain English (or generate code) when you need it. It's not perfect. But neither is Stack Overflow at 2 AM, and we've all relied on that.</p>

<h2>Code Generation That Understands SAP Context</h2>

<p>This is where Joule differentiates itself from generic AI coding tools. GitHub Copilot is brilliant — but it doesn't know your CDS views, your RAP business objects, or your CAP service definitions. Joule does.</p>

<p>When you're building a Fiori Elements app on the SAP Business Application Studio, Joule can:</p>

<ul>
<li><strong>Generate CDS data models</strong> — describe your entity in natural language, and it scaffolds the annotations, associations, and compositions</li>
<li><strong>Write CAP service handlers</strong> — including before/after hooks, validations, and custom logic</li>
<li><strong>Create ABAP classes and methods</strong> — with proper exception handling and SAP naming conventions</li>
<li><strong>Suggest Fiori annotations</strong> — line items, selection fields, facets — the stuff that used to require endless trial-and-error</li>
</ul>

<p>I recently watched a developer use Joule to generate a draft approval workflow in CAP that would have taken half a day to wire up manually. It wasn't flawless — the authorization checks needed tweaking — but the structure was solid. That's the point. It gets you 70-80% there, and the last mile is where your expertise shines.</p>

<h2>The Developer Experience: Honest Assessment</h2>

<p>Let me be candid about what works and what doesn't.</p>

<p><strong>What works well:</strong></p>
<ul>
<li>Boilerplate generation for CDS, CAP, and ABAP — this alone saves hours</li>
<li>Explaining complex SAP APIs and configurations in context</li>
<li>Suggesting unit test scaffolds for your business logic</li>
<li>Navigating the labyrinth of SAP BTP services — "How do I connect my CAP app to SAP HANA Cloud?" gets a genuinely helpful step-by-step response</li>
</ul>

<p><strong>What still needs work:</strong></p>
<ul>
<li>Complex cross-module integrations — Joule sometimes hallucinates API endpoints that don't exist</li>
<li>Legacy system context — if you're on an older S/4 release, the suggestions may not match your version</li>
<li>Custom namespace awareness — it doesn't always know about your Z-tables or custom objects (though this is improving with grounding)</li>
</ul>

<p>The pattern I've seen work best: use Joule for the scaffolding and the "how do I do X in SAP" questions, but always review what it generates. Trust, but verify. Same rule as any copilot.</p>

<h2>Why This Matters More Than You Think</h2>

<p>Here's the bigger picture that many developers miss: SAP is betting its entire platform future on AI-assisted development. Joule isn't a side project — it's becoming the primary interface for how people interact with SAP's technology stack.</p>

<p>That has implications:</p>

<p><strong>1. The learning curve flattens.</strong> SAP has always had a steep onramp. Joule doesn't eliminate the complexity, but it makes it navigable. A junior developer can ask "How do I implement a side-effect in RAP?" and get a working example — not a 47-page PDF.</p>

<p><strong>2. ABAP gets a second life.</strong> There's been a narrative that ABAP is dying. Joule generating clean ABAP Cloud code actually makes the language more accessible to a new generation of developers who might otherwise have avoided it.</p>

<p><strong>3. BTP adoption accelerates.</strong> The biggest barrier to SAP BTP adoption has been complexity. When Joule can walk you through setting up a multi-tenant SaaS application step by step, that barrier drops significantly.</p>

<h2>The Competitive Landscape</h2>

<p>SAP isn't operating in a vacuum. Microsoft has Copilot deeply embedded in Azure and Dynamics. Salesforce has Einstein GPT. Oracle is building AI into Fusion Cloud. The question isn't whether enterprise AI copilots will exist — it's whose ecosystem you're building in.</p>

<p>Joule's advantage is <strong>depth of SAP context</strong>. No generic model understands the nuances of SAP's data model, authorization concepts, and business process semantics the way a purpose-built assistant can. That's a moat — but only if SAP keeps investing in making Joule genuinely useful rather than just impressive in demos.</p>

<h2>What I'd Tell a Developer Today</h2>

<p>If you're an SAP developer and you haven't tried Joule in Build Code yet — do it this week. Not because it's going to transform your life overnight, but because the developers who learn to work effectively with AI assistants now will have a significant edge in 12-18 months.</p>

<p>The craft of software development isn't going away. But the craft is evolving. The best developers I know aren't threatened by AI — they're using it to eliminate the tedious parts so they can focus on the interesting problems. Architecture decisions. Business logic that actually requires domain expertise. Performance optimization. The stuff machines are still bad at.</p>

<p>Joule is a tool. Like any tool, its value depends on the hands using it. But it's a tool that's getting better fast — and in the SAP ecosystem, it's becoming one you can't afford to ignore.</p>

<p><em>The future of SAP development isn't AI replacing developers. It's developers who use AI replacing those who don't.</em></p>`,
  },
  {
    slug: "agentic-competition-between-anthropic-openai-and-others",
    title: "The Agentic AI Arms Race: Who I'm Watching — and Why It Matters",
    excerpt:
      "I've spent the last six months tracking how Anthropic, OpenAI, and Google are racing to build AI that doesn't just think — it acts. Here's what I've learned from conversations with enterprise leaders navigating this shift.",
    date: "March 17, 2026",
    category: "AI & Innovation",
    image: blogHero12,
    content: `<p>Six months ago, a CXO I advise asked me point-blank: "Harish, should we go all-in on OpenAI or hedge with Anthropic?" My answer surprised him: "Neither. Go all-in on your own orchestration layer." That conversation sparked a deeper investigation into the agentic AI arms race — and what I've learned has reshaped how I advise every enterprise client.</p>

<h2>Why I Started Paying Attention</h2>

<p>I've been in enterprise technology long enough to recognise a genuine platform shift when I see one. Cloud computing was one. Mobile was one. Agentic AI — systems that don't just think but <strong>act</strong> — is the next. The difference this time? The speed. What took cloud a decade is happening in months.</p>

<p>I've had dozens of conversations with enterprise leaders over the past six months, and the pattern is clear: everyone is experimenting, but almost nobody has a coherent strategy for <strong>which</strong> agentic platform to bet on. That's a problem — and an opportunity for those who think clearly.</p>

<h2>How I Evaluate the Key Players</h2>

<h3>OpenAI: Distribution Is Their Moat</h3>

<p>I've used OpenAI's tools extensively in advisory engagements. Their integration with Microsoft 365, Salesforce, and SAP gives them a distribution advantage that's hard to overstate. For enterprises already deep in the Microsoft ecosystem — which is most of my clients — OpenAI is the path of least resistance.</p>

<p>But here's what I tell leaders: path of least resistance isn't always the path of greatest value. OpenAI moves fast, sometimes too fast. I've seen agentic workflows break after API updates with no warning. For mission-critical enterprise use, that instability is a real concern.</p>

<h3>Anthropic: The One I Trust Most for Regulated Industries</h3>

<p>When I'm advising clients in financial services or healthcare, Anthropic's Claude is increasingly my recommendation. Their safety-first philosophy isn't a marketing angle — it's an engineering discipline. In agentic settings, where a single hallucination can cascade into costly errors, reliability beats raw intelligence every time.</p>

<p>I recently watched a demo where Claude correctly refused to execute a potentially harmful database operation, even when explicitly instructed. That kind of responsible autonomy is what enterprise clients actually need — not the flashiest model, but the most trustworthy one.</p>

<h3>Google DeepMind: The Sleeping Giant</h3>

<p>Google has the infrastructure, the data, and the distribution. What they lack is focus. I've sat in briefings where Google presented three different agentic strategies from three different product teams. That's not a strategy — that's a portfolio of experiments. But when Google gets focused, they're formidable.</p>

<h3>Open Source: The Dark Horse I'm Betting On</h3>

<p>For enterprises I advise who care about data sovereignty — especially Indian and European clients — open-source agentic frameworks running on private infrastructure are increasingly attractive. Meta's Llama and Mistral offer something the frontier labs can't: <strong>full control and customization</strong>.</p>

<h2>What I Tell My Clients</h2>

<p>After six months of deep research, here's my framework for enterprise leaders:</p>

<p><strong>1. Don't pick a winner — build for portability.</strong> The labs that lead today may not lead in 18 months. Build your agentic infrastructure to be model-agnostic.</p>

<p><strong>2. Prioritise reliability over intelligence.</strong> A model that works correctly 95% of the time and catastrophically fails 5% is unsuitable for enterprise deployment. Test rigorously before you scale.</p>

<p><strong>3. Invest in governance now, not later.</strong> Every enterprise I've seen that delayed AI governance has paid for it — in data leaks, compliance issues, or plain embarrassment. Governance isn't a brake on innovation; it's the road you drive on.</p>

<p><strong>4. Treat this like the cloud wars — because it is.</strong> The choice of AI provider will be as consequential as cloud provider was a decade ago. Choose thoughtfully.</p>

<p><em>The agentic future isn't coming — it's here. The question isn't which lab will win. It's whether your organisation is building the capability to thrive regardless of who wins.</em></p>`,
  },
  {
    slug: "agentic-ai-in-sap-s4hana-towards-autonomous-business-processes",
    title: "Agentic AI in SAP S/4HANA: What I See Coming Next",
    excerpt:
      "Having worked with SAP ecosystems for years, I can tell you — agentic AI isn't a feature you'll toggle on tomorrow. But the architecture is shifting beneath our feet, and the leaders who see it now will be miles ahead.",
    date: "March 12, 2026",
    category: "AI & Innovation",
    image: blogHero11,
    content: `<p>Let me be upfront: "Agentic AI" isn't a button you can press within SAP S/4HANA today. But having worked deeply in the SAP ecosystem for years — advising enterprises on S/4HANA transformations, sitting through countless roadmap sessions, and watching how SAP invests — I can tell you the architecture is shifting beneath our feet.</p>

<h2>What I See Happening on the Ground</h2>

<p>Last quarter, I was advising a large manufacturing client on their S/4HANA migration. Their biggest pain point wasn't the technical lift — it was the sheer volume of manual decisions their operations team made daily. Thousands of micro-decisions on inventory, scheduling, and vendor payments. It hit me: this is exactly where agentic AI will transform S/4HANA.</p>

<p>Imagine a system that doesn't just flag an invoice discrepancy but autonomously resolves it — reaching out to the supplier, checking contract terms, adjusting the payment schedule — all within guardrails you've defined. That's not science fiction. The building blocks exist today in SAP BTP, Joule, and the embedded AI services. What's missing is the orchestration layer that chains them together autonomously.</p>

<h2>Where I'm Advising Clients to Prepare</h2>

<p><strong>Intelligent RPA on Steroids:</strong> Current SAP RPA is rule-based and brittle. I've watched bots fail the moment a process changes slightly. Agentic AI elevates this — bots that handle exceptions, learn from failures, and adapt without reprogramming. One of my clients piloted this approach with invoice processing, and exception handling time dropped 70%.</p>

<p><strong>Autonomous Planning:</strong> APO and IBP already offer sophisticated planning. But I've seen planning teams spend days adjusting production schedules when supply chains hiccup. An agentic planning engine that dynamically adjusts in real-time — reacting to demand shifts, logistics delays, and market conditions — would be transformative.</p>

<p><strong>Self-Healing Finance:</strong> Beyond basic automation, I envision agentic systems managing reconciliation, fraud detection, and cash flow optimization within defined financial guidelines. One CFO I advise described it as "having a tireless financial controller who never sleeps and never misses a pattern."</p>

<h2>The Honest Challenges</h2>

<p>I won't sugarcoat this. There are real obstacles:</p>

<p><strong>Data Quality:</strong> Every S/4HANA implementation I've seen has data issues. Agentic AI amplifies both good and bad data. If your master data is messy, autonomous agents will make autonomous mistakes — at scale.</p>

<p><strong>Trust:</strong> Getting a CFO to trust an AI agent with payment decisions requires explainability and auditability that most AI systems don't yet provide. I spend as much time on governance frameworks as on technology selection.</p>

<p><strong>Skills Gap:</strong> The intersection of "deep SAP knowledge" and "AI/ML expertise" is a tiny Venn diagram. Building this talent pool is a multi-year investment most organisations haven't started.</p>

<h2>My Advice to SAP Leaders</h2>

<p>Don't wait for SAP to deliver a fully agentic S/4HANA. Start building the muscle now. Identify three to five high-volume, rules-heavy processes in your S/4HANA landscape. Experiment with Joule, BTP AI services, and intelligent RPA. Build your governance framework before you need it.</p>

<p><em>The journey towards agentic AI in S/4HANA is underway. The leaders who start preparing today — even imperfectly — will be miles ahead when SAP delivers the full vision. The ones waiting for perfection will be left playing catch-up.</em></p>`,
  },
  {
    slug: "the-human-side-of-leadership",
    title: "The Human Side of Leadership: What 20 Years Taught Me That No MBA Could",
    excerpt:
      "Early in my career, I thought leadership was about having the sharpest strategy in the room. I was wrong. The best leaders I've worked with — and the ones I aspire to be — lead with something no framework can teach.",
    date: "March 9, 2026",
    category: "Leadership",
    image: blogHero4,
    content: `<p>We've been sold a myth about leadership. The myth says leaders are decisive, unshakeable, and always in control. They stand at the front of the room with a clear vision and an unwavering voice. But the leaders who actually change things — who build lasting teams and meaningful cultures — look nothing like that myth.</p>

<p>The best leaders I've encountered share a quiet trait: they lead with their humanity first. They ask questions more than they give answers. They admit when they don't know. They remember that every person on their team carries a life far more complex than any org chart could capture.</p>

<blockquote>Leadership is not about being in charge. It is about taking care of those in your charge.</blockquote>

<h2>Vulnerability as Strength</h2>

<p>There's a persistent fear in leadership that showing vulnerability is showing weakness. But vulnerability — the willingness to say "I got that wrong" or "I need help" — is actually the foundation of trust. When a leader is honest about their limitations, it gives everyone else permission to be human too.</p>

<p>This doesn't mean leading without confidence. It means leading with honesty. Confidence built on pretense is fragile. Confidence built on self-awareness is unshakeable.</p>

<h2>The Power of Listening</h2>

<p>Most leadership training focuses on communication — how to speak clearly, how to present persuasively, how to command a room. But the most transformative leadership skill is listening. Not the performative kind where you wait for your turn to speak, but deep listening — the kind where you genuinely try to understand what someone means beneath what they're saying.</p>

<p>When people feel truly heard, something shifts. They become more engaged, more creative, more willing to take risks. Listening is not passive. It is one of the most active and generous things a leader can do.</p>

<h2>Leading Through Uncertainty</h2>

<p>The hardest moments of leadership aren't the crises with clear solutions. They're the long stretches of ambiguity — when the right path isn't obvious, when the data conflicts, when the team is tired and looking to you for clarity you don't yet have.</p>

<p>In these moments, the human leader doesn't pretend to have answers. They name the uncertainty honestly, they hold space for discomfort, and they keep showing up. Sometimes leadership is simply the act of not disappearing when things get hard.</p>

<h2>Building a Culture of Care</h2>

<p>Culture isn't built in mission statements or company retreats. It's built in the small moments — how you respond when someone misses a deadline, whether you notice when a team member seems off, how you handle disagreement. These micro-interactions are where leadership actually lives.</p>

<p>The human side of leadership is messy, slow, and rarely celebrated in business books. But it's the only kind that endures. Because at the end of the day, people don't remember the strategy decks or the quarterly targets. They remember how you made them feel.</p>`,
  },
  {
    slug: "the-future-of-work-how-leaders-must-adapt-to-the-post-ai-era",
    title: "The Post-AI Leader: Three Shifts I'm Making in How I Think About Work",
    excerpt:
      "AI isn't coming — it's here. And it's forcing me to rethink everything I believed about what makes a leader valuable. Here are the three shifts I'm making, and why every leader should too.",
    date: "March 8, 2026",
    category: "AI & Innovation",
    image: blogHero6,
    content: `<p>AI isn't coming — it's here. And honestly? It's forced me to rethink assumptions I've held for twenty years about what makes a leader valuable. I used to believe my edge was information access, analytical speed, and pattern recognition. AI does all three better than I ever could. So what's left?</p>

<p>Over the past year, I've been deliberately reshaping how I lead, advise, and think about work. Here are the three shifts I'm making — and why I believe every leader must make them too.</p>

<h2>Shift 1: From Managing Tasks to Leading Meaning</h2>

<p>Early in my career, I was the task-master. I prided myself on knowing every detail, every deadline, every dependency. AI has made that role obsolete. When an AI agent can track, prioritise, and even execute routine tasks, the leader's job shifts fundamentally: from managing <strong>what</strong> gets done to leading <strong>why</strong> it matters.</p>

<p>I noticed this shift firsthand when I started using AI tools to handle project tracking for a client engagement. Suddenly, my value wasn't in the status updates — it was in the conversations about purpose, direction, and culture that the team desperately needed. Those conversations had been crowded out by task management. AI gave me the space to lead.</p>

<h2>Shift 2: From Information Hoarding to Insight Synthesis</h2>

<p>I used to be the person in the room who had read everything. That was my superpower. Now? AI can summarise any document, research any topic, and present any data set faster than I can open a PDF. My new superpower is synthesis — connecting dots across domains, reading the human subtext behind the data, and making judgment calls that require wisdom, not just information.</p>

<p>Last month, an AI tool gave a client's leadership team a perfectly structured competitive analysis. It was accurate, comprehensive, and completely useless — because it missed the political dynamics between two business units that would torpedo any strategy. That's where human insight still wins.</p>

<h2>Shift 3: From Efficiency Worship to Innovation Courage</h2>

<p>For decades, I optimised for efficiency. Lean processes, tight timelines, minimal waste. But efficiency is now a commodity — machines will always be more efficient than humans. The new competitive advantage is innovation courage: the willingness to imagine what doesn't exist and the conviction to pursue it before the ROI is obvious.</p>

<p>I'm learning to be uncomfortable with inefficiency in the pursuit of breakthrough thinking. My best ideas — and the best ideas I've seen from teams I lead — came from conversations that looked like "wasted time" on a Gantt chart but were actually the most productive hours of the quarter.</p>

<p><em>The post-AI leader isn't competing with machines. They're doing the things machines can't: creating meaning, synthesising wisdom, and having the courage to bet on the future before the data says it's safe.</em></p>`,
  },
  {
    slug: "the-art-of-strategic-decision-making-in-modern-business",
    title: "How I Make Hard Decisions — And What I've Learned from Getting Them Wrong",
    excerpt:
      "I've made decisions that turned businesses around. I've also made ones I'd take back in a heartbeat. Over time, I've developed a framework that helps me cut through noise — here's what it looks like.",
    date: "March 8, 2026",
    category: "Strategy",
    image: blogHero8,
    content: `<p>There's a decision I made seven years ago that still keeps me up at night. I recommended a client pursue an aggressive digital transformation timeline — thirteen months instead of eighteen. On paper, the logic was sound. In practice, it nearly broke the organisation. The technology worked. The people didn't follow. I'd optimised for speed and ignored readiness.</p>

<p>That failure taught me more about strategic decision-making than any business school case study ever could. Here's what I've learned since.</p>

<h2>My Framework: Clarity, Data, Alignment, Learning</h2>

<p><strong>Clarity of Purpose:</strong> Every major decision I make now starts with one question: "What are we actually solving for?" I've watched leadership teams spend weeks debating solutions before agreeing on the problem. I now refuse to move forward until the purpose is crystal clear — even if it slows things down.</p>

<p><strong>Data-Informed, Not Data-Driven:</strong> I used to worship data. If the numbers said go, I went. But I've learned that data is a flashlight, not a GPS. It illuminates what's in front of you but can't see around corners. The best decisions I've made combined hard data with soft signals — body language in a room, the hesitation in a CEO's voice, the pattern I'd seen play out at three other companies.</p>

<p><strong>Stakeholder Alignment:</strong> The decision I botched seven years ago failed because I didn't invest enough in alignment. The CTO was on board. The CHRO wasn't even consulted. Now I map stakeholders early, have the uncomfortable conversations upfront, and treat alignment as a prerequisite, not an afterthought.</p>

<p><strong>Iterative Learning:</strong> I've stopped treating decisions as permanent. The best strategists I know — and what I aspire to — treat decisions as hypotheses. You make the call, measure the result, and adjust. This approach turns every decision into a learning loop instead of a one-way bet.</p>

<h2>The Decisions I Got Right — And Why</h2>

<p>The best decision I ever made was advising a mid-size enterprise to delay their SAP migration by four months to invest in change management. Every technical advisor in the room disagreed with me. But I'd seen the same pattern before: brilliant technology, zero adoption. The delay cost money upfront and saved ten times that in avoided rework.</p>

<p><em>Good decisions aren't always popular. Great decisions aren't always comfortable. But the best decisions are always honest — about the data, about the risks, and about what you don't know.</em></p>`,
  },
  {
    slug: "building-high-performance-teams-lessons-from-the-best-organizations",
    title: "The Team That Changed How I Lead — And the Three Things That Made Them Exceptional",
    excerpt:
      "A few years ago, I inherited a team that was underperforming on every metric. Within a year, they were the highest-performing unit in the organisation. Here's what I learned about what actually builds great teams.",
    date: "March 8, 2026",
    category: "Teams",
    image: blogHero9,
    content: `<p>A few years ago, I inherited a team that nobody wanted. They'd missed targets for three consecutive quarters. Morale was in the basement. Two senior members were openly looking for exits. My predecessor had tried everything — new processes, new tools, new KPIs. Nothing worked.</p>

<p>Within twelve months, that same team was the highest-performing unit in the organisation. Same people. Same market. Same resources. What changed? Three things — and none of them were what I expected.</p>

<h2>1. I Stopped Fixing and Started Listening</h2>

<p>My instinct was to walk in with a plan. Instead, I spent my first three weeks doing nothing but listening. Not townhalls or surveys — one-on-one coffee conversations. No agenda. No note-taking. Just: "What's actually going on?"</p>

<p>What I heard broke every assumption I had. The team wasn't underperforming because they lacked skill or motivation. They were drowning in conflicting priorities from three different stakeholders, with no clear ownership. The problem wasn't the people — it was the system they were trapped in.</p>

<h2>2. I Made It Safe to Fail</h2>

<p>The team's previous culture punished mistakes harshly. So people stopped taking risks. Innovation died. Quality dropped. I explicitly told the team: "I need you to make mistakes faster. If you're not failing occasionally, you're not trying hard enough."</p>

<p>The first person to admit a mistake publicly, I praised in front of the entire team. Not for the mistake — for the courage to own it. Within a month, the team's communication transformed. People started raising issues early instead of hiding them. Problems that used to fester for weeks were resolved in days.</p>

<h2>3. I Built Peer Accountability, Not Top-Down Control</h2>

<p>I stopped being the single point of accountability. Instead, I paired team members across functions — each responsible for the other's success. The analytical thinker partnered with the creative one. The cautious planner paired with the bold executor. They didn't just complement each other — they pushed each other to be better.</p>

<p>This cognitive diversity, channeled through mutual accountability, produced solutions that no individual — including me — could have generated alone.</p>

<p><em>The lesson I carry from that team is simple but hard-won: great teams aren't built by great plans. They're built by leaders who create the conditions for ordinary people to do extraordinary work.</em></p>`,
  },
  {
    slug: "why-emotional-intelligence-is-the-most-underrated-leadership-skill",
    title: "The Skill Nobody Talks About in Boardrooms — But Should",
    excerpt:
      "I've watched brilliant strategists fail as leaders and seen quiet, empathetic managers build empires. The difference wasn't IQ or experience — it was emotional intelligence. Here's why I think it's the most undervalued weapon in a leader's arsenal.",
    date: "March 8, 2026",
    category: "Leadership",
    image: blogHero10,
    content: `<p>Let me tell you about the smartest person I ever worked with. Technically brilliant. Strategy was impeccable. Could out-analyse anyone in the room. And he was the worst leader I've ever seen.</p>

<p>His team was terrified of him. Not because he yelled — he never raised his voice. But because he made people feel small. He corrected publicly, praised rarely, and treated every conversation as a competition he needed to win. Within two years, every high-performer on his team had left. The ones who stayed were the ones who couldn't leave.</p>

<p>That experience taught me something I now consider the central truth of leadership: <strong>emotional intelligence isn't a nice-to-have — it's the whole game.</strong></p>

<h2>The Moment I Realised My Own EI Was Lacking</h2>

<p>Early in my career, I received feedback that stung: "Harish, people respect your intellect but they don't feel safe around you." I was confused. I wasn't harsh. I wasn't political. But I was so focused on being right that I'd forgotten to be kind. I was solving problems without seeing the people behind them.</p>

<p>That feedback changed my trajectory. I started paying attention to the emotional undercurrents in every meeting. Who was quiet? Who was tense? What wasn't being said? The more I tuned in, the better my decisions became — because I was finally working with full information, not just the data on the slide.</p>

<h2>What I've Learned About EI in Practice</h2>

<p><strong>Self-Awareness Is the Foundation:</strong> You can't manage what you don't recognise. I now start every high-stakes meeting with a mental check-in: What am I feeling? How is it affecting my judgment? This simple practice has saved me from reactive decisions more times than I can count.</p>

<p><strong>Empathy Isn't Agreement:</strong> The biggest misconception about empathy is that it means saying yes to everyone. It doesn't. It means understanding what someone is experiencing before you respond. I've had to deliver brutal feedback, shut down projects, and let people go. Empathy didn't change the decision — it changed how I delivered it. And that made all the difference.</p>

<p><strong>Composure Under Pressure Is Earned:</strong> I wasn't naturally calm under pressure. I learned it — through practice, through failure, through one particularly humbling moment where I lost my composure in front of a client's board and had to spend six months rebuilding trust. Now, when things get heated, I pause. I breathe. I ask a question instead of making a statement. It's not natural. But it works.</p>

<p><em>The leaders who last — who build things that endure — aren't the smartest in the room. They're the ones who make everyone else in the room smarter, braver, and more willing to bring their full selves to work.</em></p>`,
  },
  {
    slug: "effective-leadership-strategies-for-todays-business-world",
    title: "What I Tell First-Time Leaders: The Playbook Nobody Gives You",
    excerpt:
      "When I mentor young leaders, they always ask the same question: 'What do I actually do on Day 1?' Here's the honest answer I wish someone had given me twenty years ago.",
    date: "March 8, 2026",
    category: "Strategy",
    image: blogHero5,
    content: `<p>Every few months, a young leader — usually someone I'm mentoring — asks me the same question: "Harish, what do I actually do on Day 1?" They've read the leadership books. They've done the management training. But nobody gave them a playbook for the messy, human reality of leading a team for the first time.</p>

<p>Here's what I wish someone had told me twenty years ago.</p>

<h2>Rule 1: Your First Job Is to Listen, Not to Lead</h2>

<p>I made this mistake myself. I walked into my first leadership role with a hundred ideas and zero context. I launched three initiatives in my first week. Two were irrelevant. One actively damaged a relationship with a key stakeholder. If I'd spent that first week listening instead of leading, I'd have saved months of cleanup.</p>

<p>My advice to every first-time leader: spend your first two weeks in conversations, not in strategy sessions. Ask your team what's working, what's broken, and what they wish leadership understood. Then shut up and actually listen.</p>

<h2>Rule 2: Communicate the "Why" Relentlessly</h2>

<p>People don't resist change — they resist change they don't understand. I learned this managing a transformation programme where the technical plan was solid but nobody had explained why it mattered. The team executed grudgingly, and the result was mediocre. When I restarted the conversation with purpose — "Here's why this matters to our customers, to our team, to our future" — the same people delivered exceptional work.</p>

<h2>Rule 3: Build Leaders, Not Followers</h2>

<p>The biggest trap for new leaders is becoming indispensable. It feels good to be needed. But if your team can't function without you, you haven't built a team — you've built a dependency. I now measure my success as a leader by one metric: can this team thrive without me? If the answer is no, I've failed.</p>

<p><em>Leadership isn't a title. It's not a promotion. It's a daily practice of showing up for your people, telling them the truth, and building something bigger than yourself. Nobody gives you this playbook. You have to write it yourself, one honest mistake at a time.</em></p>`,
  },
  {
    slug: "5-essential-qualities-of-effective-leaders",
    title: "Five Traits I Look for in Every Leader I Hire — And Why Most Résumés Miss Them",
    excerpt:
      "After hiring and building leadership teams across industries, I've noticed the qualities that actually predict success aren't on any CV. Here are the five traits I've learned to look for — the hard way.",
    date: "March 7, 2026",
    category: "Leadership",
    image: blogHero7,
    content: `<p>After two decades of hiring, mentoring, and building leadership teams across industries and geographies, I've noticed something humbling: the qualities that actually predict leadership success are never on a CV. Degrees, certifications, years of experience — they tell you what someone has done, not who they are under pressure.</p>

<p>Here are the five traits I've learned to look for — each one taught to me by someone who either had it or painfully didn't.</p>

<h2>1. Intellectual Curiosity Over Intellectual Superiority</h2>

<p>I once hired a leader with a flawless résumé — top school, top firms, top results. Within six months, his team was in revolt. Why? He had answers for everything and questions about nothing. The best leaders I've worked with are relentlessly curious. They ask "why" more than they say "because." I now test for curiosity in every interview: "Tell me about something you changed your mind about recently." If they can't answer, that's my answer.</p>

<h2>2. Emotional Steadiness, Not Emotional Absence</h2>

<p>There's a difference between being calm and being cold. I've seen leaders who were so "composed" that their teams felt like they were working for a robot. The leaders who earn real loyalty are emotionally steady — they feel deeply but respond thoughtfully. One of my mentors used to say: "Feel everything. React to nothing." It took me years to understand that.</p>

<h2>3. The Courage to Be Unpopular</h2>

<p>The hardest leadership moments aren't the big dramatic crises. They're the quiet moments where you have to say no to someone powerful, or yes to something risky, or "I was wrong" in front of your entire team. I look for leaders who have a track record of making unpopular decisions — and can articulate why they'd make them again.</p>

<h2>4. The Ability to Build Other Leaders</h2>

<p>I've stopped being impressed by leaders who are surrounded by followers. I'm impressed by leaders who are surrounded by other leaders. The true test: when you leave, does the organisation get stronger or weaker? If it weakens, you weren't leading — you were performing.</p>

<h2>5. Genuine Commitment to Growth — Their Own and Others'</h2>

<p>The leaders who last are the ones who never stop learning. I've watched executives at the peak of their careers take courses, seek mentors, and ask for feedback from people twenty years their junior. That humility — the recognition that you're never finished growing — is the trait that connects all the others.</p>

<p><em>Résumés tell you where someone has been. These five traits tell you where they'll take you. I've learned to trust the traits over the credentials, every time.</em></p>`,
  },
];
