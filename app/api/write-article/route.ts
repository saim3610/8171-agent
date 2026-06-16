import { askJson } from "../../../lib/ai";
import { articlePrompt } from "../../../lib/prompts";
import { checkAgentSecret } from "../../../lib/security";
import type { ArticleDraft } from "../../../lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    checkAgentSecret(request);
    const body = await request.json();
    if (!body.topic || !body.focusKeyword) {
      return Response.json({ ok: false, error: "topic and focusKeyword are required." }, { status: 400 });
    }
    const article = await askJson<ArticleDraft>(articlePrompt(body.topic, body.focusKeyword));
    return Response.json({ ok: true, article });
  } catch (error: any) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
}
