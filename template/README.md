# SNBT Quiz Templates

This directory contains templates for creating new quiz pages using the refactored architecture.

## Files in This Directory

### 📄 template.html
Minimal HTML shell that references external CSS and JS files. Copy this to create new quiz pages.

**Usage:**
```bash
cp template/template.html contents/mynewpage.html
# Then update the script src to point to your data file
```

**Note:** Quiz pages should be placed in the `contents/` directory.

### 🎨 template.css
Complete stylesheet for quiz pages. Copy this if setting up a new project from scratch.

**Usage:**
```bash
# If creating a new project:
mkdir css
cp template/template.css css/style.css

# For existing project: css/style.css already exists
```

### 📊 data-template.js
Template for CONFIG and soalData with comprehensive examples and documentation. Copy this to create page-specific data.

**Usage:**
```bash
cp template/data-template.js js/data-mynewpage.js
# Then fill in CONFIG and soalData with your content
```

### 📖 prompt-guide.md
Complete guide for creating quiz pages, including:
- File structure overview
- Step-by-step workflow
- CONFIG and soalData formatting rules
- LaTeX usage guidelines
- Complete examples
- Troubleshooting tips

**Start here if you're new to creating quiz pages!**

## Quick Start

### For Adding to Existing Project

1. **Read the guide first:**
   ```bash
   cat template/prompt-guide.md
   ```

2. **Create your data file:**
   ```bash
   cp template/data-template.js js/data-latihan1.js
   ```
   Edit `js/data-latihan1.js` and fill in CONFIG and soalData.

3. **Create your HTML file:**
   ```bash
   cp template/template.html contents/latihan1.html
   ```
   Edit line ~89 to reference your data file: `<script src="/js/data-latihan1.js"></script>`

4. **Update navigation in ALL data files:**
   Add your new page to CONFIG.nav in all existing data files.

5. **Test:**
   Open `contents/latihan1.html` in your browser.

### For Creating New Standalone Project

1. **Set up directory structure:**
   ```bash
   mkdir my-quiz-project
   cd my-quiz-project
   mkdir contents css js
   ```

2. **Copy template files:**
   ```bash
   cp /path/to/template/template.css css/style.css
   cp /path/to/template/data-template.js js/data-page1.js
   cp /path/to/template/template.html contents/page1.html
   ```

3. **Edit your data file and HTML as needed.**

## Architecture

```
New Page = Minimal HTML + Your Data + Shared Resources

┌─────────────────┐

---

## UI/UX Features (Revision 1)

The quiz pages now include these modern UI enhancements:

### 1. **Clickable Navbar Title**
- Click the navbar title to return to homepage (`/index.html`)
- Hover effect for better interactivity

### 2. **Mobile-Responsive Design**
- Content automatically adjusts width based on screen size:
  - Desktop (>768px): 55% width
  - Tablet (≤768px): 90% width
  - Mobile (≤480px): 95% width with optimized layout
- Responsive header layout on small screens

### 3. **Floating Dropdown Menu**
- Hamburger button positioned in navbar (top-right)
- Clicking hamburger opens a floating dropdown menu below navbar
- Menu features:
  - Position: Fixed at top: 48px, right: 24px
  - Compact design with rounded corners and shadow
  - Smooth animation (opacity + slide down effect)
  - On mobile: Spans full width for better usability
  - Click outside or close button to dismiss

These features are built into both `css/style.css` and `template/template.css`.

### 4. **Table of Contents Sidebar** (New!)
- Fixed left sidebar showing navigation for all questions
- Two sections:
  - **Soal** - Lists all question numbers (1, 2, 3, ...)
  - **Pembahasan** - Lists all answer numbers (1, 2, 3, ...)
- Features:
  - Click any number to scroll smoothly to that section
  - Active section highlighted as you scroll (purple background)
  - Sticky positioning (stays visible while scrolling)
  - Automatically hidden on tablet/mobile (<1024px)
- Generated dynamically from `soalData`

