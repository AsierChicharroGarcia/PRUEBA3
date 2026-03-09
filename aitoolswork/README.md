# AIToolsWork 🤖

Passive income system: **SEO affiliate site + YouTube faceless channel**
Stack: Next.js 14 · MariaDB · Docker · Claude AI · Oracle Cloud (Always Free)

---

## 🗂 Project structure

```
project/
├── apps/
│   ├── web/                   # Next.js 14 site (Modelo A)
│   │   ├── app/               # App Router pages
│   │   │   ├── page.tsx       # Homepage
│   │   │   ├── blog/          # Blog listing + [slug] detail
│   │   │   ├── tools/         # Tool directory + [slug] reviews
│   │   │   ├── compare/       # Tool comparisons
│   │   │   ├── professions/   # By profession + [slug]
│   │   │   ├── api/           # subscribe + posts endpoints
│   │   │   ├── sitemap.ts     # Auto-generated sitemap
│   │   │   └── robots.ts
│   │   ├── components/        # Navbar, Footer, etc.
│   │   └── lib/               # db.ts, utils.ts
│   └── automation/            # Cron jobs (Modelo A+B)
│       ├── content-gen/       # generate-post.mjs (Claude API)
│       └── seo-tracker/       # tracker.mjs (Google Search Console)
├── packages/db/migrations/    # MySQL schema + seed data
└── docker/
    ├── docker-compose.yml     # Full stack: web + db + nginx + automation
    └── nginx/nginx.conf       # Reverse proxy + SSL
```

---

## 🚀 Quick start (from zero)

### 1. Clone the project
```bash
git clone <your-repo-url>
cd project
```

### 2. Configure environment
```bash
cp .env.example .env
nano .env   # fill in all values
```

### 3. Edit nginx domain
```bash
nano docker/nginx/nginx.conf
# Replace YOURDOMAIN.COM with your actual domain (appears 3 times)
```

### 4. Get SSL certificate (first time only)
```bash
cd docker
# Start nginx on port 80 first (before cert)
docker compose up -d nginx db
# Get the certificate
docker compose --profile certbot up certbot
# Restart nginx with SSL
docker compose restart nginx
```

### 5. Launch everything
```bash
docker compose up -d --build
docker compose ps   # all should show "Up"
```

### 6. Verify
```bash
# Check DB has seed data
docker compose exec db mysql -u aitoolswork_user -p aitoolswork \
  -e "SELECT keyword, priority FROM keywords ORDER BY priority DESC;"

# Check the site loads
curl -I https://YOURDOMAIN.COM
```

---

## 🤖 Content automation

### Generate a post (manual trigger)
```bash
# Uses highest-priority pending keyword
docker compose exec automation node content-gen/generate-post.mjs

# Target a specific profession
docker compose exec automation node content-gen/generate-post.mjs --profession bookkeepers

# Use a specific keyword
docker compose exec automation node content-gen/generate-post.mjs --keyword "best AI tools for lawyers 2025"
```

### Publish a draft post
```bash
docker compose exec db mysql -u aitoolswork_user -p aitoolswork -e \
  "UPDATE posts SET status='published', published_at=NOW() WHERE id=1;"
```

### Add new keywords to the queue
```bash
docker compose exec db mysql -u aitoolswork_user -p aitoolswork -e "
INSERT INTO keywords (keyword, volume, difficulty, priority, profession)
VALUES ('best AI tools for architects 2025', 400, 11, 8, 'architects');"
```

### Run SEO tracker manually
```bash
docker compose exec automation node seo-tracker/tracker.mjs
```

---

## 📅 Cron schedule (automated)

| Schedule | Job |
|----------|-----|
| Mon–Fri 8:00 | Generate new post from top keyword |
| Mon 9:00 | Check keyword rankings in Search Console |

---

## 💰 Revenue stream setup

| Step | Platform | URL | Priority |
|------|----------|-----|----------|
| 1 | PartnerStack (Notion, Zapier, Monday, ClickUp) | partnerstack.com | Week 1 |
| 2 | Impact.com (Loom, Miro, Airtable) | impact.com | Week 1 |
| 3 | Ahrefs direct | ahrefs.com/affiliate | Week 2 |
| 4 | Google AdSense | adsense.google.com | Month 2-3 |
| 5 | YouTube AdSense | After 1k subscribers | Month 5-7 |

Once approved, replace `href="#"` in `apps/web/app/tools/page.tsx` and tool components with your real affiliate URLs.

---

## 🛠 Common commands

```bash
# Logs
docker compose logs -f web
docker compose logs -f automation

# Restart a service
docker compose restart web

# Update after code changes
git pull && docker compose up -d --build web

# Renew SSL (monthly cron recommended)
docker compose --profile certbot up certbot
docker compose restart nginx

# DB shell
docker compose exec db mysql -u aitoolswork_user -p aitoolswork
```

---

## 📊 Useful SQL queries

```sql
-- See all keywords and their status
SELECT keyword, profession, priority, status FROM keywords ORDER BY priority DESC;

-- See recent drafts to review
SELECT id, slug, title, status, created_at FROM posts ORDER BY created_at DESC LIMIT 10;

-- See rank history for a keyword
SELECT k.keyword, rh.rank, rh.impressions, rh.clicks, rh.checked_at
FROM rank_history rh JOIN keywords k ON k.id = rh.keyword_id
ORDER BY rh.checked_at DESC LIMIT 20;

-- Subscriber count
SELECT COUNT(*) as total, source FROM subscribers GROUP BY source;
```
