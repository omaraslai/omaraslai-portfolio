# Design Updates - Portfolio Redesign

## Overview

The portfolio has been redesigned with a focus on minimalism, elegance, and a unique file browser interface for essays inspired by Jupyter Lab.

## Key Changes

### 1. Homepage Redesign
- **Large serif typography** using Crimson Pro font for the name heading
- **Minimal layout** with vertical centering and generous whitespace
- **Removed card-based navigation** for a cleaner, more focused presentation
- **Simplified tagline** and introduction

### 2. Navigation & Layout
- **Cleaner navigation bar** with more subtle borders and spacing
- **Increased whitespace** throughout (24px → 32px vertical spacing)
- **Wider max-width** (4xl → 6xl) for better use of screen space
- **More breathing room** in padding and margins

### 3. Essays Section - File Browser Interface

#### Jupyter Lab-Inspired Design
- **Dark-themed file browser** resembling a code editor's file explorer
- **Directory header** showing path (`~/essays`) and file count
- **Sortable columns**:
  - Name (alphabetical)
  - Modified (by date)
  - Size (by reading time)
- **File metadata display**:
  - Modified timestamp with human-readable format ("2 days ago", "3 weeks ago")
  - Reading time estimate
  - Essay description

#### File Icons
Essays are automatically tagged with contextual icons:
- 📈 Gradient descent, optimization topics
- 🧠 Transformers, neural networks
- 📊 Bias-variance, statistical topics
- 📉 Visualization-focused essays
- 💾 Data-related topics
- 📝 General essays

#### Interactive Behavior
- **Click to expand** - essays slide in from the right
- **No page navigation** - stay in the file browser view
- **Smooth transitions** with CSS transforms
- **Close button** or ESC key to dismiss
- **Backdrop prevents scrolling** while essay is open

### 4. Essay Viewer
- **Full-screen slide-in panel** with smooth animation
- **Large serif heading** matching the overall design
- **Fixed close button** (top-right) with subtle styling
- **Preserved Jupyter cell styling** for code blocks
- **All interactive features intact** (code execution, math, syntax highlighting)

### 5. Typography & Spacing
- **Serif headings** (Crimson Pro) for elegance
- **Sans-serif body** (system fonts) for readability
- **Larger font sizes** across the board
- **Increased line height** for better readability
- **More whitespace** between sections

### 6. Color & Theme
- **Softer borders** (gray-100/900 instead of 200/800)
- **Subtle hover states** on navigation links
- **Dark file browser** even in light mode (intentional design choice)
- **Better dark mode contrast** with adjusted background colors

## Technical Implementation

### New Components
1. **FileBrowser.tsx** - Jupyter Lab-style file explorer
2. **EssayViewer.tsx** - Slide-in essay reader
3. **EssaysBrowser.tsx** - Client component wrapper

### Architecture Changes
- **API route** (`/api/essays/[slug]`) for server-side markdown rendering
- **Client/Server separation** - file browser is client-side, markdown processing is server-side
- **Improved performance** - essays are loaded on-demand via API

### CSS Additions
- **File browser styles** in globals.css
- **Slide-in animations** with CSS transforms
- **Serif font** integration via Google Fonts
- **Custom CSS variables** for file browser theming

## User Experience Improvements

1. **Faster navigation** - no page loads when browsing essays
2. **Better context** - file browser shows all essays at once
3. **Sortable content** - find essays by name, date, or length
4. **Visual hierarchy** - icons help identify essay types
5. **Keyboard support** - ESC to close essays
6. **Elegant aesthetics** - professional, academic feel

## Preserved Features

All original interactive features remain fully functional:
- ✅ Live Python code execution (Pyodide)
- ✅ Live JavaScript code execution
- ✅ Interactive Plotly charts
- ✅ KaTeX math rendering
- ✅ Syntax highlighting
- ✅ Light/dark theme toggle
- ✅ Reading time estimates
- ✅ Responsive design
- ✅ Static site generation

## Development Notes

### Running the Site
```bash
npm run dev
# Visit http://localhost:3000
```

### File Structure
```
app/
├── api/essays/[slug]/     # API route for markdown rendering
├── essays/                # Essays listing with file browser
├── about/                 # Updated with new typography
└── page.tsx              # Minimalist homepage

components/
├── FileBrowser.tsx        # File explorer interface
├── EssayViewer.tsx        # Slide-in essay reader
├── EssaysBrowser.tsx      # Client wrapper
├── Navigation.tsx         # Updated navigation
└── ThemeToggle.tsx        # Existing theme switcher
```

### Browser Support
- Modern browsers with CSS transform support
- Flexbox and Grid layout support
- JavaScript enabled (for interactive features)

## Future Enhancements

Potential additions:
- Search/filter in file browser
- Folder organization for essay categories
- Keyboard shortcuts for navigation
- Essay tags and filtering
- Breadcrumb navigation in essay viewer
- Table of contents for long essays

---

**Design Philosophy**: The redesign prioritizes elegance, whitespace, and a unique browsing experience while maintaining all the interactive technical features that make the essays engaging and educational.
