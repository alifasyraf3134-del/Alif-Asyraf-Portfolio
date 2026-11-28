/* script.js — 5 small jobs */

// 1. Mobile menu: click the button to show/hide the navigation
const menuButton = document.querySelector('.menu-btn');
const navMenu = document.querySelector('.nav');
if (menuButton && navMenu) {
  menuButton.addEventListener('click', () => {
    const opened = navMenu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(opened));
  });
}

// 2. Highlight the link of the page you are on
const currentFile = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a[data-page]').forEach(link => {
  if (link.dataset.page === currentFile) link.classList.add('active');
});

// 3. Auto-update the year in the footer
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// 4. Live Malaysia clock (Contact page)
const clock = document.getElementById('clock');
function updateClock() {
  if (!clock) return;
  const time = new Intl.DateTimeFormat('en-MY', {
    timeZone: 'Asia/Kuala_Lumpur', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
  }).format(new Date());
  clock.textContent = 'MALAYSIA TIME · ' + time;
}
updateClock();
setInterval(updateClock, 1000);

// 5. Cassette player (About page)
//    - click a song  -> the song loads and plays, label changes, reels spin
//    - Play/Pause    -> plays the song that is currently selected
const cassette = document.querySelector('.cassette');
if (cassette) {
  const tracks = document.querySelectorAll('.track');
  const label = document.getElementById('cassette-title');
  const sideText = document.getElementById('cassette-side');
  const playBtn = document.getElementById('play-btn');
  const audio = document.getElementById('player');

  // load a song into the player (without playing yet)
  function load(track) {
    tracks.forEach(t => t.classList.remove('current'));
    track.classList.add('current');
    label.textContent = track.dataset.title;
    sideText.textContent = 'SIDE A · TRACK ' + track.dataset.no;
    audio.src = track.dataset.audio;          // path written in data-audio="..."
    audio.load();
  }

  function setPlaying(on) {
    cassette.classList.toggle('playing', on);
    playBtn.textContent = on ? '❚❚ Pause' : '▶ Play';
    if (on) audio.play().catch(() => {});
    else audio.pause();
  }

  tracks.forEach(t => t.addEventListener('click', () => { load(t); setPlaying(true); }));
  playBtn.addEventListener('click', () => setPlaying(!cassette.classList.contains('playing')));
  audio.addEventListener('ended', () => setPlaying(false));      // song finished -> reels stop

  // if the file cannot be found/played, tell the user on the cassette label
  audio.addEventListener('error', () => {
    sideText.textContent = 'FILE NOT FOUND: ' + (audio.getAttribute('src') || '');
    setPlaying(false);
  });

  load(document.querySelector('.track.current') || tracks[0]);   // song 1 is ready from the start
}