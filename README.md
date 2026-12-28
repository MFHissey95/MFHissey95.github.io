# Hissey GTM

Open index.html locally to preview. The site uses relative links and works without a web server. The custom domain remains hisseygtm.com. There is no deploy workflow on this branch.

## Edit

- Change career profiles in _source/cases.md and the brand feature in _source/brand.mjs. Keep the heading and metadata order. For new records add corresponding slugs in _source/build.mjs.
- Edit templates and other copy in _source/build.mjs, styles in style.css and mobile navigation in script.js.
- Run node _source/build.mjs (Node 20+, no dependencies). Commit both source and generated HTML and sitemap together.
- Check the preview locally before merging. Confirm any client claims and first-person articles with Michael before publishing.


## Editorial content and checks

Consulting credits, page titles and buyer questions live in _source/portfolio.mjs. Edit the practical guides in _source/guides.md in the order of guideKeys. Keep client references limited to cleared public credits. The offline preview embeds every image.

Run node _source/build.mjs and then node _source/check.mjs before committing. The checks cover the generated sitemap, local links, image files, titles, descriptions and structured data. Build the standalone preview separately.
