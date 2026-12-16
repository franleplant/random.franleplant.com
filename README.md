# Random Leplants

[Read the blog](https://random.franleplant.com/) · [RSS](https://random.franleplant.com/rss.xml)

## Write a post

Run `make new slug=mi-poema` and open `content/mi-poema/index.md`.
The folder name becomes the URL. Replace the title, set the language to
`es` or `en`, and write in Markdown.

```markdown
---
title: "Mi poema"
date: 2026-12-16
language: es
draft: true
---

Primera línea
Segunda línea

Otra estrofa.
```

Each line break is preserved. Leave a blank line between stanzas or paragraphs.
For an image, put the file next to the post and write `![Luna](luna.jpg)`.
The archive uses the first photo in alphabetical order. Text-only posts
also work as a single file, like `content/mi-poema.md`.

Run `make preview` to read drafts at <http://localhost:1313/>.
This repository is public. Keep private drafts out of Git until you want to share them.

Remove `draft: true` when ready. Posts dated in the future appear on
the first build after their date in Buenos Aires.

## Publish

Commit the files for your post and run `make publish` from `main`.

```sh
git add content/mi-poema
git commit -m "Publish Mi poema"
make publish
```

This builds the site, pushes to GitHub and deploys `public/` to Cloudflare
Workers Static Assets. A plain Git push only updates the repository.
The site has no server process, database, external fonts or JavaScript framework.

## On a new computer

Install [Hugo](https://gohugo.io/installation/) (tested with 0.172.3)
and Make. To publish, install Node.js for Cloudflare's Wrangler CLI and
run `npx wrangler@4 login` once. On a Mac with Homebrew, `brew install hugo node`
installs both Hugo and Node.js.

`make build` produces the static site without uploading it.
Edit the bilingual introduction in `hugo.toml`. Templates live in
`layouts/`, styles and controls in `assets/`, and the custom domain in
`wrangler.jsonc`.
