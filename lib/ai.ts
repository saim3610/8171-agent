function safeJsonParse<T>(text: string): T {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    const match = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/) || trimmed.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
    if (!match) throw new Error("AI response was not valid JSON.");
    return JSON.parse(match[1]) as T;
  }
}

export async function askJson<T>(prompt: string): Promise<T> {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4.1-mini";

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is missing. Add it in .env.local or Vercel Environment Variables.");
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      input: prompt,
      temperature: 0.4
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI API error: ${error}`);
  }

  const data = await response.json();
  const text = data.output_text || data.output?.flatMap((o: any) => o.content || []).map((c: any) => c.text || "").join("\n");
  if (!text) throw new Error("OpenAI response did not include text output.");
  return safeJsonParse<T>(text);
}
