import { useEffect, useMemo, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import NewsAdmin from "@/components/admin/NewsAdmin";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Trash2, Download, Mail, Users, MessageSquare, Send, Loader2, RefreshCw, CheckCircle2, AlertCircle, Clock, Ban } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

interface Profile {
  id: string;
  display_name: string | null;
  email: string | null;
  newsletter_opt_in: boolean;
  created_at: string;
}

interface CommentRow {
  id: string;
  content: string;
  created_at: string;
  user_id: string;
  blog_slug: string;
  display_name: string | null;
}

interface SendLogRow {
  id: string;
  message_id: string | null;
  template_name: string;
  recipient_email: string;
  status: string;
  error_message: string | null;
  created_at: string;
}

const Admin = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [comments, setComments] = useState<CommentRow[]>([]);
  const [sendLog, setSendLog] = useState<SendLogRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [logLoading, setLogLoading] = useState(false);
  const [sending, setSending] = useState(false);

  const loadAll = async () => {
    setLoading(true);
    const [{ data: p }, { data: c }] = await Promise.all([
      supabase.from("profiles").select("id, display_name, email, newsletter_opt_in, created_at").order("created_at", { ascending: false }),
      supabase.from("comments").select("id, content, created_at, user_id, blog_slug").order("created_at", { ascending: false }),
    ]);
    setProfiles((p as Profile[]) ?? []);
    if (c && c.length > 0) {
      const userIds = [...new Set(c.map((x) => x.user_id))];
      const { data: names } = await supabase.rpc("get_public_display_names", { _user_ids: userIds });
      const nameMap = new Map((names ?? []).map((n: { id: string; display_name: string | null }) => [n.id, n.display_name]));
      setComments(c.map((x) => ({ ...x, display_name: nameMap.get(x.user_id) ?? "Reader" })));
    } else {
      setComments([]);
    }
    setLoading(false);
  };

  const loadSendLog = async () => {
    setLogLoading(true);
    const { data, error } = await supabase
      .from("email_send_log")
      .select("id, message_id, template_name, recipient_email, status, error_message, created_at")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) {
      toast.error(error.message);
      setLogLoading(false);
      return;
    }
    // Deduplicate by message_id, keeping latest row (data is already DESC)
    const seen = new Set<string>();
    const deduped: SendLogRow[] = [];
    for (const row of (data as SendLogRow[]) ?? []) {
      const key = row.message_id ?? row.id;
      if (seen.has(key)) continue;
      seen.add(key);
      deduped.push(row);
    }
    setSendLog(deduped);
    setLogLoading(false);
  };

  useEffect(() => {
    if (isAdmin) {
      loadAll();
      loadSendLog();
    }
  }, [isAdmin]);

  const stats = useMemo(() => ({
    readers: profiles.length,
    subscribers: profiles.filter((p) => p.newsletter_opt_in).length,
    comments: comments.length,
  }), [profiles, comments]);

  const newsletterLog = useMemo(
    () => sendLog.filter((r) => r.template_name === "weekly-newsletter"),
    [sendLog],
  );

  const newsletterStats = useMemo(() => {
    const counts = { total: 0, sent: 0, pending: 0, failed: 0, suppressed: 0 };
    for (const r of newsletterLog) {
      counts.total++;
      if (r.status === "sent") counts.sent++;
      else if (r.status === "pending") counts.pending++;
      else if (r.status === "dlq" || r.status === "failed" || r.status === "bounced" || r.status === "complained") counts.failed++;
      else if (r.status === "suppressed") counts.suppressed++;
    }
    return counts;
  }, [newsletterLog]);

  // Group newsletter sends into "runs" by 5-minute window
  const newsletterRuns = useMemo(() => {
    const runs: { runAt: Date; rows: SendLogRow[] }[] = [];
    const sorted = [...newsletterLog].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
    for (const row of sorted) {
      const t = new Date(row.created_at);
      const last = runs[runs.length - 1];
      if (last && Math.abs(+last.runAt - +t) < 5 * 60 * 1000) {
        last.rows.push(row);
        if (t > last.runAt) last.runAt = t;
      } else {
        runs.push({ runAt: t, rows: [row] });
      }
    }
    return runs;
  }, [newsletterLog]);

  const handleDeleteComment = async (id: string) => {
    const { error } = await supabase.from("comments").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Comment removed");
    setComments((prev) => prev.filter((c) => c.id !== id));
  };

  const handleExportCsv = () => {
    const subs = profiles.filter((p) => p.newsletter_opt_in);
    const rows = [
      ["Email", "Display Name", "Joined"],
      ...subs.map((s) => [s.email ?? "", s.display_name ?? "", s.created_at]),
    ];
    const csv = rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `subscribers-${format(new Date(), "yyyy-MM-dd")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSendNewsletter = async () => {
    if (!confirm("Send this week's newsletter to all opted-in readers now?")) return;
    setSending(true);
    const { data, error } = await supabase.functions.invoke("send-weekly-newsletter", {
      body: { triggeredBy: "admin" },
    });
    setSending(false);
    if (error) return toast.error(error.message);
    toast.success(`Newsletter dispatched to ${data?.queued ?? 0} subscribers`);
    // Refresh send log after a short delay so dispatcher rows appear
    setTimeout(() => loadSendLog(), 1500);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }
  if (!user) return <Navigate to="/auth" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="mb-10">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-primary mb-2">Admin</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">Editorial Desk</h1>
          <p className="font-body text-muted-foreground mt-2">Manage readers, comments, and the weekly newsletter.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-primary" />
              <p className="font-body text-sm text-muted-foreground uppercase tracking-wider">Readers</p>
            </div>
            <p className="font-display text-4xl font-bold text-foreground">{stats.readers}</p>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Mail className="w-5 h-5 text-primary" />
              <p className="font-body text-sm text-muted-foreground uppercase tracking-wider">Newsletter Subscribers</p>
            </div>
            <p className="font-display text-4xl font-bold text-foreground">{stats.subscribers}</p>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              <p className="font-body text-sm text-muted-foreground uppercase tracking-wider">Comments</p>
            </div>
            <p className="font-display text-4xl font-bold text-foreground">{stats.comments}</p>
          </Card>
        </div>

        <Tabs defaultValue="subscribers" className="w-full">
          <TabsList>
            <TabsTrigger value="subscribers">Subscribers</TabsTrigger>
            <TabsTrigger value="comments">Comments</TabsTrigger>
            <TabsTrigger value="newsletter">Newsletter</TabsTrigger>
            <TabsTrigger value="news">News & Views</TabsTrigger>
          </TabsList>

          <TabsContent value="news" className="mt-6">
            <NewsAdmin />
          </TabsContent>


          {/* Subscribers */}
          <TabsContent value="subscribers" className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-semibold">All readers ({profiles.length})</h2>
              <Button onClick={handleExportCsv} variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />Export subscribers (CSV)
              </Button>
            </div>
            {loading ? (
              <p className="text-sm text-muted-foreground">Loading…</p>
            ) : (
              <Card className="overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-muted/40">
                    <tr className="text-left">
                      <th className="p-3 font-body font-semibold">Email</th>
                      <th className="p-3 font-body font-semibold">Name</th>
                      <th className="p-3 font-body font-semibold">Newsletter</th>
                      <th className="p-3 font-body font-semibold">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profiles.map((p) => (
                      <tr key={p.id} className="border-t border-border">
                        <td className="p-3 font-body">{p.email ?? "—"}</td>
                        <td className="p-3 font-body">{p.display_name ?? "—"}</td>
                        <td className="p-3">
                          {p.newsletter_opt_in ? (
                            <span className="text-xs px-2 py-1 rounded-full bg-primary/15 text-primary font-semibold">Subscribed</span>
                          ) : (
                            <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">Opted out</span>
                          )}
                        </td>
                        <td className="p-3 font-body text-muted-foreground">{format(new Date(p.created_at), "MMM d, yyyy")}</td>
                      </tr>
                    ))}
                    {profiles.length === 0 && (
                      <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">No readers yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </Card>
            )}
          </TabsContent>

          {/* Comments */}
          <TabsContent value="comments" className="mt-6">
            <h2 className="font-display text-xl font-semibold mb-4">Recent comments ({comments.length})</h2>
            {loading ? (
              <p className="text-sm text-muted-foreground">Loading…</p>
            ) : comments.length === 0 ? (
              <p className="text-sm text-muted-foreground italic">No comments yet.</p>
            ) : (
              <ul className="space-y-3">
                {comments.map((c) => (
                  <li key={c.id} className="bg-card border border-border rounded-xl p-4">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">{c.display_name}</span>
                        {" · "}
                        <Link to={`/blog/${c.blog_slug}`} className="text-primary hover:underline">/{c.blog_slug}</Link>
                        {" · "}
                        {format(new Date(c.created_at), "MMM d, yyyy h:mm a")}
                      </div>
                      <button
                        onClick={() => handleDeleteComment(c.id)}
                        className="text-muted-foreground hover:text-destructive p-1"
                        aria-label="Delete comment"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="font-body text-sm text-foreground whitespace-pre-wrap">{c.content}</p>
                  </li>
                ))}
              </ul>
            )}
          </TabsContent>

          {/* Newsletter */}
          <TabsContent value="newsletter" className="mt-6 space-y-6">
            <Card className="p-6">
              <h2 className="font-display text-xl font-semibold mb-2">Weekly newsletter</h2>
              <p className="font-body text-sm text-muted-foreground mb-4">
                Sends automatically every <strong>Saturday at 10:00 AM Central Time</strong> to all opted-in readers.
                Each issue includes the latest blog post, this week's Leadership Voice, and the top 3 News & Views items.
              </p>
              <p className="font-body text-sm text-muted-foreground mb-6">
                You can also send it manually right now — useful for testing or off-cycle issues.
              </p>
              <Button onClick={handleSendNewsletter} disabled={sending}>
                {sending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Sending…</> : <><Send className="w-4 h-4 mr-2" />Send this week's newsletter now</>}
              </Button>
            </Card>

            {/* Send history */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display text-xl font-semibold">Send history</h2>
                  <p className="font-body text-sm text-muted-foreground mt-1">
                    Status of every newsletter delivery, grouped by run.
                  </p>
                </div>
                <Button onClick={loadSendLog} variant="outline" size="sm" disabled={logLoading}>
                  <RefreshCw className={`w-4 h-4 mr-2 ${logLoading ? "animate-spin" : ""}`} />
                  Refresh
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                <div className="rounded-lg border border-border p-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-green-600" /> Sent
                  </div>
                  <p className="font-display text-2xl font-bold mt-1">{newsletterStats.sent}</p>
                </div>
                <div className="rounded-lg border border-border p-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider">
                    <Clock className="w-4 h-4 text-amber-600" /> Queued
                  </div>
                  <p className="font-display text-2xl font-bold mt-1">{newsletterStats.pending}</p>
                </div>
                <div className="rounded-lg border border-border p-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider">
                    <AlertCircle className="w-4 h-4 text-destructive" /> Failed
                  </div>
                  <p className="font-display text-2xl font-bold mt-1">{newsletterStats.failed}</p>
                </div>
                <div className="rounded-lg border border-border p-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider">
                    <Ban className="w-4 h-4 text-muted-foreground" /> Suppressed
                  </div>
                  <p className="font-display text-2xl font-bold mt-1">{newsletterStats.suppressed}</p>
                </div>
              </div>

              {logLoading && newsletterLog.length === 0 ? (
                <p className="text-sm text-muted-foreground">Loading…</p>
              ) : newsletterRuns.length === 0 ? (
                <p className="text-sm text-muted-foreground italic">No newsletter sends yet.</p>
              ) : (
                <div className="space-y-5">
                  {newsletterRuns.map((run, idx) => {
                    const sent = run.rows.filter((r) => r.status === "sent").length;
                    const pending = run.rows.filter((r) => r.status === "pending").length;
                    const failed = run.rows.filter((r) => ["dlq", "failed", "bounced", "complained"].includes(r.status)).length;
                    const suppressed = run.rows.filter((r) => r.status === "suppressed").length;
                    return (
                      <div key={idx} className="border border-border rounded-xl overflow-hidden">
                        <div className="bg-muted/40 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="font-body font-semibold text-sm text-foreground">
                              Run · {format(run.runAt, "MMM d, yyyy 'at' h:mm a")}
                            </p>
                            <p className="font-body text-xs text-muted-foreground">
                              {run.rows.length} recipient{run.rows.length === 1 ? "" : "s"}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            {sent > 0 && <span className="px-2 py-1 rounded-full bg-green-100 text-green-800 font-semibold">{sent} sent</span>}
                            {pending > 0 && <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold">{pending} queued</span>}
                            {failed > 0 && <span className="px-2 py-1 rounded-full bg-destructive/15 text-destructive font-semibold">{failed} failed</span>}
                            {suppressed > 0 && <span className="px-2 py-1 rounded-full bg-muted text-muted-foreground font-semibold">{suppressed} suppressed</span>}
                          </div>
                        </div>
                        <table className="w-full text-sm">
                          <thead className="bg-background">
                            <tr className="text-left">
                              <th className="p-3 font-body font-semibold text-xs uppercase tracking-wider text-muted-foreground">Recipient</th>
                              <th className="p-3 font-body font-semibold text-xs uppercase tracking-wider text-muted-foreground">Status</th>
                              <th className="p-3 font-body font-semibold text-xs uppercase tracking-wider text-muted-foreground">Time</th>
                              <th className="p-3 font-body font-semibold text-xs uppercase tracking-wider text-muted-foreground">Error</th>
                            </tr>
                          </thead>
                          <tbody>
                            {run.rows.map((r) => {
                              const statusClass =
                                r.status === "sent" ? "bg-green-100 text-green-800" :
                                r.status === "pending" ? "bg-amber-100 text-amber-800" :
                                r.status === "suppressed" ? "bg-muted text-muted-foreground" :
                                "bg-destructive/15 text-destructive";
                              return (
                                <tr key={r.id} className="border-t border-border">
                                  <td className="p-3 font-body">{r.recipient_email}</td>
                                  <td className="p-3">
                                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${statusClass}`}>{r.status}</span>
                                  </td>
                                  <td className="p-3 font-body text-muted-foreground text-xs">{format(new Date(r.created_at), "h:mm:ss a")}</td>
                                  <td className="p-3 font-body text-xs text-destructive">{r.error_message ?? ""}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
};

export default Admin;
