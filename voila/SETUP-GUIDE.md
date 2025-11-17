# VOILÀ Concept Store - Complete Setup Guide

## 🎯 What's Left to Complete

Your website is **95% ready** for production! Here's what you need to do to make it 100% live:

### 1. Replace Placeholder Images (CRITICAL)

**Current Status**: SVG placeholders with emojis are being used
**What you need**: Real product photos, event photos, and partner logos

#### Required Images:

**Products (4 images):**
- `/public/products/treats.jpg` - Photo of your artisan dog treats
- `/public/products/accessories.jpg` - Photo of dog collars, leashes, etc.
- `/public/products/doggyccino.jpg` - Photo of your Doggyccino™
- `/public/products/cake.jpg` - Photo of a dog birthday cake

**Events (1 image):**
- `/public/events/social.jpg` - Photo from a Puppy Social Hour event

**Collaborations (4 images):**
- `/public/collaborations/trainers.jpg` - Logo of your dog training partner
- `/public/collaborations/vet.jpg` - Logo of your veterinary partner
- `/public/collaborations/groomers.jpg` - Logo of your grooming partner
- `/public/collaborations/adoption.jpg` - Logo of your adoption center partner

**Social Media (1 image):**
- `/public/og-image.jpg` - This appears when sharing on Facebook/LinkedIn (1200x630px)

#### Image Guidelines:
- **Format**: JPG or PNG (WebP recommended for better performance)
- **Size**: Keep under 500KB per image
- **Dimensions**:
  - Products: 400x400px minimum
  - Events: 800x500px minimum
  - Collaborations: 300x200px minimum
  - Social sharing: 1200x630px exactly

