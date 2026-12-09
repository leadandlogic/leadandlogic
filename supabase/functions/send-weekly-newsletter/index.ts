import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SITE_URL = "https://leadandlogic.blog";
const SITE_NAME = "Lead & Logic";
const SENDER_DOMAIN = "notify.leadandlogic.blog";
const FROM_ADDRESS = "Lead & Logic <newsletters@leadandlogic.blog>";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
}

// Curated Leadership Voice quotes (rotates weekly by ISO week)
const LEADERSHIP_VOICES = [
  { quote: "AI is not a project. It is the new operating system of the enterprise.", author: "Harish Gupta" },
  { quote: "The CIOs who win the next decade will treat AI as an asset class, not a tooling decision.", author: "Harish Gupta" },
  { quote: "Transformation that does not change how decisions get made is just a software upgrade.", author: "Harish Gupta" },
  { quote: "Speed without context is just expensive noise. Slow down to see the shape of the problem.", author: "Harish Gupta" },
  { quote: "Your data strategy is your AI strategy. There is no shortcut around that truth.", author: "Harish Gupta" },
];

// Curated News & Views (small set; rotates with the same week index)
const NEWS_AND_VIEWS = [
  { title: "Anthropic's enterprise push reshapes the agent market", url: "https://www.anthropic.com/news", source: "Anthropic" },
  { title: "Goldman: AI capex now exceeds telecom buildout of the late 1990s", url: "https://www.goldmansachs.com/insights", source: "Goldman Sachs" },
  { title: "SAP and the quiet rise of the AI-first ERP cutover", url: "https://news.sap.com/", source: "SAP News" },
  { title: "Why CIOs are rebuilding their data platforms — again", url: "https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights", source: "McKinsey" },
  { title: "The boardroom is finally asking the right AI questions", url: "https://hbr.org/topic/artificial-intelligence", source: "HBR" },
  { title: "Inside the new economics of AI datacenters", url: "https://www.economist.com/", source: "The Economist" },
];

