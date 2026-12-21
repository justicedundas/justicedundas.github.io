# Papers in theology — personal site

A static site for publishing papers on theology and Bible passages, built with
[Jekyll](https://jekyllrb.com) and hosted on GitHub Pages. The design is the
"Journal" layout: a single centred column set in EB Garamond on warm paper.

## Publishing on GitHub Pages

1. Merge this branch into `main`.
2. In the repository settings open **Pages** and set **Source** to
   **GitHub Actions**.
3. Every push to `main` now runs `.github/workflows/pages.yml`, which builds
   the site and deploys it. The site appears at
   `https://justicedundas.com/`. If you rename the repository
   to `<username>.github.io` it will be served from the root instead; the
   workflow works out the correct base path either way.

## Adding a paper

1. Create a Markdown file in `_papers/`. The file name becomes the URL, so
   `_papers/isaiah-53.md` is published at `/papers/isaiah-53/`.
2. Put the PDF in `assets/papers/` and reference it from the front matter.
3. Write the paper body in Markdown below the front matter, or leave the body
   empty if you only want the abstract and PDF online.

Front matter fields:

```yaml
---
title: "The Suffering Servant and the Shape of Isaiah 53"   # required
subtitle: "Vicarious suffering in the fourth Servant Song"    # optional
date: 2026-03-01            # required; controls ordering and the year shown
revised: 2026-05-14         # optional
book: Isaiah                # optional; one book, or a list such as [Matthew, Luke]
passage: "Isaiah 52:13–53:12"
topics: [Old Testament, Atonement]   # first topic is shown in the list label
keywords: [Isaiah 53, Servant Songs] # optional; printed under the abstract
pages: 42                   # optional
pdf: /assets/papers/isaiah-53.pdf    # optional; omit to hide the button
summary: One or two sentences shown in the lists.
abstract: The full abstract shown at the top of the paper page.
---
```

Footnotes use the Markdown syntax `[^1]` in the text and `[^1]: Note text.`
at the end of the file; they are rendered under a "Notes" heading. Block
quotations can carry a source with `<cite>Isaiah 53:4</cite>` on the last
line of the quote.

## Adding a blog post

1. Create a Markdown file in `_posts/` named `YYYY-MM-DD-slug.md`, for
   example `_posts/2026-12-21-first-snow.md`. The slug becomes the URL, so
   that post is published at `/blog/first-snow/`. The date in the file name
   sets the post's date.
2. Begin the file with front matter, then write the post in Markdown:

```yaml
---
title: "First Snow"                 # required
description: One sentence shown in the list and in search results.  # optional
---
```

Footnotes work as in the papers. A template is in `_drafts/post-template.md`;
copy it into `_posts/` with a dated file name to start a post. Files left in
`_drafts/` are not published. The posts are listed, newest first, at `/blog/`,
and syndicated at `/blog/feed.xml`.

## Site settings

Edit `_config.yml` to change the name, tagline, subtitle, description,
licence line, motto and contact email. The email is shown on the About page
only when it is set. The About page itself is `about.md`.

## Local preview

```bash
bundle install
```

```bash
bundle exec jekyll serve
```

Then open `http://localhost:4000/`.

## Layout

- `_layouts/` and `_includes/`: page templates.
- `assets/css/main.css`: all styling; colours are CSS variables at the top,
  with a dark-mode set that follows the reader's system preference.
- `assets/fonts/`: EB Garamond, self-hosted under the SIL Open Font License.
- `design-mockups/`: the five layout options that were considered first.
