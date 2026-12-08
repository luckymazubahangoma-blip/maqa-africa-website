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
- `robots.txt` and `sitemap.xml` — search-engine setup (replace example domain before launch)

## Technology
Semantic HTML5, CSS3 and vanilla JavaScript. Lucide icons and Google Fonts are loaded from their public CDNs. The implementation avoids a front-end framework.

## Local preview
Because the navbar and footer are loaded with fetch, run the repository through a local static server rather than opening the HTML file directly. For example, use VS Code Live Server.

## Important pre-launch work
- Contact and supplier registration forms are currently preview-only. They do not send or store submissions. Connect them to a secure form-processing service/backend before launch.
- Confirm public contact details, legal company details, founder biography, privacy policy and official logo source with MAQA Africa.
- Verify legal/regulatory statements against current primary sources before publishing.
- Replace the example domain in `robots.txt` and `sitemap.xml` with the approved production domain.
- Review all page copy and visual design with the client before launch.

See `docs/launch-checklist.md` for the complete launch checklist.
