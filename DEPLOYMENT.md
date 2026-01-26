# Deployment Guide for African Goods Store

This guide will help you deploy the African Goods Store to various hosting platforms.

## Option 1: Vercel (Recommended - Easiest)

Vercel is the easiest way to deploy this project with automatic builds and deployments.

### Steps:

1. **Prerequisites**
   - GitHub account
   - Vercel account (free - sign up at https://vercel.com)

2. **Push to GitHub** (if not already done)
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

3. **Deploy to Vercel**
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Select your repository
   - Click "Deploy"
   - Wait ~30 seconds

4. **Your site is live!**
   - Vercel will provide a URL like: `https://ecomm-store-pmgxmedia.vercel.app`
   - You can add a custom domain in settings

### Vercel Features:
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Auto-deploys on git push
- ✅ Preview deployments for PRs
- ✅ Free for personal projects

---

## Option 2: Netlify

Another excellent free hosting option with drag-and-drop deployment.

### Steps:

1. **Via Netlify Drop**
   - Go to https://app.netlify.com/drop
   - Drag and drop your project folder
   - Done! Get your URL

2. **Via Git (Better for updates)**
   - Go to https://app.netlify.com
   - Click "New site from Git"
   - Connect to GitHub
   - Select your repository
   - Click "Deploy site"

### Netlify Features:
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Auto-deploys on git push
- ✅ Form handling
- ✅ Free for personal projects

---

## Option 3: GitHub Pages

Free hosting directly from your GitHub repository.

### Steps:

1. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click "Settings"
   - Scroll to "Pages" section
   - Under "Source", select "main" branch
   - Click "Save"

2. **Access your site**
   - URL will be: `https://<username>.github.io/<repository-name>`
   - Example: `https://pmgxmedia.github.io/ecomm-store`

### GitHub Pages Features:
- ✅ Free hosting
- ✅ Automatic HTTPS
- ✅ Updates on git push
- ✅ No build required for static sites

---

## Option 4: Cloudflare Pages

Fast, secure, and free hosting.

### Steps:

1. **Create Cloudflare Account**
   - Sign up at https://pages.cloudflare.com

2. **Connect Repository**
   - Click "Create a project"
   - Connect to GitHub
   - Select your repository
   - Click "Begin setup"
   - Leave build settings empty (static site)
   - Click "Save and Deploy"

### Cloudflare Features:
- ✅ Fastest CDN network
- ✅ Unlimited bandwidth
- ✅ DDoS protection
- ✅ Free SSL

---

## Quick Deploy Links

### One-Click Deploy Buttons

**Deploy to Vercel:**
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/pmgxmedia/ecomm-store)

**Deploy to Netlify:**
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/pmgxmedia/ecomm-store)

---

## Custom Domain Setup

After deploying to any platform:

1. **Purchase a domain** (from Namecheap, Google Domains, etc.)

2. **Add domain to your hosting platform**
   - Vercel: Settings → Domains
   - Netlify: Domain settings → Add custom domain
   - GitHub Pages: Settings → Pages → Custom domain

3. **Update DNS records**
   - Follow platform-specific instructions
   - Usually involves adding A or CNAME records

---

## Environment Variables

This project doesn't currently use environment variables, but if you add backend functionality:

### Vercel
- Go to Settings → Environment Variables
- Add your variables
- Redeploy

### Netlify
- Go to Site settings → Build & deploy → Environment
- Add variables
- Trigger redeploy

---

## Monitoring & Analytics

### Add Google Analytics

1. Get tracking ID from Google Analytics
2. Add to `index.html` before `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## Troubleshooting

### Site not loading?
- Check if deployment succeeded
- Verify all files are committed
- Clear browser cache

### CSS/JS not loading?
- Verify file paths are relative (not absolute)
- Check browser console for errors

### Cart not persisting?
- localStorage must be enabled in browser
- Some browsers block localStorage in private mode

---

## Performance Optimization

After deployment, test your site:

1. **Google PageSpeed Insights**
   - https://pagespeed.web.dev
   - Should score 90+ for this static site

2. **GTmetrix**
   - https://gtmetrix.com
   - Analyze load times

---

## Support

For deployment issues:
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com
- GitHub Pages: https://docs.github.com/pages

---

## Next Steps

After deployment:
1. ✅ Test all functionality
2. ✅ Share your link
3. ✅ Add custom domain (optional)
4. ✅ Set up analytics (optional)
5. ✅ Add more products
6. ✅ Customize design

**Happy Selling! 🎉**
