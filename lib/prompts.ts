import topicMap from "../data/topic-map.json";

export const SYSTEM_RULES = `
You are an SEO assistant for a Pakistan-based informational WordPress website about 8171 Web Portal, BISP, and Ehsaas Program.

Hard safety and quality rules:
- The website is NOT official. Never claim official government ownership.
- Do not ask users to enter CNIC, phone, address, bank details, or personal data on this website.
- Do not promise eligibility, approval, registration, or payment.
- Do not invent new government updates, payment amounts, deadlines, or policies.
- Where official verification is needed, tell users to confirm from official BISP/8171 channels.
- Use easy English, short sentences, and a helpful Pakistani user tone.
- No keyword stuffing. Use semantic SEO naturally.
- Include a clear disclaimer when writing full content.
- Make content helpful enough for real users, not just search engines.
`;

export function researchPrompt(seedKeyword = "8171 web portal") {
  return `${SYSTEM_RULES}

Use this topic map:
${JSON.stringify(topicMap, null, 2)}

Task: Generate 8 SEO topic ideas for the seed keyword: ${seedKeyword}

Return only valid JSON array. Each item must have:
{
  "title": "",
  "focusKeyword": "",
  "intent": "",
  "pageType": "",
  "suggestedSlug": "",
  "priority": "High|Medium|Low",
  "internalLinks": [""],
  "notes": ""
}
`;
}

export function articlePrompt(topic: string, focusKeyword: string) {
  return `${SYSTEM_RULES}

Write a complete SEO article draft for a WordPress post.
Topic: ${topic}
Focus keyword: ${focusKeyword}

Requirements:
- Easy English.
- Short sentences.
- Add practical steps.
- Add internal links using HTML anchor tags from the topic map where natural.
- Include disclaimer near the start.
- Add H2 and H3 headings.
- Include FAQs.
- Return only valid JSON with this exact shape:
{
  "title": "",
  "slug": "",
  "excerpt": "",
  "metaTitle": "",
  "metaDescription": "",
  "focusKeyword": "",
  "html": "<article>...</article>",
  "faqSchema": {},
  "internalLinks": [""],
  "imageIdeas": [{"section":"","prompt":"","alt":""}],
  "seoChecks": [""]
}
`;
}

export function auditPrompt(contentOrUrl: string) {
  return `${SYSTEM_RULES}

Task: Audit this 8171 website content or URL note:
${contentOrUrl}

Check on-page SEO, helpfulness, trust, internal linking, schema, title/meta, cannibalization risk, and content freshness.
Return only valid JSON:
{
  "score": 0,
  "issues": [{"type":"","priority":"High|Medium|Low","fix":""}],
  "internalLinkSuggestions": [{"from":"","to":"","anchor":""}],
  "refreshIdeas": [""]
}
`;
}
