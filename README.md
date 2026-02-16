# The QP Zone

A simple static site with game recommendations, clothing items, book picks, an email sign‑up form, and a background audio player.

## Quick start

1. Open `index.html` locally to preview.
2. Replace demo content in `script.js` with your real items and links.
3. Put your music file(s) in `assets/audio/` and update the `<audio>` sources in `index.html` if you change names.
4. Deploy to GitHub Pages: Settings → Pages → Deploy from branch (`main` / root).

### Email sign‑up
Static sites need a form service. Create a form at [Formspree](https://formspree.io/) and replace the `action` URL in the form with your endpoint.

### Payments
Use Shopify Buy Button, Stripe Payment Links, or PayPal buttons and wire those URLs into the clothing items' `buyUrl` fields.
