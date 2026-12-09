import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import BlogHeader from "@/components/BlogHeader";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

const profileSchema = z.object({
  displayName: z.string().trim().min(1, "Name is required").max(80),
});

const Profile = () => {
  const { user, loading, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState("");
  const [newsletter, setNewsletter] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fetched, setFetched] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate("/auth", { replace: true });
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase
        .from("profiles")
        .select("display_name, newsletter_opt_in")
        .eq("id", user.id)
        .maybeSingle();
      if (data) {
        setDisplayName(data.display_name ?? "");
        setNewsletter(data.newsletter_opt_in);
      }
      setFetched(true);
    })();
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const parsed = profileSchema.safeParse({ displayName });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({ display_name: parsed.data.displayName, newsletter_opt_in: newsletter })
      .eq("id", user.id);
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Profile updated.");
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/", { replace: true });
  };

  if (loading || !user || !fetched) {
    return (
      <div className="min-h-screen bg-background">
        <BlogHeader />
        <main className="container mx-auto px-6 py-16 text-center text-muted-foreground">Loading…</main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      <main className="container mx-auto px-6 py-12 max-w-2xl">
        <div className="mb-10">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">Your profile</h1>
          <p className="font-body text-sm text-muted-foreground">
            Signed in as <span className="text-foreground font-medium">{user.email}</span>
            {isAdmin && <span className="ml-2 text-xs uppercase tracking-wider text-primary font-semibold">Admin</span>}
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-8 bg-card border border-border rounded-xl p-6 md:p-8">
          <div className="space-y-2">
            <Label htmlFor="displayName">Display name</Label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={80}
              placeholder="Shown next to your comments"
            />
          </div>

          <div className="flex items-start justify-between gap-4 pt-4 border-t border-border">
            <div className="flex-1">
              <Label htmlFor="newsletter" className="cursor-pointer">Weekly newsletter</Label>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Get fresh blog posts, the leadership voice of the week, and curated CIO news in your inbox every Monday morning.
              </p>
            </div>
            <Switch id="newsletter" checked={newsletter} onCheckedChange={setNewsletter} />
          </div>

          <div className="flex items-center justify-between gap-3 pt-4">
            <Button type="button" variant="outline" onClick={handleSignOut}>Sign out</Button>
            <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save changes"}</Button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
