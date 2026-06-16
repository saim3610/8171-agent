import "./styles.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "8171 SEO Agents",
  description: "AI agents for 8171 WordPress SEO content drafts and audits."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
