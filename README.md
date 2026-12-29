# UTUME ATARI AFRICA — minimal redesign

Two-page static site: index.html and contact.html. Uses HTML, CSS and vanilla JavaScript with no npm dependencies or external font requests. Works with Cloudflare static assets and common static hosts.

## Preview
Open index.html in a browser or run python -m http.server 8000 from this folder. Open http://localhost:8000.

## Deploy
Back up the existing GitHub version or create a separate branch. Copy index.html, contact.html, styles.css, script.js and the complete assets/ folder to the existing deployed asset folder (previous Cloudflare build used utumeatari/). Commit for review. Keep your existing Cloudflare deployment path pointed at that folder.

## Content notes
Program descriptions, values and email were taken from the supplied website. Verify the email address and Kampala location before public launch. No invented outcomes, project photographs or impact metrics have been added. The generated hero photograph is illustrative, not documentary evidence of actual organisational work; replace with authorised photography if available.

The contact form creates a mail draft in the visitor's email app. It does not send or store messages through a backend. A verified email delivery provider and backend would be needed for direct submissions. No payment integrations are included.

Motion uses CSS, IntersectionObserver and requestAnimationFrame; reduced-motion preference disables nonessential movement.
