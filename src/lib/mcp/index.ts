import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listNewsArticles from "./tools/list-news-articles";
import listMyComments from "./tools/list-my-comments";
import postComment from "./tools/post-comment";
import getMyProfile from "./tools/get-my-profile";

const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "lead-logic",
  title: "LEAD & LOGIC",
  version: "0.1.0",
  instructions:
    "Tools for LEAD & LOGIC, Harish Gupta's CIO leadership blog. Use `list_news_articles` to read curated News & Views stories with Harish's commentary, `list_my_comments` and `post_comment` for the signed-in reader's blog comments, and `get_my_profile` for their reader profile.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listNewsArticles, listMyComments, postComment, getMyProfile],
});
