import { createClient } from "@supabase/supabase-js";
import { defineTool, type ToolContext } from "@lovable.dev/mcp-js";
import { z } from "zod";

function supabaseForUser(ctx: ToolContext) {
  return createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
    global: { headers: { Authorization: `Bearer ${ctx.getToken()}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export default defineTool({
  name: "post_comment",
  title: "Post a comment",
  description: "Post a comment as the signed-in reader on a Lead & Logic blog post, identified by its slug.",
  inputSchema: {
    blog_slug: z.string().trim().min(1).describe("Blog post slug, e.g. 'cio-role-generative-ai-landscape'."),
    content: z.string().trim().min(1).describe("The comment text."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
  handler: async ({ blog_slug, content }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const { data, error } = await supabaseForUser(ctx)
      .from("comments")
      .insert({ blog_slug, content, user_id: ctx.getUserId()! })
      .select("id,blog_slug,content,created_at")
      .single();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data) }],
      structuredContent: { comment: data },
    };
  },
});
