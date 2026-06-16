import { askJson } from "../../../lib/ai";
import { researchPrompt, articlePrompt } from "../../../lib/prompts";
import { checkCronSecret } from "../../../lib/security";
import { createWordPressDraft } from "../../../lib/wordpress";
import type { ArticleDraft, TopicIdea } from "../../../lib/types";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    checkCronSecret(request);

    const ideas = await askJson<TopicIdea[]>(researchPrompt("8171 web portal latest helpful guide"));
    const selected = ideas.find(i => i.priority === "High") || ideas[0];
    if (!selected) throw new Error("No topic ideas were generated.");

    const article = await askJson<ArticleDraft>(articlePrompt(selected.title, selected.focusKeyword));
    const draft = await createWordPressDraft(article);

    return Response.json({ ok: true, selectedTopic: selected, draft });
  } catch (error: any) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
}
