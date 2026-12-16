# Siddharth Chandra — Portfolio

A responsive, dependency-free personal website for GitHub Pages. No npm install, build process, API keys, or backend required.

## Preview locally

```powershell
python -m http.server 8000
```

Open http://localhost:8000 in a browser. You can also open `index.html` directly; clipboard support depends on the browser/security context.

## Deploy on GitHub Pages

1. Back up your existing repository.
2. Copy the contents of this folder (including `.nojekyll`, `assets`, `badges_image`, and `certificates`) into the root of the repository, not a nested folder.
3. Commit and push to the publishing branch. Under Settings → Pages, choose Deploy from a branch and the appropriate branch/root if needed.

## What's new

- Editorial cream/forest palette and persistent light/dark mode.
- Responsive navigation, scroll progress and keyboard-accessible global search (Ctrl/Cmd+K).
- 13 projects, category filters, text search and architecture/details dialogs.
- AMD recognition spotlight, leadership timeline, existing badge verification links and certificate gallery with full-image previews.
- Three newly drafted technical explainers, contact copying and downloadable vCard.
- No background particle animation, dead placeholder URLs or external font dependencies.

## Customize before publishing

- `index.html` contains the main content and an embedded JSON data block (`portfolio-data`) for project details and technical notes. When updating a project's title, description or category, update both the visible HTML and the matching JSON entry. New project cards must have a unique `data-project` ID and matching JSON record.
- Verify the added achievement rankings, first-year YGPA, leadership, project descriptions and contact details before publishing. They were supplied in prior conversations, not independently verified. The technical notes are newly drafted example content; review/edit them before presenting them as your writing.
- Existing IBM/Databricks verification links and supplied certificate images are retained. Original PDF documents are preserved in `certificates/` but not publicly linked in the interface; inspect all certificate files for private data before uploading.
- Only known repository links are included. Add actual repository/demo links as available. No placeholder live demos or fabricated metrics are included.
- `style.css` defines the responsive design and theme tokens; `script.js` implements the interactive features.
