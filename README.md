# URL Shortener 🔗

A simple, fast URL shortener built with Node.js, Express, and MongoDB.

## Features

- ✨ Shorten any URL instantly
- 🎨 Beautiful, responsive UI
- 🔧 Custom short codes (optional)
- 📊 Click tracking
- ⚡ Fast redirects
- 🔒 Auto-expiry (90 days)

## Quick Start

### Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up MongoDB**
   - Install MongoDB locally, OR
   - Use MongoDB Atlas (free tier)
   - Copy `.env.example` to `.env` and update `MONGO_URL`

3. **Run the server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## Deploy to Railway (Recommended)

Railway provides the easiest deployment with free tier including:
- Automatic SSL
- Free MongoDB hosting
- Free subdomain or bring your own
- Zero configuration

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy on Railway**
   - Go to [railway.app](https://railway.app)
   - Click "Start a New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway automatically detects Node.js and deploys!

3. **Add MongoDB Database**
   - In your Railway project, click "+ New"
   - Select "Database" → "Add MongoDB"
   - Railway automatically sets the `MONGO_URL` environment variable

4. **Get Your URL**
   - Railway provides a free `.railway.app` domain
   - Or add your custom domain in Settings → Domains

## Deploy to Vercel (Alternative)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Set Environment Variables**
   - Add `MONGO_URL` in Vercel dashboard
   - Use MongoDB Atlas for database

## API Endpoints

### Create Short URL
```
POST /api/shorten
Content-Type: application/json

{
  "url": "https://example.com/very/long/url",
  "customCode": "my-link" // optional
}

Response:
{
  "shortUrl": "https://yourdomain.com/abc123",
  "shortCode": "abc123"
}
```

### Get URL Stats
```
GET /api/stats/:code

Response:
{
  "shortCode": "abc123",
  "longUrl": "https://example.com/very/long/url",
  "clicks": 42,
  "createdAt": "2025-01-15T10:30:00.000Z"
}
```

### Redirect
```
GET /:code
Redirects to the original URL
```

## Environment Variables

- `MONGO_URL` - MongoDB connection string (required)
- `PORT` - Server port (default: 3000, auto-set by Railway)
- `BASE_URL` - Base URL for short links (optional, auto-detected)

## Custom Domain + SSL

### Railway
- Settings → Domains → Add custom domain
- Follow DNS instructions
- SSL is automatic ✨

### Cloudflare (Optional)
For additional features like DDoS protection:
1. Add your domain to Cloudflare
2. Point to Railway URL
3. Enable proxy (orange cloud)
4. SSL/TLS set to "Full"

## Tech Stack

- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Frontend**: Vanilla HTML/CSS/JS
- **Deployment**: Railway / Vercel

## License

MIT