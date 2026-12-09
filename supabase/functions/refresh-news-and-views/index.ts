// Weekly News & Views auto-refresh
// Triggered by pg_cron (Mondays 06:00 UTC) or by admin "Refresh now" button.
// Auth: x-refresh-secret header must match NEWS_REFRESH_SECRET.

import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-refresh-secret, x-cron-token",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const NEWS_REFRESH_SECRET = Deno.env.get("NEWS_REFRESH_SECRET")!;
const FIRECRAWL_API_KEY = Deno.env.get("FIRECRAWL_API_KEY")!;
const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY")!;

// Image asset names that already exist in src/assets/
const CATEGORY_IMAGE: Record<string, string> = {
  "Agentic AI": "news-agentic-ai.jpg",
  "Enterprise AI": "news-ai-strategy-challenge.jpg",
  "CIO Agenda": "news-cio-agentic-ecosystem.jpg",
  "AI Leadership": "news-ai-leadership.jpg",
  "Indian IT": "news-india-it-300b.jpg",
  "Consulting": "news-consulting-firms.jpg",
  "Workforce": "news-agentic-workforce.jpg",
  "Governance": "news-governance-pace.jpg",
  "Security": "news-zero-trust-agents.jpg",
  "SAP": "news-sap-transformation-economics.jpg",
  "FinOps": "news-token-spend-finops.jpg",
  "Strategy": "news-leadership-strategy.jpg",
};

function serverKeys(): string[] {
  const keys = [SERVICE_ROLE];
  try {
    const parsed = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    keys.push(...Object.values(parsed).filter((v): v is string => typeof v === "string"));
  } catch (_) { /* ignore */ }
  return keys.filter(Boolean);
}

interface SearchHit {
  url: string;
  title: string;
  description?: string;
  markdown?: string;
}

