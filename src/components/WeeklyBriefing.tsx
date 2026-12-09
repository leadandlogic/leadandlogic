import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

// Pool of category-aligned images the refresh job may assign
import imgAgenticAi from "@/assets/news-agentic-ai.jpg";
import imgAiStrategyChallenge from "@/assets/news-ai-strategy-challenge.jpg";
import imgCioAgenticEcosystem from "@/assets/news-cio-agentic-ecosystem.jpg";
import imgAiLeadership from "@/assets/news-ai-leadership.jpg";
import imgIndiaIt300b from "@/assets/news-india-it-300b.jpg";
import imgConsultingFirms from "@/assets/news-consulting-firms.jpg";
import imgAgenticWorkforce from "@/assets/news-agentic-workforce.jpg";
import imgLeadershipStrategy from "@/assets/news-leadership-strategy.jpg";
import imgMckinseyEbit from "@/assets/news-mckinsey-ebit.jpg";
import imgSapApacIndia from "@/assets/news-sap-apac-india.jpg";
import imgAutodeskPulseIndia from "@/assets/news-autodesk-pulse-india.jpg";
import imgGartnerInference from "@/assets/news-gartner-inference.jpg";
import imgUnitEconomics from "@/assets/news-unit-economics.jpg";
import imgSapTransformationEconomics from "@/assets/news-sap-transformation-economics.jpg";
import imgShadowAgents from "@/assets/news-shadow-agents.jpg";
import imgPlatformTeams from "@/assets/news-platform-teams.jpg";
import imgIdcIntegrationRoi from "@/assets/news-idc-integration-roi.jpg";
import imgIndustryAiPortfolio from "@/assets/news-industry-ai-portfolio.jpg";
import imgAbapMcpAssistant from "@/assets/news-abap-mcp-assistant.jpg";
import imgAgentSprawlGovernance from "@/assets/news-agent-sprawl-governance.jpg";
import imgAiCloudonomics from "@/assets/news-ai-cloudonomics.jpg";
import imgCioAiDependence from "@/assets/news-cio-ai-dependence.jpg";
import imgHartingRise from "@/assets/news-harting-rise.jpg";
import imgTrustedDataOperatingModels from "@/assets/news-trusted-data-operating-models.jpg";
import imgAiAdoptionProfitGap from "@/assets/news-ai-adoption-profit-gap.jpg";
import imgAiCredibilityGap from "@/assets/news-ai-credibility-gap.jpg";
import imgSustainableAiValue from "@/assets/news-sustainable-ai-value.jpg";
import imgZeroTrustAgents from "@/assets/news-zero-trust-agents.jpg";
import imgIndiaGovernance22 from "@/assets/news-india-governance-22.jpg";
import imgGovernancePace from "@/assets/news-governance-pace.jpg";
import imgClarityAgentic from "@/assets/news-clarity-agentic.jpg";
import imgTokenSpendFinops from "@/assets/news-token-spend-finops.jpg";
import imgUpiAgentRegistry from "@/assets/news-upi-agent-registry.jpg";
import imgOpenaiAiRules from "@/assets/news-openai-ai-rules.jpg";
import imgAgenticAttackSurface from "@/assets/news-agentic-attack-surface.jpg";
import imgSapServicesSupport from "@/assets/news-sap-services-support.jpg";

