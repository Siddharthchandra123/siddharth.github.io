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
- 16 projects, category filters, text search and architecture/details dialogs.
- AMD recognition spotlight, leadership timeline, existing badge verification links and certificate gallery with full-image previews.
- Three newly drafted technical explainers, contact copying and downloadable vCard.
- No background particle animation, dead placeholder URLs or external font dependencies.

## Customize before publishing

- `index.html` contains the main content and an embedded JSON data block (`portfolio-data`) for project details and technical notes. When updating a project's title, description or category, update both the visible HTML and the matching JSON entry. New project cards must have a unique `data-project` ID and matching JSON record.
- Verify the added achievement rankings, first-year YGPA, leadership, project descriptions and contact details before publishing. They were supplied in prior conversations, not independently verified. The technical notes are newly drafted example content; review/edit them before presenting them as your writing.
- Existing IBM/Databricks verification links and supplied certificate images are retained. Original PDF documents are preserved in `certificates/` but not publicly linked in the interface; inspect all certificate files for private data before uploading.
- Only known repository links are included. Add actual repository/demo links as available. No placeholder live demos or fabricated metrics are included.
- `style.css` defines the responsive design and theme tokens; `script.js` implements the interactive features.

## V3 technical portfolio

- Includes AI Chikitsalya, Adaptive Rover, and Database Migration Tool, with expanded AgroAI and the other existing projects.
- Every project includes 10–13 total points, separated into implementation/project highlights and engineering concepts & trade-offs. The latter are discussion topics, not assertions of completed work.
- Recognition, leadership and certification entries follow the latest user-provided wording. Check the AMD prize, rankings and certification status before public use. No unprovided medical accuracy or test-query count was inserted.
- Project-specific implementation claims are based on the supplied portfolio descriptions and prior project updates, not an audit of all source repositories. Review the case studies before publication.

## V4 — credential center

- Adds all 11 digital badges in the supplied December 2026 screenshot and retains the existing Databricks badge (12 directory entries total). Deloitte is listed separately as a job simulation, not counted as a badge.
- AMD ROCm Certified Associate and McKinsey.org Forward are featured, with the two supplied Credly links mapped to their confirmed page titles. Existing IBM and Databricks URLs are retained. Eight badges have no supplied public credential URL; no substitute or guessed verification URL is used.
- Each credential includes issuer, domain, level, dates where visible, a detail dialog, and relevant portfolio project links. These associations describe related skills, not credential assessment evidence. The AMD issue date is not visible in the screenshot; its expiry is November 4, 2028.
- Badge artwork is cropped from the supplied low-resolution screenshot where no original badge asset was available. Replace the PNG thumbnails in `badges_image/credentials/` with official high-resolution artwork if available; the IBM and Databricks assets are retained from V3.
- Search by badge name, filter by issuer, domain or level, and reset filters. Credentials also appear in the Ctrl/Cmd+K site search. All badge cards are rendered in HTML for accessibility without JavaScript; JavaScript enables filtering and dialogs.
- To update a badge, edit both its HTML card in the credential section and its matching `credentials` JSON entry in `portfolio-data`. Add individual Credly links only when confirmed. Review the dates and all previous project/award claims before publishing.

## V5 — AMD Developer industry spotlight

- Adds the supplied AMD Developer LinkedIn feature screenshot directly below the AMD AI Engage award, a homepage link, and links from the Voice Agent project card and technical case study.
- Includes an attributed quote, concise pipeline overview, full-size image viewer, and global search entry.
- Original post: https://www.linkedin.com/feed/update/urn:li:ugcPost:7536456799789596673/
- The content is based on the supplied screenshot, not an independently verified live LinkedIn page. No third-party LinkedIn embed or tracking scripts are added; the link opens the original post.
- Existing 16 project records, 12 credentials and other sections are retained.
