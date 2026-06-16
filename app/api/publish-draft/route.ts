import { checkAgentSecret } from "../../../lib/security";
import { createWordPressDraft } from "../../../lib/wordpress";
import type { ArticleDraft } from "../../../lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    checkAgentSecret(request);
    const article = await request.json() as ArticleDraft;
    if (!article.title || !article.html || !article.slug) {
      return Response.json({ ok: false, error: "Article title, slug and html are required." }, { status: 400 });
    }
    const draft = await createWordPressDraft(article);
    return Response.json({ ok: true, draft });
  } catch (error: any) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
}
