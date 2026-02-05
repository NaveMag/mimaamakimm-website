# הוראות פרסום האתר - Deployment Instructions

## מוכן לפרסום! Your site is ready to deploy!

---

## Step 1: Register Your Domain (רישום דומיין)

Go to one of these domain registrars and register `mimaamakimm.com`:

1. **Namecheap** (Recommended): https://www.namecheap.com
   - Search for "mimaamakimm.com"
   - ~$10/year for .com domains
   
2. **Cloudflare Registrar**: https://www.cloudflare.com/products/registrar/
   - Cheapest option, at-cost pricing
   - ~$9/year for .com domains

3. **Google Domains**: https://domains.google
   - Easy integration with Google services
   - ~$12/year for .com domains

**After registration, save your login credentials - you'll need them later!**

---

## Step 2: Create Netlify Account (יצירת חשבון Netlify)

1. Go to https://www.netlify.com
2. Click "Sign up" (free)
3. You can sign up with:
   - Email
   - GitHub account (recommended for easier updates)
   - GitLab or Bitbucket

---

## Step 3: Deploy Your Website (פרסום האתר)

### Option A: Drag and Drop (הכי קל!)

1. Log in to Netlify
2. Go to "Sites" in the dashboard
3. Click "Add new site" → "Deploy manually"
4. **Drag the zip file to the upload area:**
   
   📁 `C:\Users\Admin\Documents\git\mimaamakimm_deploy.zip`
   
   OR drag the entire folder:
   
   📁 `C:\Users\Admin\Documents\git\mimaamakimm_web`

5. Wait for deployment (usually 1-2 minutes)
6. Your site will be live at: `random-name.netlify.app`

### Option B: Connect to GitHub (מומלץ לעדכונים עתידיים)

1. Create a GitHub account if you don't have one: https://github.com
2. Create a new repository named `mimaamakimm-website`
3. Push your code to GitHub:
   ```
   git remote add origin https://github.com/YOUR_USERNAME/mimaamakimm-website.git
   git branch -M main
   git push -u origin main
   ```
4. In Netlify: "Add new site" → "Import from Git"
5. Connect your GitHub account
6. Select your repository
7. Click "Deploy site"

---

## Step 4: Connect Your Domain (חיבור הדומיין)

1. In Netlify dashboard, go to your site
2. Click "Site settings" → "Domain management"
3. Click "Add custom domain"
4. Enter: `mimaamakimm.com`
5. Netlify will show you DNS records to configure

### Configure DNS at Your Domain Registrar:

**Option A: Use Netlify DNS (Recommended)**
1. In Netlify, click "Set up Netlify DNS"
2. Netlify will give you nameservers (e.g., dns1.p01.nsone.net)
3. Go to your domain registrar (Namecheap, etc.)
4. Change the nameservers to Netlify's nameservers
5. Wait 24-48 hours for propagation

**Option B: Keep your current DNS**
1. In Netlify, get the IP address for your site
2. Go to your domain registrar's DNS settings
3. Add these records:
   - A record: `@` → Netlify's IP (e.g., 75.2.60.5)
   - CNAME record: `www` → `your-site.netlify.app`

---

## Step 5: Enable HTTPS (אישור SSL)

1. After domain is connected, go to "Site settings" → "Domain management"
2. Scroll to "HTTPS"
3. Click "Verify DNS configuration"
4. Click "Provision certificate"
5. SSL certificate will be issued automatically (free!)

---

## Step 6: Test Your Site (בדיקת האתר)

After deployment, test these:

- [ ] Main page loads: https://mimaamakimm.com
- [ ] All navigation links work
- [ ] Images load correctly
- [ ] Mobile version looks good
- [ ] Contact form appears (note: form submission needs backend setup)
- [ ] Gallery works
- [ ] Hebrew text displays correctly (RTL)

---

## Troubleshooting

### Site shows 404 error
- Check that `index.html` is in the root folder
- Verify the publish directory is set to `/` or empty

### Images not loading
- Check that image paths are correct
- All paths should be relative (e.g., `images/logo.png`, not `/images/logo.png`)

### SSL certificate error
- Wait a few minutes after domain connection
- Try clicking "Retry DNS verification" in Netlify

### Domain not working
- DNS propagation can take up to 48 hours
- Check DNS records are correct at your registrar

---

## Future Updates (עדכונים עתידיים)

### If using Drag-and-Drop:
1. Make changes to your files locally
2. Create a new zip file
3. In Netlify, go to "Deploys"
4. Drag the new zip file to upload

### If using GitHub:
1. Make changes locally
2. Run: `git add .` then `git commit -m "Your message"` then `git push`
3. Netlify will automatically deploy!

---

## Contact Form Setup (אופציונלי)

The current contact form shows a success message but doesn't actually send emails.
To enable real form submissions, choose one of:

1. **Netlify Forms** (Free, easiest)
   - Add `data-netlify="true"` to your form tag
   - Forms will appear in Netlify dashboard

2. **Formspree** (https://formspree.io)
   - Free for 50 submissions/month
   - Easy setup

3. **EmailJS** (https://emailjs.com)
   - Free for 200 emails/month
   - Sends directly to email

---

## Files Included

```
mimaamakimm_web/
├── index.html          # Main homepage
├── css/
│   └── styles.css      # All styles
├── js/
│   └── script.js       # Interactive features
├── images/             # All images
├── pages/              # Sub-pages
│   ├── therapy.html
│   ├── diagnoses.html
│   ├── training.html
│   ├── workshops.html
│   └── trauma-therapy.html
├── netlify.toml        # Netlify configuration
└── .gitignore          # Git ignore file
```

---

## Need Help?

- Netlify Documentation: https://docs.netlify.com
- Netlify Community: https://answers.netlify.com
- Domain Setup Guide: https://docs.netlify.com/domains-https/custom-domains/

בהצלחה! Good luck! 🎉
