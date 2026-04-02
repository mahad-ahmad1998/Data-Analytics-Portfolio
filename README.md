# Data Analytics Portfolio

A production-ready portfolio website built with Next.js 14 and Tailwind CSS, showcasing Power BI dashboards and SQL/BigQuery projects.

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles, animations, fonts
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main portfolio page (all-in-one)
├── lib/
│   └── projects.ts          # Project data & case studies
├── public/
│   └── images/              # Dashboard screenshots
├── next.config.js           # Next.js config (static export)
├── tailwind.config.js       # Tailwind theme customization
├── tsconfig.json
└── package.json
```

## Customization

### Update Your Info
1. Open `app/page.tsx`
2. Update the contact email, LinkedIn URL, and GitHub URL in the Contact section
3. Update the hero section text with your name/title

### Add/Replace Screenshots  
1. Place your dashboard screenshots in `public/images/`
2. Update the `images` array in each project object in `app/page.tsx`

### Modify Projects
All project data is inline in `app/page.tsx` — update titles, descriptions, KPIs, insights, and SQL examples directly.

## Deploy to Vercel

### Option 1: GitHub + Vercel (Recommended)

```bash
# 1. Initialize git
cd portfolio
git init
git add .
git commit -m "Initial commit"

# 2. Create GitHub repo and push
gh repo create my-portfolio --public --push

# 3. Go to vercel.com
#    - Sign in with GitHub
#    - Click "New Project"
#    - Import your repository
#    - Click "Deploy"
```

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd portfolio
vercel

# Follow the prompts
# For production: vercel --prod
```

### Option 3: Static Export

```bash
# Build static files
npm run build

# Output will be in the 'out' folder
# Upload to any static hosting (Netlify, GitHub Pages, etc.)
```

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Typography**: Instrument Serif + DM Sans + JetBrains Mono
- **Icons**: Custom SVG components
- **Deployment**: Vercel (optimized for static export)

## Features

- Dark modern theme with glass-morphism effects
- Responsive design (mobile-first)
- Project detail pages with image galleries
- Syntax-highlighted SQL code blocks
- Smooth animations and hover effects
- SEO-optimized metadata
- Static export for fast global CDN delivery

## License

MIT
