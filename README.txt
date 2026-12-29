KWIZERATECH X VIDEO DOWNLOADER
================================

The frontend is a static Vercel site. The backend is a separate Docker web service
that uses yt-dlp and ffmpeg to retrieve publicly available X videos.

FILES
-----
index.html, style.css, app.js   Frontend website
backend/app.py                  Flask API
backend/Dockerfile              Container setup (Python + ffmpeg)
backend/requirements.txt        Python dependencies
render.yaml                     Render deployment blueprint
vercel.json                     Routes /api requests to your backend

DEPLOYMENT (requires your own free/paid hosting accounts)
---------------------------------------------------------
A. Deploy the backend
1. Upload the full contents of this ZIP to a NEW GitHub repository.
2. In Render, create a new Blueprint and connect that GitHub repository.
3. Render reads render.yaml and creates the Docker web service.
4. After it deploys, open the service URL and add /health. You should see JSON
   with ok: true. Copy the service's HTTPS hostname.
5. In backend environment settings, set ALLOWED_ORIGIN to your Vercel website URL
   (for example https://your-project.vercel.app), then redeploy the service.

B. Connect the Vercel frontend
6. Open vercel.json in GitHub and replace YOUR-BACKEND-HOST with the Render hostname
   only (no https:// and no trailing slash). Example: my-api.onrender.com
7. Commit the change. Vercel should redeploy automatically.
8. Test with a public X post containing a video that you own or have permission to save.

API
---
GET /health
POST /api/download with JSON: {"url":"https://x.com/name/status/123456789"}

LIMITATIONS AND RESPONSIBLE USE
-------------------------------
- Only public, supported posts are eligible. Private/protected posts are not accessed.
- X may change its systems, so extraction can stop working until yt-dlp is updated.
- The starter limits files to 150 MB and extraction to 90 seconds.
- A free hosting tier may sleep, have usage limits, or require a paid upgrade.
- For a public launch, add authentication or stronger rate limiting, abuse monitoring,
  and review the hosting provider's acceptable-use rules.
- Download only content you own or have permission to save. Respect creator rights,
  copyright law, and X's terms. Do not bulk-scrape or redistribute others' videos.

I cannot create or configure hosting accounts, accept terms, or deploy into your account
without your participation. Never share passwords or secret API keys in chat.
