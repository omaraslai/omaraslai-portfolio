# Sidebar Navigation Feature

## Overview

The essay viewer now includes a toggleable sidebar that allows you to browse and switch between essays without closing the current essay view.

## How It Works

### Opening an Essay
1. Navigate to the `/essays` page
2. Click on any essay in the file browser
3. The essay slides in from the right

### Browsing While Reading
1. While reading an essay, click the **hamburger menu icon** (☰) in the top-left corner
2. A sidebar slides in from the left showing the Jupyter Lab-style file browser
3. Click any essay in the sidebar to instantly switch to it
4. The sidebar remains open, allowing you to continue browsing

### Closing the Sidebar
- Click the hamburger icon again to close the sidebar
- Press `ESC` to close the sidebar (first press closes sidebar, second press closes essay viewer)
- The content smoothly adjusts as the sidebar opens/closes

### Closing the Essay Viewer
- Click the **close button** (×) in the top-right corner
- Press `ESC` when the sidebar is closed
- Returns you to the main essays list

## User Experience

**Key Benefits:**
- No page reloads when switching essays
- Browse all essays while reading one
- Smooth animations and transitions
- Keyboard shortcuts for efficiency
- File browser stays accessible

**Visual Cues:**
- Hamburger icon (☰) = sidebar closed
- X icon in sidebar button = sidebar open
- Content shifts smoothly when sidebar opens
- 380px sidebar width for comfortable browsing

## Technical Details

### Components Updated
- **EssayViewer.tsx**: Added sidebar state and toggle logic
- **EssaysBrowser.tsx**: Passes essay list and selection handler to viewer
- **globals.css**: Added sidebar styles and animations

### CSS Classes
- `.essay-sidebar`: Left sidebar container
- `.essay-sidebar.open`: Sidebar visible state
- `.essay-viewer-main`: Main content area
- `.essay-viewer-main.sidebar-open`: Content shifted right when sidebar open
- `.sidebar-toggle`: Toggle button styling

### Animations
- Sidebar slides in/out from left with `translateX` transform
- Main content smoothly shifts with `margin-left` transition
- Both animations use `0.3s ease-in-out` timing

### Keyboard Shortcuts
- `ESC`: Close sidebar (if open) or close essay viewer (if sidebar closed)
- Smart ESC handling prevents accidental closures

## Implementation Notes

### State Management
```typescript
const [sidebarOpen, setSidebarOpen] = useState(false);
```

### Event Handling
- Toggle button switches sidebar state
- ESC key has conditional behavior based on sidebar state
- Sidebar closes automatically when essay viewer closes

### Responsive Behavior
- Sidebar: Fixed 384px width (96 = w-96 in Tailwind)
- Main content: Shifts 380px right when sidebar open
- Smooth transitions prevent jarring layout shifts

## Future Enhancements

Potential improvements:
- Remember sidebar state in localStorage
- Add swipe gestures for mobile
- Keyboard navigation within file browser
- Highlight currently open essay in sidebar
- Search/filter within sidebar
- Customizable sidebar width

---

This feature transforms the essay reading experience into a true file browser navigation system, similar to modern code editors like VS Code or Jupyter Lab.
