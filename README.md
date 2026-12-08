# MAQA Africa Website

Public-facing website for MAQA Africa, a supplier intelligence business serving mining companies, contractors and Zambian suppliers.

## Pages
- `index.html` — Home
- `about.html` — About MAQA Africa
- `for-mines-and-contractors.html` — Buyer services
- `for-suppliers.html` — Supplier information
- `how-it-works.html` — Five-stage process
- `contact.html` — Supplier registration and buyer enquiry previews

## Project structure
- `components/navbar.html` and `components/footer.html` — shared site components loaded by JavaScript
- `css/styles.css` — global design system, responsive layouts and motion
- `js/main.js` — component loading, mobile navigation, icons and progressive reveal
- `images/logo.png` and `images/hero.png` — supplied brand assets (preserved)
- `docs/` — research notes, design plan and launch checklist
- `robots.txt` and `sitemap.xml` — search-engine setup (configured for the current GitHub Pages project URL; update if the production domain changes)

## Technology
Semantic HTML5, CSS3 and vanilla JavaScript. Lucide icons and Google Fonts are loaded from their public CDNs. The implementation avoids a front-end framework.

## Local preview
Because the navbar and footer are loaded with fetch, run the repository through a local static server rather than opening the HTML file directly. For example, use VS Code Live Server.

## Quality and accessibility improvements
- Shared components include a visible fallback if their fetch request fails, plus a no-JavaScript navigation/footer fallback.
- Mobile navigation supports Escape, outside-click closing, focus restoration and active-page indication.
- FAQ answers use measured-height transitions and respect reduced-motion preferences.
- Page metadata includes canonical URLs, social previews and a favicon reference.
- External scripts are deferred to reduce render blocking.

## Important pre-launch work
- Contact and supplier registration forms are currently preview-only. They do not send or store submissions. Connect them to a secure form-processing service/backend before launch.
- Confirm public contact details, legal company details, founder biography, privacy policy and official logo source with MAQA Africa.
- Verify legal/regulatory statements against current primary sources before publishing.
- If MAQA Africa later approves a custom production domain, update canonical URLs, Open Graph URLs, `robots.txt` and `sitemap.xml` together.
- Review all page copy and visual design with the client before launch.

See `docs/launch-checklist.md` for the complete launch checklist.
