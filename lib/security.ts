export function checkAgentSecret(request: Request) {
  const secret = process.env.AGENT_SECRET;
  if (!secret) return;
  const header = request.headers.get("authorization");
  if (header !== `Bearer ${secret}`) {
    throw new Error("Unauthorized. Send Authorization: Bearer AGENT_SECRET");
  }
}

export function checkCronSecret(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return;
  const header = request.headers.get("authorization");
  const vercelHeader = request.headers.get("x-vercel-cron");
  if (header === `Bearer ${secret}` || vercelHeader === "1") return;
  throw new Error("Unauthorized cron request.");
}
