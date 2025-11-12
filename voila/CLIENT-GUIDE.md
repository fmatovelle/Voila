# VOILÀ Concept Store Website - Client Guide

## 🎉 Welcome to Your New Website!

Your beautiful VOILÀ Concept Store website is ready! This guide will help you understand how to manage and update your site.

## 📁 What You Have

✅ Fully responsive website (works on mobile, tablet, desktop)
✅ Smooth animations and modern design
✅ SEO optimized structure
✅ Contact form ready
✅ Shopify integration ready
✅ Social media links integrated

## 🎨 Your Brand Colors

- **Red**: #A40000 (main brand color)
- **Yellow**: #FDC441 (accent)
- **Cream**: #F5EAE0 (background)
- **Orange**: #EF852F (highlights)

## 📝 How to Update Content

All your website content is in one file: `src/data/siteData.ts`

### To Change Text:
1. Open `src/data/siteData.ts`
2. Find the section you want to edit
3. Update the text
4. Save the file
5. The website will update automatically

### To Add Products:
```javascript
{
  id: 5,
  name: "Your Product Name",
  description: "Product description",
  price: "€XX",
  image: "/products/yourimage.jpg",
  shopifyUrl: "your-shopify-link",
}
```

### To Add Images:
1. Place images in the `public/` folder
2. Update the image path in `siteData.ts`
3. Example: `image: "/products/treats.jpg"`

## 🚀 How to Deploy

### Option 1: Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"
6. Done! Your site is live

### Option 2: Netlify
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site"
4. Connect to GitHub
5. Deploy

### Option 3: Cloudflare Pages
1. Push code to GitHub
2. Go to Cloudflare Dashboard
3. Pages → Create a project
4. Connect repository
5. Deploy

## 🔗 Connect Your Domain

Once deployed, you can connect your existing domain:

**For Vercel:**
1. Go to your project settings
2. Domains → Add Domain
3. Enter your domain (e.g., voilaconcept.com)
4. Follow DNS instructions

**For Netlify/Cloudflare:**
Similar process in their domain settings

## 🛍️ Connect Shopify

1. Get your Shopify product links
2. Update `shopifyUrl` in `siteData.ts`
3. Replace with actual product URLs

## 📧 Contact Form

The contact form currently shows an alert. To make it functional:

**Option 1: Use Formspree**
- Sign up at formspree.io
- Update form action in `Contact.tsx`

**Option 2: Use Netlify Forms**
- Automatically works if deployed on Netlify

**Option 3: Custom API**
- Federico can set this up for you

## 📱 Social Media

Update your social links in `src/data/siteData.ts`:
- Instagram: https://www.instagram.com/voilaconceptstore
- LinkedIn: https://www.linkedin.com/company/voila-concept-s-l/

## 🐕 Adding Real Images

Replace placeholder images with your photos:

1. **Logo**: Add to `public/logo.png`
2. **Products**: Add to `public/products/`
3. **Events**: Add to `public/events/`
4. **About**: Add to `public/about/`

Then update paths in `siteData.ts`

## 🆘 Need Help?

Contact Federico:
- **Email**: contact@brandprisma.com
- **Phone**: +34 637 73 80 54
- **Website**: www.brandprisma.com

## ✨ Future Enhancements

Want to add more features? Contact Federico for:
- Blog section
- Online booking system
- Newsletter signup
- Google Maps integration
- Analytics setup
- More advanced Shopify integration

---

**Built with ❤️ by Prisma Branding**

Enjoy your beautiful new website! 🎉
