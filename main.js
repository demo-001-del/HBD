
/* PAGE NAVIGATION */

function show(id) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  const selected = document.getElementById(id);

  if (selected) {
    selected.classList.add('active');
  }

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

/* BACKGROUND MUSIC */

const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

let musicPlaying = false;

async function toggleMusic() {

  if (!musicPlaying) {
    try {
      await music.play();
      musicPlaying = true;
      musicBtn.innerHTML = '♫ Pause Music';
    } catch (error) {
      musicBtn.innerHTML = '♫ Try Again';
      console.log('Music could not play:', error);
    }
  } else {
    music.pause();
    musicPlaying = false;
    musicBtn.innerHTML = '♫ Play Music';
  }
}

function startSurprise() {
  if (!musicPlaying) {
    toggleMusic();
  }

  show('hub');
}

/* PHOTO PREVIEW */

function preview(input, id) {

  const file = input.files[0];

  if (!file || !file.type.startsWith('image/')) {
    return;
  }

  const reader = new FileReader();

  reader.onload = function(e) {
    document.getElementById(id).src = e.target.result;
  };

  reader.readAsDataURL(file);
}

/* CONFETTI */

function confetti() {

  const colors = [
    '#ff80ab',
    '#ffd166',
    '#a8dadc',
    '#cdb4db',
    '#ffffff'
  ];

  for (let i = 0; i < 100; i++) {

    const piece = document.createElement('div');

    piece.className = 'confetti';

    piece.style.left = Math.random() * 100 + 'vw';

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDelay =
      Math.random() * 1.5 + 's';

    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 4500);
  }
}

/* CAKE CUTTING */

let cakeCut = false;

function crushCake() {

  if (cakeCut) return;

  cakeCut = true;

  const cake = document.getElementById('cake');

  cake.animate([
    {
      transform: 'scale(1) rotate(0deg)',
      opacity: 1
    },
    {
      transform: 'scale(1.5) rotate(25deg)',
      opacity: 0
    }
  ], {
    duration: 700,
    fill: 'forwards'
  });

  confetti();

  setTimeout(() => {
    show('letter');
  }, 900);
}

/* FLOATING HEARTS */


/* FLOATING HEARTS */
function sendHug() {

  const hearts = [
    '💗', '💕', '❤️', '💖', '💝', '♡', '🫂'
  ];

  const stage = document.querySelector('.teddy-stage');

  for (let i = 0; i < 25; i++) {

    const heart = document.createElement('div');

    heart.className = 'heart';

    heart.innerHTML =
      hearts[Math.floor(Math.random() * hearts.length)];

    // Position hearts inside teddy stage
    heart.style.left = (5 + Math.random() * 90) + '%';

    heart.style.fontSize =
      (15 + Math.random() * 25) + 'px';

    heart.style.animationDelay =
      (Math.random() * 1.2) + 's';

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

  const message =
    messages[Math.floor(Math.random() * messages.length)];

  document.getElementById('hugMessage').innerHTML = message;
}

