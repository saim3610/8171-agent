import type { ArticleDraft } from "./types";

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is missing.`);
  return value;
}

function authHeader() {
  const username = requiredEnv("WP_USERNAME");
  const appPassword = requiredEnv("WP_APP_PASSWORD");
  const token = Buffer.from(`${username}:${appPassword}`).toString("base64");
  return `Basic ${token}`;
}

function splitIds(value?: string): number[] {
  if (!value) return [];
  return value.split(",").map(v => Number(v.trim())).filter(Boolean);
}

export async function createWordPressDraft(article: ArticleDraft) {
  const siteUrl = requiredEnv("WP_SITE_URL").replace(/\/$/, "");
  const categoryId = process.env.WP_DEFAULT_CATEGORY_ID ? Number(process.env.WP_DEFAULT_CATEGORY_ID) : undefined;
  const tagIds = splitIds(process.env.WP_DEFAULT_TAG_IDS);

  const contentWithSchema = `${article.html}\n\n<script type="application/ld+json">${JSON.stringify(article.faqSchema)}</script>`;

  const body: Record<string, unknown> = {
    title: article.title,
    content: contentWithSchema,
    excerpt: article.excerpt,
    slug: article.slug,
    status: "draft"
  };

  if (categoryId) body.categories = [categoryId];
  if (tagIds.length) body.tags = tagIds;

  const response = await fetch(`${siteUrl}/wp-json/wp/v2/posts`, {
    method: "POST",
    headers: {
      "Authorization": authHeader(),
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`WordPress draft creation failed: ${error}`);
  }

  const post = await response.json();
  return {
    id: post.id,
    status: post.status,
    link: post.link,
    editLink: `${siteUrl}/wp-admin/post.php?post=${post.id}&action=edit`
  };
}

export async function getRecentPosts(limit = 20) {
  const siteUrl = requiredEnv("WP_SITE_URL").replace(/\/$/, "");
  const response = await fetch(`${siteUrl}/wp-json/wp/v2/posts?per_page=${limit}&status=publish,draft&_fields=id,title,link,slug,excerpt,date,status`, {
    headers: { "Authorization": authHeader() },
    cache: "no-store"
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Could not fetch WordPress posts: ${error}`);
  }
  return response.json();
}
