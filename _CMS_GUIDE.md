# Emberline website editor

Use [Pages CMS](https://app.pagescms.org/) with the Emberline repository. Check the branch before every save: `cms/full-site-preview` is for testing, while `main` publishes to emberlinestudios.ink. A CMS save is a GitHub commit and is not a private draft.

- **Website pages:** Home, Studio, Creatives, Contact, Escaping Lusaka page copy, Moonlight and Great Expectations. Fields are grouped by page section, service, price, card or gallery.
- **Portfolio case studies:** All sixteen existing case-study pages, including their introductions and artwork. Replacing a gallery image updates its full-size link and thumbnail.
- **Escaping Lusaka:** The dedicated cover, synopsis, status, reader link and drawing progress fields stay in the original entry. The companion page-copy entry edits its other sections.
- **News & Blog:** Open Posts and add an item. Set its title, unique link slug, category, display date, summary and body. Blank lines separate paragraphs. An optional image has a separate description field. Leave “Publish on the website” off until ready, then enable it and save on main. The date is descriptive, not an automatic publishing schedule. Live posts appear on `news.html` and in `news.xml`; the post link includes the slug. Keep the slug unchanged after publishing.
- **Privacy:** Saved unpublished posts and uploads do not originate in a private space. This repository, including test branches and history, is public. Keep sensitive drafts and artwork outside Pages CMS; use it only for content that is safe to store publicly.
- **Archive pages** Blank website or image fields keep the original text or artwork. Layout, navigation structure, contact-form behaviour, SEO metadata, and the number of existing page sections and gallery slots remain in code. The lists below and News & Blog can grow without code.
- **Links:** Website links accept HTTPS, existing same-site paths, local anchors, email and phone links. Reload an entry after a branch/config update to see new fields.
- **Maintainers:** Shared CMS bindings are keyed to existing markup in `assets/cms/site-bindings.json`; structural changes to a page should update the corresponding bindings. News and RSS are rendered by the existing GitHub Pages Jekyll build; a plain static file server does not render Liquid.

## Add a project

1. Open [Pages CMS](https://app.pagescms.org/), select **emberlinestudios929-Media / emberlinestudios** and choose **main** for the live site. Refresh any tab left open from an earlier session.
2. Open **Studios projects** for comics, films or animation, or **Creatives projects** for design work. Expand **Projects** and add an item.
3. Enter a title, a unique link slug, category, short label and description. A slug like `black-corvette` gives you `https://emberlinestudios.ink/#black-corvette`. Use lowercase letters, digits and single hyphens. Check both lists for duplicates. Keep published slugs stable so shared links and reader bookmarks work.
4. Choose or upload a **Cover**. Add an image description. Add more artwork under **Gallery images** and drag it into order. The site supplies the cover first. Use a portrait cover for Studios and a landscape image with a centred subject for Creatives.
5. For a comic, add **Free reader pages** in sequence, including the cover if you want it in the reader. For a client publication, add **Flipbook spreads** starting with the first interior spread. The flipbook uses the project cover as page one. Keep paid pages out of this public repository.
6. Choose a short MP4 or WebM for a trailer or video. For a hosted film, use **External link** with the full HTTPS address and a label.
7. Enable **Publish on website** and save. Drag items to reorder. **Show first** puts the project ahead of the regular list. Switch publishing off to hide the project from the showcase and its direct route. The files remain public on GitHub.
8. After GitHub Pages deploys, refresh [Our worlds](https://emberlinestudios.ink/#worlds) or [Selected work](https://emberlinestudios.ink/#work) and check the project link. If an item is missing, check its publishing switch, slug, category and cover.

## Change artwork and other content

- **Swap a cover** by expanding the project, choosing a different image in **Cover** and saving. Upload a new file before removing an old image. Other projects or the store may still use the old one.
- **Heroes and reel** controls the split entrance, both division heroes and the video reel. Paste a published Studios slug and set the hook. Leave **Studios artwork override** blank to use that project's cover. Upload a matching pencil layer with the same crop or clear it to disable the reveal. Change **Creatives hero and entrance** to swap the client-side image.
- **Escaping Lusaka** controls the separate production page, status and progress. Its synopsis flows into the showcase while the project description is blank. Its optional production cover applies when the project has the original cover selected. Keep the original and its matching pencil layer for the existing reveal.
- **Creative services** controls service cards, the carousel and the enquiry form choices. **Behind the panels and About** controls process photos, portraits and copy. The first drawing board image is also the feature image.
- **Store products** controls artwork, displayed prices and checkout links. Update actual prices separately at the payment provider.
- **Website pages → Home** controls entrance titles, actions, destinations and social links. The archive, pricing, standalone production pages and older **Portfolio case studies** have separate settings. Hiding a showcase entry leaves those separate pages intact.

## Maintenance

Content saves change JSON and need no code build. Keep GitHub Pages on the main branch root with Jekyll enabled for news and RSS. The contact forms use the existing Formspree endpoint. Keep private preview credentials and messages out of Git.

For application changes, use Node 24 in `_portal`. Run `npm install`, `node --test catalog.test.mjs` and `npm run build`. Commit the source and `assets/emberline` together. Keep `node_modules` out of Git. Retain the root metadata and tags in `index.html`.
