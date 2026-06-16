export type TopicIdea = {
  title: string;
  focusKeyword: string;
  intent: string;
  pageType: string;
  suggestedSlug: string;
  priority: "High" | "Medium" | "Low";
  internalLinks: string[];
  notes: string;
};

export type ArticleDraft = {
  title: string;
  slug: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  html: string;
  faqSchema: Record<string, unknown>;
  internalLinks: string[];
  imageIdeas: Array<{ section: string; prompt: string; alt: string }>;
  seoChecks: string[];
};

export type AuditResult = {
  score: number;
  issues: Array<{ type: string; priority: "High" | "Medium" | "Low"; fix: string }>;
  internalLinkSuggestions: Array<{ from: string; to: string; anchor: string }>;
  refreshIdeas: string[];
};
