# 8171 SEO Agents for WordPress

This is a ready-to-deploy Next.js project for an informational 8171 Web Portal WordPress website.

It includes:

- 8171 Topic Research Agent
- SEO Content Writer Agent
- SEO Audit Agent
- WordPress Draft Publisher using Application Password
- Vercel Cron job for daily draft creation

Important: the system creates WordPress **drafts only**. Review every draft before publishing.

---

## 1. Install locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open:

```bash
http://localhost:3000
```

---

## 2. WordPress Application Password setup

In WordPress Admin:

1. Go to **Users**
2. Open your admin/editor user profile
3. Scroll to **Application Passwords**
4. Add a name like `8171 SEO Agent`
5. Click **Add New Application Password**
6. Copy the password immediately

Add it to `.env.local`:

```env
WP_SITE_URL=https://your-8171-domain.com
WP_USERNAME=your_wp_username
WP_APP_PASSWORD=xxxx xxxx xxxx xxxx xxxx xxxx
```

Use an Editor user if possible, not the main admin account.

---

## 3. Required environment variables

```env
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4.1-mini

WP_SITE_URL=https://your-8171-domain.com
WP_USERNAME=your_wp_username
WP_APP_PASSWORD=xxxx xxxx xxxx xxxx xxxx xxxx

WP_DEFAULT_CATEGORY_ID=
WP_DEFAULT_TAG_IDS=

AGENT_SECRET=make-a-strong-secret
CRON_SECRET=make-a-different-strong-secret
```

`WP_DEFAULT_CATEGORY_ID` and `WP_DEFAULT_TAG_IDS` are optional. You can find category/tag IDs in WordPress admin URLs.

---

## 4. Test APIs locally

### Research Agent

```bash
curl -X POST http://localhost:3000/api/research \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_AGENT_SECRET" \
  -d '{"seedKeyword":"8171 web portal check online"}'
```

### Content Writer Agent

```bash
curl -X POST http://localhost:3000/api/write-article \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_AGENT_SECRET" \
  -d '{"topic":"8171 Web Portal Check Online 2026","focusKeyword":"8171 web portal check online"}'
```

### SEO Audit Agent

```bash
curl -X POST http://localhost:3000/api/seo-audit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_AGENT_SECRET" \
  -d '{"useRecentPosts":true}'
```

### Publish Draft

Send the JSON returned by `/api/write-article` as the body to:

```bash
curl -X POST http://localhost:3000/api/publish-draft \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_AGENT_SECRET" \
  -d @article.json
```

---

## 5. Deploy on Vercel

### Option A: Deploy from GitHub

1. Create a GitHub repo
2. Upload this project
3. Go to Vercel
4. Click **Add New Project**
5. Import your GitHub repo
6. Add Environment Variables from `.env.example`
7. Click Deploy

### Option B: Deploy with Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

After deployment, open your Vercel project settings and confirm the environment variables are added.

---

## 6. Cron job

The included `vercel.json` runs this route every day:

```json
{
  "path": "/api/cron",
  "schedule": "0 4 * * *"
}
```

This is 4:00 AM UTC, around 9:00 AM Pakistan time.

It will:

1. Generate 8171 topic ideas
2. Pick a high-priority topic
3. Write an article draft
4. Create a WordPress draft post

---

## 7. Important safety rules

The prompts already include these rules:

- Do not claim the website is official
- Do not collect CNIC numbers or personal data
- Do not promise payment approval
- Do not invent government announcements
- Keep auto-publish disabled
- Always add a disclaimer in article content

---

## 8. Recommended improvements later

After the MVP works, add:

- Search Console rank tracking
- Broken link scanner
- Content refresh scheduler
- Competitor gap scanner
- Admin dashboard buttons for one-click draft creation
- Manual approve button before draft creation