async function firecrawlSearch(query: string, limit = 8): Promise<SearchHit[]> {
  const res = await fetch("https://api.firecrawl.dev/v2/search", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${FIRECRAWL_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      limit,
      tbs: "qdr:w", // past week
      sources: ["news", "web"],
    }),
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Firecrawl search failed [${res.status}]: ${txt.slice(0, 300)}`);
  }
  const data = await res.json();
  const d = data.data ?? data;
  const items: any[] = Array.isArray(d) ? d : [...(d?.news || []), ...(d?.web || [])];
  return items
    .map((it: any) => ({
      url: it.url,
      title: it.title || it.name || "",
      description: it.description || it.snippet || "",
      markdown: it.markdown,
    }))
    .filter((it: SearchHit) => it.url && it.title);
}

async function aiCurate(candidates: SearchHit[]): Promise<any[]> {
  const list = candidates
    .map((c, i) => `${i + 1}. ${c.title}\n   URL: ${c.url}\n   ${c.description || ""}`)
    .join("\n\n");

  const system = `You are Harish Gupta — a senior technology leader and former CIO writing for an audience of CIOs and senior enterprise leaders. Your voice is direct, first-person, pragmatic, and grounded in real operating experience. You frame AI as an enterprise asset to be governed and scaled, not a toy. You write tight, opinionated commentary — never generic.

For each story below, decide if it is genuinely valuable for a CIO/CXO reader THIS WEEK (relevance to agentic AI, CIO agenda, enterprise transformation, governance, Indian IT/services, or AI leadership). Reject press-release fluff, listicles, and anything older than ~10 days.

Return the BEST 4-6 stories, each as:
{
  "index": <number from the input list>,
  "title": "<concise, faithful to source — max 110 chars>",
  "source": "<publisher name, e.g. 'CIO.com', 'The Register', 'Reuters'>",
  "category": "<one of: Agentic AI | Enterprise AI | CIO Agenda | AI Leadership | Indian IT | Consulting | Workforce | Governance | Strategy | Security | SAP | FinOps>",
  "description": "<2-3 sentence neutral summary of the story — 250-400 chars>",
  "harish_view": "<3-4 sentences in Harish's first-person voice — sharp, opinionated, with a concrete CIO takeaway. No hedging. No 'as a leader I believe'. Talk like a peer. 300-500 chars>"
}`;

  const story = {
    type: "object",
    additionalProperties: false,
    required: ["index", "title", "source", "category", "description", "harish_view"],
    properties: {
      index: { type: "integer" },
      title: { type: "string" },
      source: { type: "string" },
      category: { type: "string", enum: Object.keys(CATEGORY_IMAGE) },
      description: { type: "string" },
      harish_view: { type: "string" },
    },
  };
  const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${LOVABLE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-6-astra",
      reasoning: { effort: "low" },
      input: [
        { role: "system", content: system + "\nUse British spelling. Return the list in the 'stories' field." },
        { role: "user", content: `Candidate stories from the past week:\n\n${list}` },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "briefing",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            required: ["stories"],
            properties: { stories: { type: "array", items: story } },
          },
        },
      },
    }),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`AI gateway failed [${res.status}]: ${txt.slice(0, 300)}`);
  }
  const data = await res.json();
  const text = data.output_text ??
    (data.output || []).flatMap((o: any) => o.content || [])
      .filter((c: any) => c.type === "output_text").map((c: any) => c.text).join("");
  if (!text) throw new Error("AI returned no content (possible refusal)");
  const arr = JSON.parse(text).stories;
  if (!Array.isArray(arr)) throw new Error("AI did not return an array");
  return arr;
}

function imageFor(category: string): string {
  return CATEGORY_IMAGE[category] || "news-agentic-ai.jpg";
}

async function runRefresh(triggeredBy: string) {
  const supabase = createClient(SUPABASE_URL, SERVICE_ROLE);
  const batchId = crypto.randomUUID();

  const queries = [
    "CIO agentic AI enterprise governance",
    "enterprise AI agents deployment Fortune 500",
    "Indian IT services TCS Infosys Wipro AI",
    "CIO agenda digital transformation 2026",
    "agentic AI security identity enterprise",
  ];

  let allHits: SearchHit[] = [];
  for (const q of queries) {
    try {
      const hits = await firecrawlSearch(q, 6);
      allHits = allHits.concat(hits);
    } catch (e) {
      console.error("search failed", q, e);
    }
  }

  // Deduplicate by URL
  const seen = new Set<string>();
  const unique = allHits.filter((h) => {
    if (seen.has(h.url)) return false;
    seen.add(h.url);
    return true;
  });

  // Drop URLs already in DB
  const { data: existing } = await supabase
    .from("news_articles")
    .select("source_url");
  const existingUrls = new Set((existing || []).map((r: any) => r.source_url));
  const fresh = unique.filter((h) => !existingUrls.has(h.url));

  if (fresh.length === 0) {
    await supabase.from("news_refresh_log").insert({
      batch_id: batchId,
      triggered_by: triggeredBy,
      status: "no_new_candidates",
      articles_inserted: 0,
      candidates_considered: unique.length,
    });
    return { inserted: 0, considered: unique.length, message: "No new stories this week" };
  }

  // Cap candidates sent to AI to control cost
  const capped = fresh.slice(0, 25);
  const curated = await aiCurate(capped);

  const rows = curated
    .map((c: any) => {
      const src = capped[c.index - 1];
      if (!src) return null;
      return {
        title: c.title?.slice(0, 240) || src.title,
        source: c.source || new URL(src.url).hostname.replace("www.", ""),
        source_url: src.url,
        description: c.description || src.description || "",
        category: c.category || "Agentic AI",
        harish_view: c.harish_view || "",
        image_key: imageFor(c.category),
        is_published: true,
        is_pinned: false,
        refresh_batch_id: batchId,
      };
    })
    .filter(Boolean);

  if (rows.length === 0) {
    await supabase.from("news_refresh_log").insert({
      batch_id: batchId,
      triggered_by: triggeredBy,
      status: "ai_returned_empty",
      candidates_considered: capped.length,
    });
    return { inserted: 0, considered: capped.length };
  }

  const { error: insertErr } = await supabase
    .from("news_articles")
    .upsert(rows as any[], { onConflict: "source_url", ignoreDuplicates: true });

  if (insertErr) throw insertErr;

  await supabase.from("news_refresh_log").insert({
    batch_id: batchId,
    triggered_by: triggeredBy,
    status: "success",
    articles_inserted: rows.length,
    candidates_considered: capped.length,
  });

  return { inserted: rows.length, considered: capped.length, batchId };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    // Auth: cron passes x-refresh-secret; admin UI passes JWT (admin role required)
    const secret = req.headers.get("x-refresh-secret");
    const authHeader = req.headers.get("Authorization");
    let authorized = (!!secret && secret === NEWS_REFRESH_SECRET) ||
      (!!authHeader && serverKeys().some((k) => authHeader === `Bearer ${k}`)) ||
      (!!Deno.env.get("NEWS_CRON_TOKEN") && req.headers.get("x-cron-token") === Deno.env.get("NEWS_CRON_TOKEN"));

    if (!authorized && authHeader?.startsWith("Bearer ")) {
      const sb = createClient(SUPABASE_URL, Deno.env.get("SUPABASE_ANON_KEY")!, {
        global: { headers: { Authorization: authHeader } },
      });
      const token = authHeader.replace("Bearer ", "");
      const { data: claimsData } = await sb.auth.getClaims(token);
      const uid = claimsData?.claims?.sub;
      if (uid) {
        const admin = createClient(SUPABASE_URL, SERVICE_ROLE);
        const { data: roles } = await admin
          .from("user_roles")
          .select("role")
          .eq("user_id", uid)
          .eq("role", "admin")
          .maybeSingle();
        if (roles) authorized = true;
      }
    }

    if (!authorized) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }


    const body = await req.json().catch(() => ({}));
    const triggeredBy = body.triggered_by || "cron";

    const result = await runRefresh(triggeredBy);
    return new Response(JSON.stringify({ success: true, ...result }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("refresh failed", e);
    try {
      const supabase = createClient(SUPABASE_URL, SERVICE_ROLE);
      await supabase.from("news_refresh_log").insert({
        status: "error",
        triggered_by: "error",
        error_message: String(e?.message || e).slice(0, 2000),
      });
    } catch (_) {}
    return new Response(
      JSON.stringify({ success: false, error: String(e?.message || e) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
