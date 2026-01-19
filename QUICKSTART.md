# Quick Start Guide

## Run Locally

```bash
# Start the development server
npm run dev

# Open http://localhost:3000 in your browser
```

## Add a New Essay

1. Create a file in `essays/your-essay-name.md`
2. Add this frontmatter at the top:

```markdown
---
title: "Your Essay Title"
date: "2025-01-20"
description: "Brief description"
---

# Your Essay Title

Write your content here...
```

3. That's it! Your essay will automatically appear on the `/essays` page

## Essay Features

### Code Blocks

\`\`\`python
print("Hello, world!")
\`\`\`

### Math Equations

Inline: `$E = mc^2$`

Display:
```
$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$
```

### Headings, Lists, Links

Standard markdown syntax works everywhere.

## Deploy

### Vercel (Easiest)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click Deploy

### Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import your repository
4. Deploy

## Customization

- **Homepage**: Edit `app/page.tsx`
- **About page**: Edit `app/about/page.tsx`
- **Navigation**: Edit `components/Navigation.tsx`
- **Styles**: Edit `app/globals.css` or `tailwind.config.ts`
- **Site metadata**: Edit `app/layout.tsx`

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Run production server
npm run lint     # Run linter
```

## Need Help?

Check [README.md](README.md) for detailed documentation.
