const movie = document.querySelector('video');
const playButton = document.querySelector('.play');

// Keep native playback and download available when JavaScript is off.
function showPoster() {
  movie.controls = false;
  playButton.hidden = false;
}
showPoster();
playButton.addEventListener('click', async () => {
  playButton.hidden = true;
  movie.controls = true;
  movie.focus();
  try {
    await movie.play();
  } catch {
    // The file link below the player also works in browsers without H.264 playback.
    movie.controls = true;
  }
});
movie.addEventListener('ended', () => {
  movie.currentTime = 0;
  showPoster();
});