#### How to Add Images:
1. Take/prepare your photos
2. Optimize them (use [TinyPNG.com](https://tinypng.com) or similar)
3. Name them exactly as shown above
4. Place them in the correct `/public/...` folders
5. Push to GitHub and redeploy

---

### 2. Connect Shopify Store (IMPORTANT)

**Current Status**: All product links go to `"#"` (nowhere)
**What you need**: Shopify product URLs

#### Steps to Connect Shopify:

1. **Get your Shopify product URLs:**
   - Go to your Shopify admin
   - Products → Select each product
   - Copy the "Online Store" URL

2. **Update the product URLs:**
   - Open `src/data/siteData.ts`
   - Find the `products` array
   - Replace `shopifyUrl: "#"` with your actual URLs:

   ```typescript
   {
     id: 1,
     name: "Artisan Dog Treats",
     // ...
     shopifyUrl: "https://voila-concept.myshopify.com/products/artisan-treats",
   },
   ```

3. **Optional: Add Shopify Buy Button:**
   - For advanced integration, add the Shopify Buy SDK
   - Contact Federico for help implementing this

---

### 3. Setup Contact Form Email (IMPORTANT)

**Current Status**: Form validates and shows success, but doesn't send emails
**What you need**: Email service account (choose one)

#### Option A: Formspree (Easiest, Recommended)

1. Go to [formspree.io](https://formspree.io) and sign up (free plan works)
2. Create a new form
3. Copy your Form ID (looks like: `abc123xyz`)
4. Create `.env.local` file in `/voila` directory:
   ```
   NEXT_PUBLIC_FORMSPREE_ID=abc123xyz
   ```
5. Update `src/components/sections/Contact.tsx` line 73-77:
   ```typescript
   const response = await fetch(
     `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`,
     {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(formData),
     }
   );

   if (!response.ok) throw new Error('Failed to send');
   ```
6. Remove the mock delay (line 80)
7. Deploy to Vercel and add the environment variable there too

#### Option B: Netlify Forms (Free if using Netlify)

1. Add `data-netlify="true"` to your form tag
2. That's it! Netlify handles the rest
3. View submissions in Netlify dashboard

#### Option C: SendGrid (More professional)

1. Sign up at [SendGrid.com](https://sendgrid.com)
2. Create API key
3. Create API route at `src/app/api/contact/route.ts`
4. Contact Federico if you need help with this

---

### 4. Add Custom Domain (Optional but Recommended)

After deploying to Vercel:

1. Go to your Vercel project → Settings → Domains
2. Add your domain (e.g., `voilaconcept.com`)
3. Update your DNS records as instructed:
   - **A Record**: Point to `76.76.21.21`
   - **CNAME for www**: Point to `cname.vercel-dns.com`
4. Wait 24-48 hours for DNS propagation

---

### 5. Add Google Analytics (Optional)

1. Create Google Analytics 4 property
2. Get your Measurement ID (G-XXXXXXXXXX)
3. Add to `.env.local`:
   ```
   NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
   ```
4. Update `src/app/layout.tsx` to include the GA script

---

## 🚀 Deployment Steps

### First Time Deployment:

1. **Install dependencies:**
   ```bash
   cd voila
   npm install
   ```

2. **Test locally:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

3. **Build for production:**
   ```bash
   npm run build
   ```
   Fix any errors that appear

4. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "feat: complete VOILÀ website"
   git push origin main
   ```

5. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site is live! 🎉

### Updating Content Later:

1. Edit `src/data/siteData.ts` or replace images
2. Commit and push to GitHub
3. Vercel auto-deploys within 1 minute

---

## 📝 How to Update Content

### Update Text Content:
All text is in `src/data/siteData.ts`. Open it and edit:

- **Brand info**: `brand.name`, `brand.tagline`, etc.
- **About section**: `about.description` array
- **Products**: `products` array
- **Events**: `events` array
- **Collaborations**: `collaborations` array

### Add a New Product:
```typescript
{
  id: 5,
  name: "New Product Name",
  description: "Product description",
  price: "€XX",
  image: "/products/newproduct.jpg",  // Add image to /public/products/
  shopifyUrl: "https://your-store.myshopify.com/products/new-product",
}
```

### Add a New Event:
```typescript
{
  id: 2,
  title: "Dog Training Workshop",
  date: "Every Sunday",
  time: "10:00 - 12:00",
  location: "VOILÀ Concept Store, Barcelona",
  description: "Professional dog training sessions...",
  image: "/events/training.jpg",  // Add image to /public/events/
}
```

---

## ✅ Pre-Launch Checklist

Before going live, check:

- [ ] All placeholder images replaced with real photos
- [ ] Shopify product URLs updated
- [ ] Contact form connected to email service
- [ ] Test contact form submission
- [ ] Test all navigation links
- [ ] Test on mobile phone
- [ ] Test on tablet
- [ ] Check spelling/grammar
- [ ] Verify phone number and email are correct
- [ ] Test social media links
- [ ] Run Lighthouse audit (aim for 90+ score)
- [ ] Add custom domain (optional)
- [ ] Setup Google Analytics (optional)

---

## 🆘 Getting Help

**Built by Prisma Branding**

**Contact Federico:**
- **Email**: contact@brandprisma.com
- **Phone**: +34 637 73 80 54
- **Website**: www.brandprisma.com

**Common Issues:**

**Build fails?**
- Check `npm run build` output for errors
- Make sure all images exist
- Check for TypeScript errors

**Images not showing?**
- Verify file names match exactly
- Check file extensions (.jpg vs .png)
- Make sure images are in `/public` folder

**Form not sending emails?**
- Check environment variables are set
- Verify Formspree ID is correct
- Check browser console for errors

---

## 🎨 Customization Ideas

Want to enhance your site? Contact Federico for:

- **Blog section** - Share dog care tips
- **Online booking** - Appointment system for events
- **Newsletter signup** - Build your email list
- **Instagram feed** - Show latest posts
- **Customer reviews** - Testimonials section
- **Live chat** - Real-time customer support
- **Multi-language** - English + Spanish versions
- **Advanced Shopify** - Full e-commerce integration

---

**Your beautiful website is ready to launch! 🎉**

Just follow the steps above to make it 100% complete.
