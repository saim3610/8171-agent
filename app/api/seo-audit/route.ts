import { askJson } from "../../../lib/ai";
import { auditPrompt } from "../../../lib/prompts";
import { checkAgentSecret } from "../../../lib/security";
import { getRecentPosts } from "../../../lib/wordpress";
import type { AuditResult } from "../../../lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    checkAgentSecret(request);
    const body = await request.json().catch(() => ({}));
    let target = body.contentOrUrl || "Audit recent 8171 website posts.";

    if (body.useRecentPosts) {
      const posts = await getRecentPosts(20);
      target = JSON.stringify(posts, null, 2);
    }

    const audit = await askJson<AuditResult>(auditPrompt(target));
    return Response.json({ ok: true, audit });
  } catch (error: any) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
}
