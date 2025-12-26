# Deployment Guide

This documentation site is ready to deploy to Vercel or any static hosting service.

## Vercel Deployment (Recommended)

1. **Connect Repository**
   - Push your code to GitHub/GitLab/Bitbucket
   - Go to [Vercel](https://vercel.com) and import your repository

2. **Configure Build Settings**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **Root Directory**
   - If your docs are in a subdirectory, set Root Directory to `docs`

4. **Deploy**
   - Click Deploy and Vercel will automatically build and deploy your site

## Manual Deployment

### Build the site:
```bash
cd docs
npm install
npm run build
```

### Deploy to any static host:
- The `dist` folder contains all static files
- Upload the contents of `dist` to your hosting service

### Popular hosting options:
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Use GitHub Actions to build and deploy
- **Cloudflare Pages**: Connect repository and set build command
- **AWS S3 + CloudFront**: Upload `dist` contents to S3 bucket

## Environment Variables

No environment variables are required for this documentation site.

## Custom Domain

After deployment, you can add a custom domain in your hosting provider's settings.





