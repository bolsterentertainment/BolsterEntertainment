# Bolster Entertainment website

Plain HTML and CSS, served by GitHub Pages. There is no build step: open `index.html` in a browser to preview.

## Pages

| Path | What |
|---|---|
| `index.html` | Home |
| `games/<game>/` | Game pages (`vitae-ascensus`, `starburst-incremental`) |
| `blog/`, `blog/<post>/` | Blog list and posts |
| `privacy/<game>/<platform>/` | Privacy policies (`steam`, `google-play`, `app-store`) |
| `assets/css/style.css` | All styling |

## Deploying

GitHub repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
`.nojekyll` makes GitHub serve the files as they are.

All links are relative, so the site works both at `https://<user>.github.io/<repo>/` and on a custom domain.

## Still placeholder

- Store links on both game pages (`href="#"` on the Steam / Google Play / App Store buttons)
- YouTube links on every blog post, and the channel link in every footer
- Privacy policy text (lorem ipsum)
- StarBurst Incremental key art, video thumbnails, trailers, and the empty screenshot slots (black boxes)
- The studio "About" text on the home page

## Adding a blog post

Copy an existing folder in `blog/`, change the text, then add a card for it to `blog/index.html`
(and to the "From the blog" list on `index.html`).
