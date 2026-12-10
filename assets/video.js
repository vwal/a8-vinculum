// Keep the preview local until the visitor requests the YouTube player.
(() => {
  const button = document.getElementById('load-video');
  const player = document.getElementById('video-player');
  if (!button || !player) return;

  button.hidden = false;
  button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.title = 'A8 Vinculum polyphony setup';
    frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/us54GTDD318?rel=0';
    player.replaceChildren(frame);
    frame.focus();
  }, { once: true });
})();
