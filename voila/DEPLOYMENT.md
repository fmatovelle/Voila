# VOILÀ Concept Store - Deployment Guide

## Quick Deploy to Vercel (Recommended)

### Step 1: Push to GitHub
```bash
git add .
git commit -m "feat: complete VOILÀ website"
git push origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository
5. Framework Preset: Next.js (auto-detected)
6. Click "Deploy"
7. Wait 2-3 minutes
8. Your site is live! 🎉

### Step 3: Add Custom Domain
1. Go to Project Settings → Domains
2. Add your domain (e.g., voilaconcept.com)
3. Update DNS records as instructed:
   - Add A record: 76.76.21.21
   - Add CNAME for www: cname.vercel-dns.com

## Alternative: Netlify

### Deploy
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. New site from Git
4. Build command: `npm run build`
5. Publish directory: `.next`
6. Deploy

### Custom Domain
1. Site settings → Domain management
2. Add custom domain
3. Update DNS with Netlify nameservers

## Alternative: Cloudflare Pages

### Deploy
1. Push to GitHub
2. Cloudflare Dashboard → Pages
3. Create a project
4. Connect to GitHub repo
5. Build command: `npm run build`
6. Output directory: `.next`
7. Deploy

### Custom Domain
Since you may already have domain on Cloudflare:
1. Pages project → Custom domains
2. Add your domain
3. Should auto-configure DNS

## Environment Variables (if needed later)

Add these in your deployment platform:
- `NEXT_PUBLIC_SHOPIFY_DOMAIN`
- `NEXT_PUBLIC_SITE_URL`
- etc.

## Post-Deployment Checklist

✅ Test all pages work
✅ Test navigation links
✅ Test contact form
✅ Check mobile responsiveness
✅ Verify social media links
✅ Test all buttons and interactions
✅ Check SEO meta tags (view page source)

## Performance Tips

- Images: Use WebP format
- Keep images under 500KB
- Enable caching
- Monitor with Lighthouse

---

**Need help?** Contact Federico at +34 637 73 80 54
