// Videos are shown as a thumbnail with a play button (a plain link to YouTube).
// When the site is served over http(s), clicking swaps in the YouTube player and starts the video.
// Opened straight from disk, YouTube refuses to play embeds, so the link just opens YouTube instead.
document.addEventListener("click", function (event) {
  var link = event.target.closest("a.yt");
  if (!link || !/^https?:$/.test(location.protocol)) return;
  event.preventDefault();

  var player = document.createElement("iframe");
  player.src = "https://www.youtube-nocookie.com/embed/" + link.dataset.yt + "?autoplay=1";
  player.title = link.dataset.title || "YouTube video";
  player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.allowFullscreen = true;
  player.className = link.className.replace(/\byt\b/, "").trim();
  link.replaceWith(player);
});