const IMAGE_MAP: Record<string, string> = {
  "news-agentic-ai.jpg": imgAgenticAi,
  "news-ai-strategy-challenge.jpg": imgAiStrategyChallenge,
  "news-cio-agentic-ecosystem.jpg": imgCioAgenticEcosystem,
  "news-ai-leadership.jpg": imgAiLeadership,
  "news-india-it-300b.jpg": imgIndiaIt300b,
  "news-consulting-firms.jpg": imgConsultingFirms,
  "news-agentic-workforce.jpg": imgAgenticWorkforce,
  "news-leadership-strategy.jpg": imgLeadershipStrategy,
  "news-mckinsey-ebit.jpg": imgMckinseyEbit,
  "news-sap-apac-india.jpg": imgSapApacIndia,
  "news-autodesk-pulse-india.jpg": imgAutodeskPulseIndia,
  "news-gartner-inference.jpg": imgGartnerInference,
  "news-unit-economics.jpg": imgUnitEconomics,
  "news-sap-transformation-economics.jpg": imgSapTransformationEconomics,
  "news-shadow-agents.jpg": imgShadowAgents,
  "news-platform-teams.jpg": imgPlatformTeams,
  "news-idc-integration-roi.jpg": imgIdcIntegrationRoi,
  "news-industry-ai-portfolio.jpg": imgIndustryAiPortfolio,
  "news-abap-mcp-assistant.jpg": imgAbapMcpAssistant,
  "news-agent-sprawl-governance.jpg": imgAgentSprawlGovernance,
  "news-ai-cloudonomics.jpg": imgAiCloudonomics,
  "news-cio-ai-dependence.jpg": imgCioAiDependence,
  "news-harting-rise.jpg": imgHartingRise,
  "news-trusted-data-operating-models.jpg": imgTrustedDataOperatingModels,
  "news-ai-adoption-profit-gap.jpg": imgAiAdoptionProfitGap,
  "news-ai-credibility-gap.jpg": imgAiCredibilityGap,
  "news-sustainable-ai-value.jpg": imgSustainableAiValue,
  "news-zero-trust-agents.jpg": imgZeroTrustAgents,
  "news-india-governance-22.jpg": imgIndiaGovernance22,
  "news-governance-pace.jpg": imgGovernancePace,
  "news-clarity-agentic.jpg": imgClarityAgentic,
  "news-token-spend-finops.jpg": imgTokenSpendFinops,
  "news-upi-agent-registry.jpg": imgUpiAgentRegistry,
  "news-openai-ai-rules.jpg": imgOpenaiAiRules,
  "news-agentic-attack-surface.jpg": imgAgenticAttackSurface,
  "news-sap-services-support.jpg": imgSapServicesSupport,
};


const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface DbArticle {
  id: string;
  title: string;
  source: string;
  source_url: string;
  description: string;
  category: string;
  harish_view: string;
  image_key: string;
  published_at: string;
  is_pinned: boolean;
}

const formatDate = (iso: string) => {
  const datePart = iso.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
  if (!datePart) return iso;
  const [y, m, d] = datePart.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

const HarishViewBadge = ({ view }: { view: string }) => (
  <div className="border-l-2 border-primary pl-4 mt-3">
    <span className="font-body text-xs font-semibold uppercase tracking-widest text-primary block mb-1">
      Harish's View
    </span>
    <p className="font-body text-sm italic text-foreground/80 leading-relaxed">"{view}"</p>
  </div>
);

const WeeklyBriefing = () => {
  const [articles, setArticles] = useState<DbArticle[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from("news_articles")
        .select("*")
        .eq("is_published", true)
        .order("is_pinned", { ascending: false })
        .order("published_at", { ascending: false })
        .limit(8);
      if (!cancelled) {
        const raw = (data as DbArticle[]) || [];
        // Newest first (pinned stays on top) so each weekly batch replaces last week's cards
        const ordered = raw.slice(0, 4);
        setArticles(ordered);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <section className="container mx-auto px-6 py-12">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span className="font-body text-sm">Loading this week's briefing…</span>
        </div>
      </section>
    );
  }

  if (!articles || articles.length === 0) {
    // First-run / no data — silently render nothing so the curated archive below shows
    return null;
  }

  return (
    <section className="bg-accent/30 border-y border-border py-14">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-1 bg-primary rounded-full" />
          <h2 className="font-display text-3xl font-semibold text-foreground">
            This Week's Briefing
          </h2>
          <span className="ml-2 text-xs font-body font-semibold uppercase tracking-[0.2em] text-primary bg-primary/10 px-2.5 py-1 rounded">
            Auto-updated weekly
          </span>
        </div>
        <p className="font-body text-sm text-muted-foreground mb-8 ml-16">
          Fresh CIO-relevant stories pulled from the global press every Monday — each with Harish's take.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a) => (
            <div
              key={a.id}
              className="border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors flex flex-col bg-background"
            >
              <a
                href={a.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="h-[160px] overflow-hidden">
                  <img
                    src={IMAGE_MAP[a.image_key] || imgAgenticAi}
                    alt={a.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-body font-semibold uppercase tracking-[0.15em] text-primary">
                      {a.category}
                    </span>
                    <span className="text-xs font-body text-muted-foreground">·</span>
                    <span className="text-xs font-body text-muted-foreground">
                      {formatDate(a.published_at)}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                    {a.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {a.description}
                  </p>
                  <p className="font-body text-xs text-primary font-medium">Source: {a.source} ↗</p>
                </div>
              </a>
              <div className="px-5 pb-5 mt-auto">
                <HarishViewBadge view={a.harish_view} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeeklyBriefing;
