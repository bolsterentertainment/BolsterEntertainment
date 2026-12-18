# Bolster Entertainment website

Plain HTML and CSS, served by GitHub Pages at https://bolsterentertainment.com. There is no build step.

To preview locally, run `python -m http.server 8000` in this folder and open http://localhost:8000. Links point to
folders (`games/starburst-incremental/`, not `.../index.html`), so opening the files straight from disk won't follow them.

## Pages

| Path | What |
|---|---|
| `index.html` | Home |
| `games/<game>/` | Game pages (`vitae-ascensus`, `starburst-incremental`) |
| `blog/`, `blog/<post>/` | Blog list and posts |
| `privacy/<game>/<platform>/` | Privacy policies (`steam`, `google-play`, `app-store`) |
| `support/<game>/` | Support pages (email, plus Discord and Reddit for StarBurst Incremental) |
| `assets/css/style.css` | All styling |

## Deploying

GitHub repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
`.nojekyll` makes GitHub serve the files as they are.

All links are relative, so the site works both at `https://<user>.github.io/<repo>/` and on a custom domain.

## Still placeholder

- Store links for Vitae Ascensus (shown as "Coming soon" tiles without a link)
- Vitae Ascensus trailers (PC and mobile) and mobile screenshots ("coming soon" for now)
- The video for "How do you structure a prestige layer?" (the post shows "video coming soon")
- The YouTube channel link (the footer link is hidden until there is one)
- Vitae Ascensus Steam privacy policy and App Store data deletion instructions (listed as "coming soon"; the Google Play and App Store policies and the Google Play deletion page are done)

## Privacy policies

The StarBurst Incremental privacy policies and data deletion instructions on this site are the current versions.
They started as copies of the pages on starburstidle.com (the StarBurstIdle repo), with Tenjin removed, and this site
replaces that one. The data deletion instructions are at `privacy/starburst-incremental/<google-play|app-store>/delete-data/`.

## Videos

Videos are a YouTube thumbnail with a play button:

```html
<a class="trailer yt" href="https://www.youtube.com/watch?v=VIDEO_ID" data-yt="VIDEO_ID" data-title="Name trailer" aria-label="Play Name trailer"><img src="https://i.ytimg.com/vi/VIDEO_ID/hqdefault.jpg" alt="" loading="lazy"><span class="yt-play">…</span></a>
```

To add one, copy an existing block (for example the StarBurst trailer) over the black `placeholder` box and change the
video id in all three places. Add `tall` to the class for a vertical video (a YouTube Short).

`assets/js/video.js` swaps in the YouTube player on click when the site is online. Opened straight from disk, YouTube
refuses to play embedded videos ("Error 153"), so there the click opens the video on YouTube instead.

## Blog images

Images for a post live in `assets/img/blog/<post>/`. In the post they are a captioned figure:

```html
<figure class="post-fig" id="fig-NAME"><a href="#lb-NAME"><img src="../../assets/img/blog/POST/NAME.jpg" alt="Caption" loading="lazy"></a><figcaption>Caption</figcaption></figure>
```

Clicking one opens a CSS-only lightbox: a matching `<div class="lightbox" id="lb-NAME">` block at the bottom of the page.

## Adding a blog post

Copy an existing folder in `blog/`, change the text, then add a card for it to `blog/index.html`
(and to the "From the blog" list on `index.html`).
