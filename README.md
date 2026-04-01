# PDF Document Viewer

A production-quality PDF viewer UI built with React, Carbon Design System, and react-pdf.

## Features
- PDF rendering with react-pdf
- Carbon-based toolbar (navigation, zoom)
- Responsive layout using Carbon Grid
- Optional sidebar for page navigation
- Clean, modular component structure

## Getting Started

### Install dependencies
```
npm install
```

### Run in development
```
npm run dev
```

### Build for production
```
npm run build
```

### Preview production build
```
npm run preview
```

## Folder Structure
```
src/
  components/
    PDFViewer/
      PDFViewer.jsx
      PDFToolbar.jsx
      PDFSidebar.jsx
    Layout/
      AppHeader.jsx
      AppGrid.jsx
  assets/
  styles/
    carbon-overrides.scss
  App.jsx
  index.js
```

## Notes
- Place a sample PDF as `public/sample.pdf` for demo purposes.
- Minimal custom CSS, mostly Carbon overrides.
