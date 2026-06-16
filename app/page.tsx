export default function Home() {
  return (
    <main className="wrap">
      <section className="hero">
        <div className="badge">8171 WordPress SEO Agents</div>
        <h1>Research, write, audit, and create WordPress drafts safely.</h1>
        <p>
          This project is built for an informational 8171 Web Portal WordPress website. It creates draft posts only, so you can review before publishing.
        </p>
      </section>

      <section className="grid">
        <div className="card">
          <h2>1. Research Agent</h2>
          <p>Finds 8171, BISP, and Ehsaas topic ideas with intent, slug, and internal link suggestions.</p>
          <code>POST /api/research</code>
        </div>
        <div className="card">
          <h2>2. Content Writer Agent</h2>
          <p>Creates easy English SEO article drafts with FAQs, schema, image ideas, and safety disclaimer.</p>
          <code>POST /api/write-article</code>
        </div>
        <div className="card">
          <h2>3. SEO Audit Agent</h2>
          <p>Checks existing posts for missing internal links, thin content, freshness, trust, and schema.</p>
          <code>POST /api/seo-audit</code>
        </div>
        <div className="card">
          <h2>4. Draft Publisher</h2>
          <p>Sends approved AI draft to WordPress using Application Password. Status remains draft.</p>
          <code>POST /api/publish-draft</code>
        </div>
      </section>

      <section className="panel">
        <h2>Test with cURL</h2>
        <pre>{`curl -X POST https://your-vercel-domain.vercel.app/api/research \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_AGENT_SECRET" \\
  -d '{"seedKeyword":"8171 web portal check online"}'`}</pre>
      </section>

      <section className="panel warning">
        <h2>Safety rule</h2>
        <p>
          Keep auto-publish off. 8171/BISP content can affect real people, so always review the draft in WordPress before publishing.
        </p>
      </section>
    </main>
  );
}
