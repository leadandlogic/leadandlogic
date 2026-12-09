import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, RefreshCw, Trash2, Eye, EyeOff, Pin, PinOff, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

interface Row {
  id: string;
  title: string;
  source: string;
  source_url: string;
  description: string;
  category: string;
  harish_view: string;
  published_at: string;
  is_published: boolean;
  is_pinned: boolean;
}

interface LogRow {
  id: string;
  status: string;
  triggered_by: string;
  articles_inserted: number;
  candidates_considered: number;
  error_message: string | null;
  created_at: string;
}

const NewsAdmin = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [log, setLog] = useState<LogRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    setLoading(true);
    const [{ data: articles }, { data: logs }] = await Promise.all([
      supabase
        .from("news_articles")
        .select("*")
        .order("is_pinned", { ascending: false })
        .order("published_at", { ascending: false })
        .limit(50),
      supabase
        .from("news_refresh_log")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(10),
    ]);
    setRows((articles as Row[]) || []);
    setLog((logs as LogRow[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const togglePublished = async (r: Row) => {
    const { error } = await supabase
      .from("news_articles")
      .update({ is_published: !r.is_published })
      .eq("id", r.id);
    if (error) return toast.error(error.message);
    toast.success(r.is_published ? "Hidden from public" : "Published");
    load();
  };

  const togglePinned = async (r: Row) => {
    const { error } = await supabase
      .from("news_articles")
      .update({ is_pinned: !r.is_pinned })
      .eq("id", r.id);
    if (error) return toast.error(error.message);
    load();
  };

  const remove = async (r: Row) => {
    if (!confirm(`Delete "${r.title}"?`)) return;
    const { error } = await supabase.from("news_articles").delete().eq("id", r.id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    load();
  };

  const runNow = async () => {
    if (!confirm("Run the weekly news refresh now? This searches the web, runs AI, and may take up to a minute.")) return;
    setRefreshing(true);
    const { data, error } = await supabase.functions.invoke("refresh-news-and-views", {
      body: { triggered_by: "admin" },
    });
    setRefreshing(false);
    if (error) return toast.error(error.message);
    if (!data?.success) return toast.error(data?.error || "Refresh failed");
    toast.success(`Refresh complete — ${data.inserted ?? 0} new article(s) added`);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold">Weekly News Briefing</h2>
          <p className="font-body text-sm text-muted-foreground mt-1">
            Auto-refreshes every Monday at 06:00 UTC. {rows.length} article(s) total.
          </p>
        </div>
        <Button onClick={runNow} disabled={refreshing} variant="default" size="sm">
          {refreshing ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <RefreshCw className="w-4 h-4 mr-2" />
          )}
          Refresh now
        </Button>
      </div>

      {log.length > 0 && (
        <Card className="p-4">
          <p className="font-body text-xs uppercase tracking-wider text-muted-foreground mb-3">
            Recent refresh runs
          </p>
          <div className="space-y-2">
            {log.map((l) => (
              <div key={l.id} className="flex items-center gap-3 text-xs font-body">
                <span className="text-muted-foreground w-40">
                  {format(new Date(l.created_at), "MMM d, h:mm a")}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full font-semibold ${
                    l.status === "success"
                      ? "bg-green-100 text-green-800"
                      : l.status === "error"
                      ? "bg-destructive/15 text-destructive"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {l.status}
                </span>
                <span className="text-muted-foreground">{l.triggered_by}</span>
                <span className="text-foreground">
                  +{l.articles_inserted} / {l.candidates_considered} candidates
                </span>
                {l.error_message && (
                  <span className="text-destructive truncate flex-1">{l.error_message}</span>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading…</p>
      ) : rows.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="font-body text-muted-foreground">
            No auto-refreshed articles yet. Click <strong>Refresh now</strong> to fetch the first
            batch, or wait until the next Monday.
          </p>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/40">
              <tr className="text-left">
                <th className="p-3 font-body font-semibold">Article</th>
                <th className="p-3 font-body font-semibold">Category</th>
                <th className="p-3 font-body font-semibold">Date</th>
                <th className="p-3 font-body font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-border align-top">
                  <td className="p-3 max-w-xl">
                    <a
                      href={r.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display font-semibold text-foreground hover:text-primary inline-flex items-start gap-1"
                    >
                      {r.title}
                      <ExternalLink className="w-3 h-3 mt-1 shrink-0" />
                    </a>
                    <p className="font-body text-xs text-muted-foreground mt-1">{r.source}</p>
                  </td>
                  <td className="p-3 font-body text-xs">{r.category}</td>
                  <td className="p-3 font-body text-xs text-muted-foreground whitespace-nowrap">
                    {format(new Date(r.published_at), "MMM d")}
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-1 justify-end">
                      <Button
                        variant="ghost"
                        size="icon"
                        title={r.is_pinned ? "Unpin" : "Pin to top"}
                        onClick={() => togglePinned(r)}
                      >
                        {r.is_pinned ? (
                          <Pin className="w-4 h-4 text-primary" />
                        ) : (
                          <PinOff className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        title={r.is_published ? "Hide" : "Publish"}
                        onClick={() => togglePublished(r)}
                      >
                        {r.is_published ? (
                          <Eye className="w-4 h-4 text-primary" />
                        ) : (
                          <EyeOff className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Delete"
                        onClick={() => remove(r)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
};

export default NewsAdmin;
