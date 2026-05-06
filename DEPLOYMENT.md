# BeanScene Deployment Guide

## Quick Deployment to Vercel

Vercel is the easiest way to deploy Next.js applications. It's the recommended platform for BeanScene.

### Step 1: Prepare Your Repository

```bash
cd BeanScene-Chatbot

# Initialize git if not already done
git init
git add .
git commit -m "Initial BeanScene commit"
git branch -M main

# Add your GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/BeanScene-Chatbot.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Select the repository you just pushed
5. Vercel will auto-detect Next.js configuration
6. Click "Deploy"

### Step 3: Configure Environment Variables

1. Go to your project settings on Vercel
2. Navigate to "Environment Variables"
3. Add the following:
   - **Key:** `GROQ_API_KEY`
   - **Value:** Your Google Gemini API key (from https://ai.google.dev/)
4. Click "Save"

### Step 4: Redeploy

After adding environment variables:
1. Go to "Deployments" tab
2. Click the three dots on the latest deployment
3. Select "Redeploy"

Your app will be live at `https://your-project.vercel.app`

---

## Deploy to Other Platforms

### AWS Amplify

1. Push to GitHub
2. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
3. Click "New App" → "Host Web App"
4. Connect GitHub repository
5. Add environment variables in build settings
6. Deploy

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=.next
```

Add `GROQ_API_KEY` in Netlify dashboard → Site settings → Build & deploy → Environment

### Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t beanscene .
docker run -e GROQ_API_KEY=your_key -p 3000:3000 beanscene
```

### Manual VPS (Ubuntu/Linux)

1. SSH into your server
2. Install Node.js:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. Clone and setup:
   ```bash
   git clone your-repo
   cd BeanScene-Chatbot
   npm install
   npm run build
   ```

4. Install PM2 for process management:
   ```bash
   sudo npm install -g pm2
   pm2 start npm --name "beanscene" -- start
   pm2 startup
   pm2 save
   ```

5. Setup Nginx reverse proxy:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
       }
   }
   ```

6. Enable HTTPS with Let's Encrypt:
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

## Optimization for Production

### Image Optimization

Already configured in `next.config.js`:
- Automatic image optimization
- WebP conversion
- Lazy loading

### Code Splitting

Next.js automatically handles code splitting. You can verify in build output:
```bash
npm run build
# Look for chunk sizes in console output
```

### Database (Optional Enhancement)

To persist newsletter subscriptions, add a database:

1. **Supabase (PostgreSQL):**
   ```bash
   npm install @supabase/supabase-js
   ```

2. Update `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_url
   SUPABASE_SERVICE_KEY=your_key
   ```

3. Modify `/api/newsletter/route.js` to use Supabase

### Monitoring

Set up monitoring for production:

1. **Vercel Analytics** - Built-in, automatic
2. **Sentry** - Error tracking:
   ```bash
   npm install @sentry/nextjs
   ```

3. **Google Analytics** - Add to `_document.js`

### Performance Checklist

- ✅ Images optimized (Unsplash URLs)
- ✅ Code splitting enabled
- ✅ CSS minified (Tailwind)
- ✅ Static generation for routes
- ✅ Caching headers set
- ✅ GZIP compression enabled
- ✅ JavaScript minimized

---

## Custom Domain Setup (Vercel)

1. Go to Project Settings → Domains
2. Click "Add Domain"
3. Enter your domain (e.g., beanscene.com)
4. Choose connection method:
   - **Nameservers:** Point your domain registrar DNS to Vercel
   - **CNAME:** Add CNAME record pointing to Vercel
5. Wait for DNS propagation (5-48 hours)

---

## Environment Variables

### Development (.env.local)
```
GROQ_API_KEY=your_api_key
```

### Production (Vercel)
Set in Vercel dashboard - same variables as development

### Optional Production Variables
```
# For error tracking
SENTRY_DSN=your_sentry_dsn

# For database
DATABASE_URL=your_database_url

# For analytics
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=your_ga_id
```

---

## Troubleshooting Deployment

### Build fails on Vercel
1. Check build logs in Vercel dashboard
2. Ensure all dependencies are in package.json
3. Verify environment variables are set
4. Check Node.js version compatibility

### Chatbot not responding in production
1. Verify `GROQ_API_KEY` is set correctly
2. Check API key hasn't exceeded quota
3. Test API key at https://ai.google.dev/
4. Check Vercel function logs

### Images not loading
1. Verify Unsplash URLs are correct
2. Check for CORS issues
3. Ensure image domains are allowed in next.config.js

### Newsletter signup fails
1. Check browser console for errors
2. Verify API route is accessible
3. Check browser storage (localStorage)

---

## Rollback

If you need to rollback to a previous version on Vercel:

1. Go to Deployments
2. Find the previous deployment you want to restore
3. Click the three dots
4. Select "Promote to Production"

---

## Performance Monitoring

Check deployment performance:

```bash
# Before deployment
npm run build
npm run start

# Check bundle size
npm run build -- --analyze
```

View your live site:
1. Go to your Vercel project
2. Click "Visit"
3. Check site performance in DevTools (Lighthouse)

---

## SSL/HTTPS

- **Vercel:** Automatic SSL with free Let's Encrypt
- **Other platforms:** Usually automatic or one-click setup

---

## Next Steps After Deployment

1. ✅ Test all pages and features
2. ✅ Test chatbot (verify API key works)
3. ✅ Test recipe filtering and search
4. ✅ Test favorites on multiple browsers
5. ✅ Monitor error logs
6. ✅ Set up analytics (Google Analytics optional)
7. ✅ Share with beta testers

---

## Support

For deployment issues:
- Check Vercel Status: https://www.vercelstatus.com/
- Next.js Docs: https://nextjs.org/docs/deployment
- Gemini API Issues: https://ai.google.dev/

Happy deploying! ☕
