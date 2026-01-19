# Omar Aslai - Personal Portfolio

A minimal personal portfolio website built with Next.js, featuring a Jupyter Lab-inspired file browser and interactive essays with live code execution, visualizations, and mathematical equations.

## Features

- **Minimal, elegant design** with large serif typography and generous whitespace
- **Jupyter Lab-style file browser** for navigating essays
- **Slide-in essay viewer** - read essays without leaving the browser view
- **File system interface** with sortable columns (name, date, reading time)
- **File type icons** that indicate essay content (📊 data viz, 🧠 ML, 📝 general)
- **Live code execution** for Python and JavaScript
- **Interactive visualizations** using Plotly
- **LaTeX/KaTeX math rendering** for equations
- **Syntax highlighting** with support for light/dark themes
- **Reading time estimates** for each essay
- **Fully responsive** design
- **Fast static generation** with Next.js

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm

### Installation

1. Clone this repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Adding New Essays

Adding new essays is simple! Just create a new markdown file in the `essays/` directory:

1. Create a new file: `essays/my-new-essay.md`
2. Add frontmatter with metadata:

```markdown
---
title: "Your Essay Title"
date: "2025-01-20"
description: "A brief description of your essay"
---

# Your Essay Title

Your content here...
```

3. The essay will automatically appear in the essays listing with the correct reading time estimate

### Supported Features in Essays

#### Code Blocks

Use standard markdown code blocks with language specification:

\`\`\`python
def hello():
    print("Hello, world!")
\`\`\`

\`\`\`javascript
console.log("Hello, world!");
\`\`\`

#### Math Equations

Use LaTeX syntax for inline math `$E = mc^2$` and display math:

```
$$
\int_0^\infty e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$
```

#### Interactive Visualizations

While markdown essays display code blocks beautifully, for truly interactive code execution and visualizations, you can extend the essay detail page component to include custom interactive components.

## Project Structure

```
.
├── app/                      # Next.js app directory
│   ├── about/               # About page
│   ├── essays/              # Essays listing and detail pages
│   │   └── [slug]/          # Dynamic essay routes
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout with navigation
│   └── page.tsx             # Homepage
├── components/              # React components
│   ├── CodeExecutor.tsx     # Live code execution component
│   ├── Navigation.tsx       # Site navigation
│   ├── PlotlyChart.tsx      # Interactive chart component
│   └── ThemeToggle.tsx      # Dark/light theme toggle
├── essays/                  # Markdown essay files
├── lib/                     # Utility functions
│   └── markdown.ts          # Markdown processing utilities
└── public/                  # Static assets
```

## Building for Production

Build the static site:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Deployment

This site is ready to deploy to:

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Netlify

1. Push your code to GitHub
2. Connect your repository on [Netlify](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `.next`

### Other Platforms

The site builds to static HTML and can be deployed anywhere that supports Next.js:
- Cloudflare Pages
- GitHub Pages (with appropriate configuration)
- AWS Amplify
- Any static hosting service

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Markdown**: remark, remark-math, remark-gfm
- **Math Rendering**: KaTeX
- **Code Highlighting**: rehype-highlight
- **Python Execution**: Pyodide (in-browser)
- **Visualizations**: Plotly.js

## Customization

### Changing Site Information

Edit the following files to customize:
- `app/layout.tsx` - Site title and metadata
- `app/page.tsx` - Homepage content
- `app/about/page.tsx` - About page content
- `components/Navigation.tsx` - Navigation links

### Styling

- Global styles: `app/globals.css`
- Tailwind configuration: `tailwind.config.ts`
- Jupyter-style code cells are defined in `globals.css`

### Theme Colors

Modify the CSS variables in `app/globals.css`:

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}

.dark {
  --background: #0a0a0a;
  --foreground: #ededed;
}
```

## License

This project is open source and available under the MIT License.

## Author

Omar Aslai - UC Berkeley MIDS

---

Built with ❤️ using Next.js
