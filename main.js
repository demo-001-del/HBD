/* BIRTHDAY ACCESS CONTROL — 30 NOVEMBER 2026, LOCAL TIME */
const birthdayDate = new Date(2026, 10, 15, 20, 15, 30).getTime();
let birthdayUnlocked = Date.now() >= birthdayDate;
let countdownInterval = null;

/* PAGE NAVIGATION — blocks all main pages before the countdown ends */
function show(id) {
  if (!birthdayUnlocked && id !== 'countdownGate') {
    showLockedMessage();
    return;
  }

  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  const selected = document.getElementById(id);
  if (selected) selected.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showLockedMessage() {
  const message = document.getElementById('countdownMessage');
  if (message) {
    message.textContent = 'Almost there! Your surprise unlocks when the countdown reaches zero. 💗';
  }
}

/* BACKGROUND MUSIC */
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let musicPlaying = false;

function updateMusicUI(playing) {
  musicPlaying = playing;
  if (musicBtn) musicBtn.textContent = playing ? '♫ Pause Music' : '♫ Play Music';
}

async function playBirthdayMusic() {
  if (!music || !birthdayUnlocked) return;

  try {
    await music.play();
    updateMusicUI(true);
  } catch (error) {
    // Browsers often block autoplay with sound until a visitor interacts.
    updateMusicUI(false);
    if (musicBtn) musicBtn.textContent = '♫ Tap to Play Music';
    console.log('Autoplay was blocked by the browser. Tap the music button to start.');
  }
}

async function toggleMusic() {
  if (!birthdayUnlocked || !music) return;

  if (!musicPlaying) {
    await playBirthdayMusic();
  } else {
    music.pause();
    updateMusicUI(false);
  }
}

function startSurprise() {
  if (!birthdayUnlocked) {
    showLockedMessage();
    return;
  }
  show('hub');
  if (!musicPlaying) playBirthdayMusic();
}

/* UNLOCK THE SITE AUTOMATICALLY AT ZERO */
function unlockBirthdaySurprise() {
  if (birthdayUnlocked) return;

  birthdayUnlocked = true;
  document.body.classList.remove('locked');

  if (countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }

  const message = document.getElementById('countdownMessage');
  if (message) message.textContent = 'Happy Birthday, Princess! Your surprise is unlocked! 🎂❤️';

  show('landing');
  playBirthdayMusic();
}

/* COUNTDOWN */
function updateBirthdayCountdown() {
  const daysElement = document.getElementById('days');
  if (!daysElement) return;

  const difference = birthdayDate - Date.now();

  if (difference <= 0) {
    daysElement.textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    unlockBirthdaySurprise();
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  daysElement.textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

/* PHOTO PREVIEW */
function preview(input, id) {
  const file = input.files && input.files[0];
  if (!file || !file.type.startsWith('image/')) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    const image = document.getElementById(id);
    if (image) image.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

/* CONFETTI */
function confetti() {
  const colors = ['#ff80ab', '#ffd166', '#a8dadc', '#cdb4db', '#ffffff'];

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 1.5 + 's';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

/* CAKE CUTTING */
let cakeCut = false;

function crushCake() {
  if (!birthdayUnlocked || cakeCut) return;

  cakeCut = true;
  const cake = document.getElementById('cake');

  if (cake) {
    cake.animate([
      { transform: 'scale(1) rotate(0deg)', opacity: 1 },
      { transform: 'scale(1.5) rotate(25deg)', opacity: 0 }
    ], { duration: 700, fill: 'forwards' });
  }

  confetti();
  setTimeout(() => show('letter'), 900);
}

/* FLOATING HEARTS */
function sendHug() {
  if (!birthdayUnlocked) return;

  const hearts = ['💗', '💕', '❤️', '💖', '💝', '♡', '🫂'];
  const stage = document.querySelector('.teddy-stage');
  if (!stage) return;

  for (let i = 0; i < 25; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = (5 + Math.random() * 90) + '%';
    heart.style.fontSize = (15 + Math.random() * 25) + 'px';
    heart.style.animationDelay = (Math.random() * 1.2) + 's';
    stage.appendChild(heart);
    setTimeout(() => heart.remove(), 4500);
  }

  const messages = [
    'Sending you a big warm hug! 💗',
    'You deserve all the happiness! 🧸',
    'A million hugs for you! 💕',
    'Never stop smiling! ❤️',
    'Lots of love, always! 💖'
  ];

  const message = document.getElementById('hugMessage');
  if (message) message.textContent = messages[Math.floor(Math.random() * messages.length)];
}

/* INITIALIZE */
document.addEventListener('DOMContentLoaded', () => {
  if (birthdayUnlocked) {
    document.body.classList.remove('locked');
    show('landing');
    playBirthdayMusic();
  } else {
    document.body.classList.add('locked');
    show('countdownGate');
    updateBirthdayCountdown();
    countdownInterval = setInterval(updateBirthdayCountdown, 1000);
  }
});