function getISOWeek(d: Date): number {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

function rotate<T>(arr: T[], offset: number, count: number): T[] {
  const out: T[] = [];
  for (let i = 0; i < count; i++) out.push(arr[(offset + i) % arr.length]);
  return out;
}

function renderHtml(post: BlogPost, voice: { quote: string; author: string }, news: typeof NEWS_AND_VIEWS) {
  return `<!doctype html>
<html><body style="margin:0;padding:0;background:#ffffff;font-family:Georgia,'Times New Roman',serif;color:#2a2622;">
  <div style="max-width:600px;margin:0 auto;padding:32px 24px;">
    <div style="text-align:center;margin-bottom:32px;">
      <p style="font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#b65a3a;margin:0 0 6px;">The Weekly Edition</p>
      <h1 style="font-size:28px;margin:0;color:#2a2622;font-weight:700;">${SITE_NAME}</h1>
    </div>

    <div style="border-top:1px solid #e8dfd4;padding-top:28px;margin-bottom:36px;">
      <p style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#b65a3a;margin:0 0 8px;">${post.category}</p>
      <h2 style="font-size:24px;line-height:1.25;margin:0 0 12px;color:#2a2622;"><a href="${SITE_URL}/blog/${post.slug}" style="color:#2a2622;text-decoration:none;">${post.title}</a></h2>
      <p style="font-size:12px;color:#8a7f74;margin:0 0 16px;">${post.date}</p>
      <p style="font-size:16px;line-height:1.65;color:#3d3631;margin:0 0 24px;">${post.excerpt}</p>
      <a href="${SITE_URL}/blog/${post.slug}" style="display:inline-block;background:#b65a3a;color:#ffffff;padding:12px 24px;text-decoration:none;border-radius:4px;font-family:Arial,sans-serif;font-size:14px;font-weight:600;">Read the full piece →</a>
    </div>

    <div style="border-top:1px solid #e8dfd4;padding:28px 0;margin-bottom:24px;">
      <p style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#b65a3a;margin:0 0 16px;">Leadership Voice</p>
      <blockquote style="margin:0;padding:0 0 0 16px;border-left:3px solid #b65a3a;font-size:18px;line-height:1.5;font-style:italic;color:#2a2622;">"${voice.quote}"</blockquote>
      <p style="font-size:13px;color:#8a7f74;margin:10px 0 0 19px;">— ${voice.author}</p>
    </div>

    <div style="border-top:1px solid #e8dfd4;padding-top:28px;margin-bottom:32px;">
      <p style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#b65a3a;margin:0 0 16px;">News &amp; Views</p>
      ${news.map((n) => `
        <div style="margin-bottom:16px;">
          <a href="${n.url}" style="font-size:15px;line-height:1.4;color:#2a2622;text-decoration:none;font-weight:600;">${n.title}</a>
          <p style="font-size:12px;color:#8a7f74;margin:4px 0 0;">${n.source}</p>
        </div>
      `).join("")}
    </div>

    <div style="border-top:1px solid #e8dfd4;padding-top:24px;text-align:center;">
      <p style="font-size:13px;color:#8a7f74;margin:0 0 8px;">Forwarded this? <a href="${SITE_URL}/auth" style="color:#b65a3a;">Subscribe here</a>.</p>
      <p style="font-size:12px;color:#a89f94;margin:0;">${SITE_NAME} · Written by Harish Gupta</p>
    </div>
  </div>
</body></html>`;
}

function renderText(post: BlogPost, voice: { quote: string; author: string }, news: typeof NEWS_AND_VIEWS) {
  return `${SITE_NAME} · The Weekly Edition

${post.title}
${post.excerpt}
Read: ${SITE_URL}/blog/${post.slug}

Leadership Voice
"${voice.quote}" — ${voice.author}

News & Views
${news.map((n) => `- ${n.title} (${n.source}): ${n.url}`).join("\n")}

Subscribe: ${SITE_URL}/auth
${SITE_NAME} · Written by Harish Gupta`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  // --- AuthZ: require either the cron shared secret OR an admin JWT ---
  const cronSecret = Deno.env.get("NEWSLETTER_TRIGGER_SECRET");
  const providedSecret = req.headers.get("x-cron-secret");
  const authHeader = req.headers.get("Authorization") ?? "";

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;

  const secretOk = !!cronSecret && !!providedSecret && providedSecret === cronSecret;
  let adminOk = false;

  if (!secretOk && authHeader.startsWith("Bearer ")) {
    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: userData } = await userClient.auth.getUser();
    if (userData?.user) {
      const adminClient = createClient(supabaseUrl, serviceKey);
      const { data: roleRow } = await adminClient
        .from("user_roles")
        .select("role")
        .eq("user_id", userData.user.id)
        .eq("role", "admin")
        .maybeSingle();
      adminOk = !!roleRow;
    }
  }

  if (!secretOk && !adminOk) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const supabase = createClient(supabaseUrl, serviceKey);

    let body: { postSlug?: string; triggeredBy?: string } = {};
    try { body = await req.json(); } catch (_) {}

    const post: BlogPost = {
      slug: "ai-first-sap-s4hana-greenfield",
      title: "Dear CIO: Stop Running SAP S/4HANA Programs the Old Way",
      excerpt:
        "If you are about to greenlight a greenfield SAP S/4HANA program in 2026 and your plan looks the same as it did in 2019, we need to talk. AI-first is not a slide in the methodology deck — it is the methodology.",
      date: "May 5, 2026",
      category: "SAP & AI Strategy",
    };

    const week = getISOWeek(new Date());
    const voice = LEADERSHIP_VOICES[week % LEADERSHIP_VOICES.length];
    const news = rotate(NEWS_AND_VIEWS, week * 3, 3);

    const { data: subs, error: subsErr } = await supabase
      .from("profiles")
      .select("email, display_name")
      .eq("newsletter_opt_in", true)
      .not("email", "is", null);

    if (subsErr) throw subsErr;

    const html = renderHtml(post, voice, news);
    const text = renderText(post, voice, news);
    const subject = `${SITE_NAME} · ${post.title}`;
    const triggeredBy = body.triggeredBy ?? "cron";

    let queued = 0;
    const errors: string[] = [];
    for (const sub of subs ?? []) {
      if (!sub.email) continue;
      const messageId = `newsletter-${week}-${Date.now()}-${sub.email}`;
      const payload = {
        message_id: messageId,
        to: sub.email,
        from: FROM_ADDRESS,
        sender_domain: SENDER_DOMAIN,
        subject,
        html,
        text,
        purpose: "transactional",
        label: "weekly_newsletter",
        idempotency_key: messageId,
        queued_at: new Date().toISOString(),
      };

      const { error: enqErr } = await supabase.rpc("enqueue_email", {
        queue_name: "transactional_emails",
        payload,
      });
      if (enqErr) {
        console.error("Failed to enqueue newsletter", { email: sub.email, error: enqErr.message });
        errors.push(enqErr.message);
        continue;
      }

      await supabase.from("email_send_log").insert({
        message_id: messageId,
        template_name: "weekly_newsletter",
        recipient_email: sub.email,
        status: "pending",
        metadata: { week, triggeredBy },
      });

      queued++;
    }

    if (errors.length > 0) {
      throw new Error(`Failed to enqueue ${errors.length} newsletter email(s): ${errors[0]}`);
    }

    return new Response(
      JSON.stringify({ ok: true, queued, totalSubscribers: subs?.length ?? 0, week, triggeredBy }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("send-weekly-newsletter error", msg);
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
