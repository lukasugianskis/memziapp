# Vercel Deployment Configuration

## Changes Made

This project has been completely restructured and configured for Vercel deployment.

### 1. **API Structure** (`/api/index.js`)
- Moved server logic from `server.js` to `api/index.js` for Vercel serverless functions
- Removed Socket.io functionality (not compatible with Vercel's serverless model)
- All Express routes now properly serve static files and APIs

### 2. **Static Files** (`/docs`)
- All static HTML, CSS, and images are in the `/docs` directory
- Vercel automatically serves these as static assets
- All relative paths in HTML files have been converted to absolute paths

### 3. **Path Fixes**
All HTML files have been updated to use absolute paths:
- Image paths: `images/file.png` → `/docs/images/file.png`
- CSS paths: `loading.css` → `/docs/loading.css`
- JavaScript imports: `./userDataCache.js` → `/docs/userDataCache.js`
- Navigation links: `home.html` → `/docs/home.html`
- Subject links: `./chemistry.html` → `/docs/subjects/chemistry.html`

### 4. **Vercel Configuration** (`vercel.json`)
- Routes all `/api/*` requests to the serverless function
- Serves static files from `/docs` directory
- Properly handles HTML file routing
- Excludes unnecessary files from deployment

### 5. **Deployment Ignore** (`.vercelignore`)
- Excludes local development files from Vercel deployment
- Avoids uploading documentation and unused files

## How to Deploy

1. Push your code to GitHub:
```bash
git add .
git commit -m "Fix Vercel deployment paths and structure"
git push origin main
```

2. Connect your GitHub repository to Vercel:
- Go to https://vercel.com
- Click "Add New" → "Project"
- Select your GitHub repository
- Vercel will automatically detect the configuration

3. The deployment will:
- Build and deploy the Express API
- Serve all static files from `/docs`
- Route requests appropriately

## Local Development

To run locally:
```bash
npm install
npm start
```

Server runs on `http://localhost:3000`

## Key Files

- `api/index.js` - Express server for APIs
- `vercel.json` - Vercel deployment configuration
- `.vercelignore` - Files to exclude from deployment
- `docs/` - All static files and HTML
- `package.json` - Dependencies and scripts

## Troubleshooting

If paths still don't work:
1. Check browser DevTools console for 404 errors
2. Verify all paths in HTML files are absolute (start with `/`)
3. Ensure files exist in the `/docs` directory
4. Clear browser cache and redeploy

## Notes

- Socket.io has been removed due to Vercel's serverless limitations
- Real-time features should be moved to a dedicated service (Firebase Realtime DB, etc.)
- All API endpoints are available at `/api/*` paths
