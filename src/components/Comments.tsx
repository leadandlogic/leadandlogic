import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";

interface CommentRow {
  id: string;
  content: string;
  created_at: string;
  user_id: string;
}

interface CommentWithProfile extends CommentRow {
  display_name: string | null;
}

const commentSchema = z.object({
  content: z.string().trim().min(1, "Comment cannot be empty").max(2000, "Maximum 2000 characters"),
});

const Comments = ({ slug }: { slug: string }) => {
  const { user, isAdmin } = useAuth();
  const [comments, setComments] = useState<CommentWithProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data: commentsData, error } = await supabase
      .from("comments")
      .select("id, content, created_at, user_id")
      .eq("blog_slug", slug)
      .order("created_at", { ascending: false });
    if (error) {
      toast.error("Could not load comments.");
      setLoading(false);
      return;
    }
    if (!commentsData || commentsData.length === 0) {
      setComments([]);
      setLoading(false);
      return;
    }
    const userIds = [...new Set(commentsData.map((c) => c.user_id))];
    const { data: profilesData } = await supabase
      .rpc("get_public_display_names", { _user_ids: userIds });
    const nameMap = new Map((profilesData ?? []).map((p: { id: string; display_name: string | null }) => [p.id, p.display_name]));
    setComments(
      commentsData.map((c) => ({ ...c, display_name: nameMap.get(c.user_id) ?? "Reader" }))
    );
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const parsed = commentSchema.safeParse({ content });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    const { error } = await supabase
      .from("comments")
      .insert({ blog_slug: slug, user_id: user.id, content: parsed.data.content });
    setSubmitting(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setContent("");
    toast.success("Comment posted.");
    load();
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("comments").delete().eq("id", id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Comment deleted.");
    load();
  };

  return (
    <section className="mt-16 pt-12 border-t-2 border-border">
      <div className="flex items-center gap-3 mb-8">
        <MessageCircle className="w-6 h-6 text-primary" />
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
          Comments {comments.length > 0 && <span className="text-muted-foreground font-normal">({comments.length})</span>}
        </h2>
      </div>

      {/* Composer */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-10 bg-card border border-border rounded-xl p-5">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your perspective…"
            maxLength={2000}
            rows={4}
            className="resize-none mb-3"
          />
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground">{content.length} / 2000</span>
            <Button type="submit" disabled={submitting || !content.trim()}>
              {submitting ? "Posting…" : "Post comment"}
            </Button>
          </div>
        </form>
      ) : (
        <div className="mb-10 bg-muted/40 border border-border rounded-xl p-6 text-center">
          <p className="font-body text-sm text-foreground mb-3">
            Want to join the conversation?
          </p>
          <Button asChild>
            <Link to="/auth">Sign in or create an account</Link>
          </Button>
        </div>
      )}

      {/* List */}
      {loading ? (
        <p className="text-sm text-muted-foreground">Loading comments…</p>
      ) : comments.length === 0 ? (
        <p className="text-sm text-muted-foreground italic">Be the first to share your thoughts.</p>
      ) : (
        <ul className="space-y-6">
          {comments.map((c) => {
            const canDelete = user && (user.id === c.user_id || isAdmin);
            return (
              <li key={c.id} className="bg-card border border-border rounded-xl p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center text-primary font-display font-semibold text-sm">
                      {(c.display_name ?? "R").charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-body text-sm font-semibold text-foreground">{c.display_name ?? "Reader"}</p>
                      <p className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(c.created_at), { addSuffix: true })}</p>
                    </div>
                  </div>
                  {canDelete && (
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors p-1"
                      aria-label="Delete comment"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <p className="font-body text-sm text-foreground leading-relaxed whitespace-pre-wrap pl-12">
                  {c.content}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default Comments;
