# ShipLog — Changelog & Feedback

A minimal changelog with inline comments for indie developers.

## Features

- 📝 Markdown-based changelogs with frontmatter
- 💬 GitHub Discussions integration (via Giscus)
- 🎨 Linear-style dark theme
- ⚡ Static site generation (SSG)
- 🚀 Zero backend required

## Getting Started

1. Clone this repo
2. Install dependencies: `npm install`
3. Update Giscus config in `components/GiscusComments.tsx`
4. Add your changelogs to `content/changelog/`
5. Build: `npm run build`
6. Deploy to Vercel

## Giscus Setup

1. Enable GitHub Discussions on your repo
2. Install [Giscus app](https://github.com/apps/giscus) on your repo
3. Get repo info from [giscus.app](https://giscus.app)
4. Update `components/GiscusComments.tsx` with your repo details

## Writing Changelogs

Create markdown files in `content/changelog/`:

```markdown
---
date: '2026-03-31'
version: 'v1.2.0'
title: 'Feature name'
---

Your changelog content here...
```

## Deploy

```bash
npm run build
# Deploy 'dist' folder to Vercel
```

## License

MIT
