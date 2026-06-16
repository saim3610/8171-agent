import { askJson } from "../../../lib/ai";
import { researchPrompt } from "../../../lib/prompts";
import { checkAgentSecret } from "../../../lib/security";
import type { TopicIdea } from "../../../lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    checkAgentSecret(request);
    const body = await request.json().catch(() => ({}));
    const seedKeyword = body.seedKeyword || "8171 web portal";
    const ideas = await askJson<TopicIdea[]>(researchPrompt(seedKeyword));
    return Response.json({ ok: true, seedKeyword, ideas });
  } catch (error: any) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
}
