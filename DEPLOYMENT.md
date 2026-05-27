# Design Dreams - Deployment Guide

## 🚀 One-Click Vercel Deployment

Click the button below to deploy Design Dreams to Vercel immediately:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyourusername%2Fdesign-dreams&project-name=design-dreams&repo-name=design-dreams)

## Manual Deployment

### Prerequisites
- Vercel account (free tier works great)
- GitHub account (optional but recommended)

### Option 1: Push to GitHub + Connect Vercel (Recommended)

```bash
# 1. Create GitHub repo named "design-dreams"
# 2. Push your code
git remote add origin https://github.com/YOUR_USERNAME/design-dreams.git
git branch -M main
git push -u origin main

# 3. Go to https://vercel.com/import
# 4. Select your GitHub repo
# 5. Vercel auto-deploys on every push!
```

### Option 2: Direct Vercel CLI Deployment

```bash
cd C:\Users\benla\projects\design-dreams

# Install Vercel CLI
npm i -g vercel

# Deploy (first time asks to login)
vercel --prod
```

## Environment Variables

Currently none required for MVP. Future versions will need:
- `NEXT_PUBLIC_API_URL` - Backend API endpoint
- `DATABASE_URL` - Design storage database
- `ANTHROPIC_API_KEY` - For AI design suggestions

## Post-Deployment

After deployment, you'll get a URL like:
- `https://design-dreams.vercel.app`

### What to Test

1. **Design Selector** - Can you see all 5 design types?
2. **Car Designer** - Create a car, adjust sliders, test physics
3. **Building Designer** - Create a building, customize
4. **Coming Soon** - Other types show "coming soon" message

## Scaling for Production

When ready to add features:

```bash
# Add authentication
npm install next-auth

# Add database (choose one)
npm install @prisma/client  # PostgreSQL/MySQL
# or
npm install mongodb         # MongoDB

# Add file storage for thumbnails
npm install aws-sdk         # S3 for images
```

## Monitoring

- Vercel Analytics (free): https://vercel.com/docs/analytics
- Error tracking: Sentry integration available
- Performance: Vercel's built-in Web Vitals

## Domain Setup

To add a custom domain:
1. In Vercel dashboard → Settings → Domains
2. Add your domain (e.g., `designdreams.com`)
3. Update DNS settings at your registrar

---

**Ready to go public?** Push to Vercel and share the link! 🚀
