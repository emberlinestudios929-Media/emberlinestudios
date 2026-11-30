# Emberline website editor

Use [Pages CMS](https://app.pagescms.org/) with the Emberline repository. Check the branch before every save: `cms/full-site-preview` is for testing, while `main` publishes to emberlinestudios.ink. A CMS save is a GitHub commit and is not a private draft.

- **Website pages:** Home, Studio, Creatives, Contact, Escaping Lusaka page copy, Moonlight and Great Expectations. Fields are grouped by page section, service, price, card or gallery.
- **Portfolio case studies:** All sixteen existing case-study pages, including their introductions and artwork. Replacing a gallery image updates its full-size link and thumbnail.
- **Escaping Lusaka:** The dedicated cover, synopsis, status, reader link and drawing progress fields stay in the original entry. The companion page-copy entry edits its other sections.
- **News & Blog:** Open Posts and add an item. Set its title, unique link slug, category, display date, summary and body. Blank lines separate paragraphs. An optional image has a separate description field. Leave “Publish on the website” off until ready, then enable it and save on main. The date is descriptive, not an automatic publishing schedule. Live posts appear on `news.html` and in `news.xml`; the post link includes the slug. Keep the slug unchanged after publishing.
- **Privacy:** Saved unpublished posts and uploads do not originate in a private space. This repository, including test branches and history, is public. Keep sensitive drafts and artwork outside Pages CMS; use it only for content that is safe to store publicly.
- **Guardrails:** Blank website or image fields keep the original text or artwork. Layout, navigation structure, contact-form behaviour, SEO metadata, and the number of existing page sections and gallery slots remain in code. The News & Blog Posts list can grow without code.
- **Links:** Website links accept HTTPS, existing same-site paths, local anchors, email and phone links. Reload an entry after a branch/config update to see new fields.
- **Maintainers:** Shared CMS bindings are keyed to existing markup in `assets/cms/site-bindings.json`; structural changes to a page should update the corresponding bindings. News and RSS are rendered by the existing GitHub Pages Jekyll build; a plain static file server does not render Liquid.
