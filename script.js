// ══ STARFIELD ══
const starCanvas = document.getElementById('starfield');
const starCtx = starCanvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
}
function initStars() {
  stars = [];
  for (let i = 0; i < 160; i++) {
    stars.push({
      x: Math.random() * starCanvas.width,
      y: Math.random() * starCanvas.height,
      size: Math.random() < 0.4 ? 4 : 2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.006 + Math.random() * 0.018
    });
  }
}
function drawStars(t) {
  starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  stars.forEach(s => {
    const a = 0.2 + 0.8 * Math.abs(Math.sin(t * s.speed + s.phase));
    starCtx.fillStyle = `rgba(196,181,253,${a})`;
    starCtx.fillRect(Math.floor(s.x), Math.floor(s.y), s.size, s.size);
  });
  requestAnimationFrame(drawStars);
}
resizeCanvas();
initStars();
requestAnimationFrame(drawStars);
window.addEventListener('resize', () => { resizeCanvas(); initStars(); });

// ══ BACKGROUND EFFECTS ══
(function () {
  const bgLayer = document.getElementById('bgLayer');

  for (let i = 0; i < 5; i++) {
    const sh = document.createElement('div');
    sh.className = 'shooting';
    sh.style.top = Math.random() * 60 + '%';
    sh.style.left = '-80px';
    sh.style['--dur2'] = (6 + Math.random() * 8) + 's';
    sh.style['--del2'] = (Math.random() * 15) + 's';
    bgLayer.appendChild(sh);
  }

  const cloudShapes = [
    [[0,1,1,0,0],[1,1,1,1,0],[1,1,1,1,1],[0,1,1,1,0]],
    [[0,0,1,1,0,0],[0,1,1,1,1,0],[1,1,1,1,1,1],[0,1,1,1,1,0]]
  ];
  for (let i = 0; i < 5; i++) {
    const shape = cloudShapes[i % 2];
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const w = shape[0].length * 10, h = shape.length * 10;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('width', w * 2);
    svg.setAttribute('height', h * 2);
    shape.forEach((row, y) => row.forEach((v, x) => {
      if (!v) return;
      const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      r.setAttribute('x', x * 10); r.setAttribute('y', y * 10);
      r.setAttribute('width', 10); r.setAttribute('height', 10);
      r.setAttribute('fill', '#c9a8e2');
      svg.appendChild(r);
    }));
    const div = document.createElement('div');
    div.className = 'px-cloud';
    div.style.top = (5 + Math.random() * 55) + '%';
    div.style['--cd'] = (28 + Math.random() * 35) + 's';
    div.style['--cdel'] = (Math.random() * 20) + 's';
    div.appendChild(svg);
    bgLayer.appendChild(div);
  }

  const orbColors = ['#8b5cf6','#c9a8e2','#f0c0e8','#dc2626','#fbbf24'];
  for (let i = 0; i < 20; i++) {
    const o = document.createElement('div');
    o.className = 'orb';
    o.style.left = Math.random() * 100 + '%';
    o.style.top = Math.random() * 100 + '%';
    o.style.background = orbColors[i % orbColors.length];
    o.style['--od'] = (5 + Math.random() * 8) + 's';
    o.style['--odel'] = (Math.random() * 6) + 's';
    bgLayer.appendChild(o);
  }

  const petalSym = ['✨','💜','🌙','⭐','🌸'];
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = petalSym[i % petalSym.length];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 12) + 's';
    p.style.fontSize = (10 + Math.random() * 12) + 'px';
    document.body.appendChild(p);
  }
})();

// ══ FLOATING BITS ══
const floatingThings = document.getElementById('floatingThings');
const floatColors = ['#dc2626','#8b5cf6','#c4b5fd','#f472b6','#7f1d1d'];

function makeBit() {
  const el = document.createElement('div');
  el.className = 'fbit';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.animationDuration = (7 + Math.random() * 9) + 's';
  el.style.animationDelay = Math.random() + 's';
  const sz = 12 + Math.random() * 12;
  el.style.width = el.style.height = sz + 'px';
  if (Math.random() < 0.4) {
    el.innerHTML = `<svg viewBox="0 0 20 12" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="4" width="4" height="4" fill="#1c0a00"/>
      <rect x="6" y="2" width="2" height="6" fill="#1c0a00"/>
      <rect x="12" y="2" width="2" height="6" fill="#1c0a00"/>
      <rect x="0" y="2" width="6" height="4" fill="#3b0764"/>
      <rect x="14" y="2" width="6" height="4" fill="#3b0764"/>
      <rect x="2" y="0" width="4" height="2" fill="#3b0764"/>
      <rect x="14" y="0" width="4" height="2" fill="#3b0764"/>
    </svg>`;
  } else {
    const col = floatColors[Math.floor(Math.random() * floatColors.length)];
    el.innerHTML = `<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="4" width="4" height="2" fill="${col}"/>
      <rect x="10" y="4" width="4" height="2" fill="${col}"/>
      <rect x="0" y="6" width="16" height="3" fill="${col}"/>
      <rect x="2" y="9" width="12" height="2" fill="${col}"/>
      <rect x="4" y="11" width="8" height="2" fill="${col}"/>
      <rect x="6" y="13" width="4" height="1" fill="${col}"/>
    </svg>`;
  }
  floatingThings.appendChild(el);
  setTimeout(() => el.remove(), 16000);
}
setInterval(makeBit, 800);
for (let i = 0; i < 8; i++) setTimeout(makeBit, i * 200);

// ══ GLITTER ON CLICK ══
document.addEventListener('click', function (e) {
  if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') return;
  for (let i = 0; i < 8; i++) {
    const g = document.createElement('div');
    g.className = 'glitter';
    g.style.left = e.clientX + 'px';
    g.style.top = e.clientY + 'px';
    const angle = Math.random() * 360, dist = 20 + Math.random() * 40;
    g.style['--gx'] = Math.cos(angle * Math.PI / 180) * dist + 'px';
    g.style['--gy'] = Math.sin(angle * Math.PI / 180) * dist + 'px';
    g.style.background = ['#f5d080','#c9a8e2','#f0c0e8','#dc2626','#8b5cf6'][Math.floor(Math.random() * 5)];
    document.body.appendChild(g);
    setTimeout(() => g.remove(), 700);
  }
});

// ══ ANNIVERSARY COUNTER ══
const meetStart = new Date();
meetStart.setFullYear(meetStart.getFullYear() - 3);

function pad(n, len = 2) { return String(n).padStart(len, '0'); }

function updateCounter() {
  const totalSecs = Math.floor((Date.now() - meetStart.getTime()) / 1000);
  const secs      = totalSecs % 60;
  const totalMin  = Math.floor(totalSecs / 60);
  const mins      = totalMin % 60;
  const totalHr   = Math.floor(totalMin / 60);
  const hours     = totalHr % 24;
  const totalDays = Math.floor(totalHr / 24);
  const years     = Math.floor(totalDays / 365);
  const months    = Math.floor(totalDays / 30);

  document.getElementById('c-years').textContent  = years;
  document.getElementById('c-months').textContent = pad(months);
  document.getElementById('c-days').textContent   = pad(totalDays, 4);
  document.getElementById('c-hours').textContent  = pad(hours);
  document.getElementById('c-mins').textContent   = pad(mins);
  document.getElementById('c-secs').textContent   = pad(secs);
  document.getElementById('dayCounter').textContent = totalDays.toLocaleString() + ' DAYS';
}
updateCounter();
setInterval(updateCounter, 1000);

// ══ MOOD PICKER ══
const moods = [
  { emoji: '😊', label: 'HAPPY',         resp: "my zz, you're happy and it makes me SO happy too 💜 Keep glowing, you deserve every good feeling!" },
  { emoji: '😴', label: 'SLEEPY',        resp: "Aww sleepy bebii 🌙 Go rest, babe. You work hard and you deserve all the sleep in the world. I'll be here when you wake up. 💜" },
  { emoji: '🥰', label: 'LOVED',         resp: "You feel loved? Good 💜 Because you ARE. So much. Every single day. Never forget that, my love." },
  { emoji: '😔', label: 'SAD',           resp: "Hey bebi... I see you 💜 Whatever is making you sad right now — it won't last forever. And you are not alone. I've got you. Always." },
  { emoji: '😤', label: 'STRESSED',      resp: "Deep breath, baby ✨ You are stronger than this stress. You've handled hard things before and come out shining. I believe in you so much." },
  { emoji: '🤩', label: 'EXCITED',       resp: "EXCITED zz IS MY FAVOURITE ✨🎉 Tell me everything!! I'm excited too just because YOU are!!" },
  { emoji: '🌸', label: 'SOFT & COZY',   resp: "Soft and cozy my zz 🌸 You are the most tender, warm person. The world is lucky to have your softness in it. 💜" },
  { emoji: '🧛', label: 'TWILIGHT MOOD', resp: "Edward energy activated. Brooding, intense, protective — and lowkey the most romantic one in the room. That's you today, my love. 🌙" },
];

const moodGrid = document.getElementById('moodGrid');
moods.forEach(m => {
  const card = document.createElement('div');
  card.className = 'mood-card';
  card.innerHTML = `<span class="mood-emoji-big">${m.emoji}</span><div class="mood-label">${m.label}</div>`;
  card.onclick = () => {
    document.querySelectorAll('.mood-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    const res = document.getElementById('moodResult');
    res.style.opacity = 0;
    setTimeout(() => { res.textContent = m.resp; res.style.opacity = 1; }, 150);
  };
  moodGrid.appendChild(card);
});

// ══ SWEET NOTES ══
const notePool = {
  morning: [
    "Good morning, bebi 🌅 I woke up and my first thought was you. That's been true every morning for three years.",
    "Rise and shine, my bebii 💜 If mornings could have a face, they'd look like yours.",
    "Hey lovelovee, good morning 🌸 You probably don't know it yet, but today is already a good day because you're in it.",
  ],
  night: [
    "Goodnight, my bebii 🌙 I hope your dreams are as warm and lovely as you make my whole world feel.",
    "The stars are out, lovelovee ✨ Each one is a reminder of how much light you bring into my life.",
    "Goodnight 🌙 Close your eyes knowing someone out there thinks you are the most wonderful person in the universe. (That's me, hi.)",
  ],
  random: [
    "My love 💜 Just a reminder that you are genuinely one of the best things that has ever happened to me.",
    "Random thought: I really, really like you, my zz. Like, a lot. Like an embarrassing amount. 🌸",
    "ZZ, you make everything more fun, more meaningful, and more beautiful. That's just a fact. ✨",
    "I hope you know, my zz, that I think about you and just smile for no reason sometimes. You do that to me.",
  ],
  silly: [
    "lovelove, if you were a Twilight character you'd be the best one. Edward wishes. Jacob cries. You WIN. 🏆",
    "Roses are red, twilight is blue, I rewatched all five movies just so I could think of you 🎬💜",
    "Breaking news: local person (me) cannot stop thinking about my zz. More at 11. ✨",
    "Fun fact: you make my heart do the thing where it goes dum-dum-DUM really fast. Science cannot explain it. 💜",
  ],
};

let currentCat = 'all';
const catDefs = [
  { k: 'all',     l: 'ALL 💜',      icon: '💜' },
  { k: 'morning', l: 'MORNING 🌅',  icon: '🌅' },
  { k: 'night',   l: 'NIGHT 🌙',    icon: '🌙' },
  { k: 'random',  l: 'RANDOM ✨',   icon: '✨' },
  { k: 'silly',   l: 'SILLY 🌸',    icon: '🌸' },
];

const catContainer = document.getElementById('noteCats');
catDefs.forEach(cb => {
  const btn = document.createElement('button');
  btn.className = 'cat-btn' + (cb.k === 'all' ? ' active' : '');
  btn.textContent = cb.l;
  btn.onclick = () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = cb.k;
    // Auto-generate a note when a category is selected
    genNote();
  };
  catContainer.appendChild(btn);
});

let lastNoteIdx = -1;
function genNote() {
  const pool = currentCat === 'all'
    ? [...notePool.morning, ...notePool.night, ...notePool.random, ...notePool.silly]
    : notePool[currentCat];
  let i;
  do { i = Math.floor(Math.random() * pool.length); } while (i === lastNoteIdx && pool.length > 1);
  lastNoteIdx = i;
  const msg = document.getElementById('noteMsg');
  msg.style.opacity = 0;
  setTimeout(() => { msg.textContent = pool[i]; msg.style.opacity = 1; }, 200);
}

// Make genNote globally available for the HTML button
window.genNote = genNote;

// ══ BAT CATCHER GAME ══
let batScore = 0, batTimer = null, batGameOn = false, batTimeLeft = 15;
const batArena = document.getElementById('batArena');

function spawnBat() {
  const bat = document.createElement('div');
  bat.style.cssText = 'position:absolute;font-size:1.5rem;cursor:pointer;user-select:none;transition:left .5s,top .5s;';
  bat.textContent = '🦇';
  const maxX = batArena.offsetWidth - 40, maxY = batArena.offsetHeight - 40;
  bat.style.left = Math.random() * maxX + 'px';
  bat.style.top  = Math.random() * maxY + 'px';
  bat.addEventListener('click', () => {
    if (!batGameOn) return;
    batScore++;
    document.getElementById('batScore').textContent = batScore;
    bat.textContent = '💜';
    setTimeout(() => { if (bat.isConnected) bat.remove(); if (batGameOn) spawnBat(); }, 300);
  });
  batArena.appendChild(bat);
  const mover = setInterval(() => {
    if (!bat.isConnected) { clearInterval(mover); return; }
    bat.style.left = Math.random() * maxX + 'px';
    bat.style.top  = Math.random() * maxY + 'px';
  }, 1200);
}

document.getElementById('batStartBtn').addEventListener('click', () => {
  if (batGameOn) return;
  batScore = 0; batTimeLeft = 15; batGameOn = true;
  document.getElementById('batScore').textContent = 0;
  document.getElementById('batTime').textContent  = 15;
  document.getElementById('batMsg').textContent    = '';
  batArena.innerHTML = '';
  document.getElementById('batStartBtn').textContent = '▶ PLAYING...';
  for (let i = 0; i < 3; i++) spawnBat();
  batTimer = setInterval(() => {
    batTimeLeft--;
    document.getElementById('batTime').textContent = batTimeLeft;
    if (batTimeLeft <= 0) {
      clearInterval(batTimer);
      batGameOn = false;
      batArena.innerHTML = '';
      document.getElementById('batStartBtn').textContent = '▶ PLAY AGAIN';
      const endings = [
        'Amazing! You caught ' + batScore + ' bats! 💜',
        'Score: ' + batScore + '! Edward is impressed 🧛',
        'Score: ' + batScore + '! Bella would be proud 🌙',
        batScore > 10 ? 'Wow ' + batScore + "! You're basically a Cullen now!" : 'Only ' + batScore + '? James is judging you. 😂',
      ];
      document.getElementById('batMsg').textContent = endings[Math.floor(Math.random() * endings.length)];
    }
  }, 1000);
});

// ══ MEMORY GAME ══
const memEmojis = ['💜','🌙','✨','⭐','🌸','💫','🦋','🌺'];
let memCards = [], memFlipped = [], memMatched = 0, memLock = false;

function initMemory() {
  const pairs = [...memEmojis, ...memEmojis].sort(() => Math.random() - 0.5);
  memCards = []; memFlipped = []; memMatched = 0; memLock = false;
  document.getElementById('memStatus').textContent = 'Click any card to start!';
  const grid = document.getElementById('memGrid');
  grid.innerHTML = '';
  pairs.forEach(sym => {
    const c = document.createElement('div');
    c.className = 'mem-card hidden-face';
    c.dataset.sym = sym;
    c.onclick = () => flipCard(c);
    grid.appendChild(c);
    memCards.push(c);
  });
}

function flipCard(c) {
  if (memLock || c.classList.contains('flipped') || c.classList.contains('matched')) return;
  c.classList.remove('hidden-face');
  c.classList.add('flipped');
  c.textContent = c.dataset.sym;
  memFlipped.push(c);
  if (memFlipped.length === 2) {
    memLock = true;
    const [a, b] = memFlipped;
    if (a.dataset.sym === b.dataset.sym) {
      a.classList.add('matched'); b.classList.add('matched');
      memMatched++;
      memFlipped = []; memLock = false;
      document.getElementById('memStatus').textContent =
        memMatched === memEmojis.length
          ? '🎉 YOU WIN! All pairs found! 💜'
          : `✓ Match! ${memEmojis.length - memMatched} pairs left!`;
    } else {
      document.getElementById('memStatus').textContent = '✗ Not a match...';
      setTimeout(() => {
        a.textContent = ''; b.textContent = '';
        a.classList.remove('flipped'); b.classList.remove('flipped');
        a.classList.add('hidden-face'); b.classList.add('hidden-face');
        memFlipped = []; memLock = false;
        document.getElementById('memStatus').textContent = 'Keep going! 💜';
      }, 900);
    }
  }
}
initMemory();
window.initMemory = initMemory;

// ══ CATCH THE STARS ══
let catchRunning = false, catchScoreN = 0, catchLivesN = 3, catchTimeLeft = 30;
let catchBasket = { x: 200, w: 60, y: 270 };
let catchItems = [], catchTimerInterval, catchAnimFrame;
const keysDown = {};
let touchSide = null;

function startCatch() {
  if (catchRunning) return;
  catchRunning = true; catchScoreN = 0; catchLivesN = 3; catchTimeLeft = 30; catchItems = [];
  document.getElementById('catchScore').textContent = 0;
  document.getElementById('catchLives').textContent = 3;
  document.getElementById('catchTime').textContent  = 30;
  catchBasket.x = 200;
  catchTimerInterval = setInterval(() => {
    catchTimeLeft--;
    document.getElementById('catchTime').textContent = catchTimeLeft;
    if (catchTimeLeft <= 0) endCatch();
  }, 1000);
  requestAnimationFrame(catchLoop);
  spawnCatchItem();
}
window.startCatch = startCatch;

function endCatch() {
  catchRunning = false;
  clearInterval(catchTimerInterval);
  cancelAnimationFrame(catchAnimFrame);
  const cv = document.getElementById('catchCanvas');
  const ctx = cv.getContext('2d');
  ctx.fillStyle = 'rgba(20,5,40,.75)';
  ctx.fillRect(0, 0, 480, 300);
  ctx.fillStyle = '#f5d080';
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('GAME OVER! ⭐ ' + catchScoreN + ' STARS', 240, 130);
  ctx.fillStyle = '#c9a8e2';
  ctx.font = '11px monospace';
  ctx.fillText(catchScoreN >= 20 ? 'Amazing, lovelove!! 💜' : catchScoreN >= 10 ? 'Great job! ✨' : 'Nice try! 🌙', 240, 165);
}

function spawnCatchItem() {
  if (!catchRunning) return;
  const types = ['⭐','💜','🌙','✨','💔'];
  const bad   = ['💔'];
  const t = types[Math.floor(Math.random() * types.length)];
  catchItems.push({ x: 20 + Math.random() * 440, y: 0, sym: t, bad: bad.includes(t), speed: 1.5 + Math.random() * 2 });
  setTimeout(spawnCatchItem, 700 + Math.random() * 600);
}

function catchLoop() {
  if (!catchRunning) return;
  const cv = document.getElementById('catchCanvas');
  const ctx = cv.getContext('2d');
  const W = cv.width, H = cv.height;

  if (keysDown['ArrowLeft']  || keysDown['a'] || touchSide === 'left')  catchBasket.x = Math.max(0, catchBasket.x - 5);
  if (keysDown['ArrowRight'] || keysDown['d'] || touchSide === 'right') catchBasket.x = Math.min(W - catchBasket.w, catchBasket.x + 5);

  ctx.fillStyle = '#0d0520';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.4)';
  for (let i = 0; i < 25; i++) ctx.fillRect((i * 53 + Date.now() / 200) % W, (i * 37) % H, 2, 2);

  ctx.font = '20px serif';
  ctx.textAlign = 'center';
  catchItems.forEach(item => { item.y += item.speed; ctx.fillText(item.sym, item.x, item.y); });

  ctx.fillStyle = '#c084e0'; ctx.fillRect(catchBasket.x, catchBasket.y, catchBasket.w, 14);
  ctx.fillStyle = '#9b4ec7'; ctx.fillRect(catchBasket.x + 4, catchBasket.y + 4, catchBasket.w - 8, 6);
  ctx.fillStyle = '#f0c0e8';
  ctx.fillRect(catchBasket.x, catchBasket.y, 7, 7);
  ctx.fillRect(catchBasket.x + catchBasket.w - 7, catchBasket.y, 7, 7);

  catchItems = catchItems.filter(item => {
    const hit = item.y > catchBasket.y && item.y < catchBasket.y + 20
              && item.x > catchBasket.x && item.x < catchBasket.x + catchBasket.w;
    if (hit) {
      if (item.bad) {
        catchLivesN--;
        document.getElementById('catchLives').textContent = catchLivesN;
        if (catchLivesN <= 0) { endCatch(); return false; }
      } else {
        catchScoreN++;
        document.getElementById('catchScore').textContent = catchScoreN;
      }
      return false;
    }
    return item.y < H + 20;
  });

  catchAnimFrame = requestAnimationFrame(catchLoop);
}

document.addEventListener('keydown', e => keysDown[e.key] = true);
document.addEventListener('keyup',   e => keysDown[e.key] = false);
document.getElementById('catchCanvas').addEventListener('touchstart', e => {
  const rect = e.target.getBoundingClientRect();
  touchSide = e.touches[0].clientX - rect.left < rect.width / 2 ? 'left' : 'right';
  e.preventDefault();
}, { passive: false });
document.getElementById('catchCanvas').addEventListener('touchend', () => touchSide = null);

// ══ LOVE QUIZ ══
const quizData = [
  { q: "Which Twilight movie features the wedding of Bella and Edward?", opts: ["Eclipse","New Moon","Breaking Dawn Part 1","Twilight"],         ans: 2, fun: "And just like their forever, our story keeps getting better too 💜" },
  { q: "What is Edward Cullen's special vampire ability?",               opts: ["See the future","Read minds","Move super fast","Compel others"], ans: 1, fun: "I don't need to read minds — I already know you're the best person. ✨" },
  { q: "In which town does the Twilight saga begin?",                    opts: ["Seattle","Phoenix","Forks","Port Angeles"],                      ans: 2, fun: "Forks, Washington — where the rain falls and love blooms 🌧️💜" },
  { q: "What song plays during the Twilight prom scene?",               opts: ["Decode","Eyes on Fire","Flightless Bird","Full Moon"],           ans: 2, fun: "Flightless Bird by Iron & Wine — slow dance forever? 🌙" },
  { q: "What is Jacob Black's supernatural nature?",                    opts: ["Vampire","Witch","Werewolf","Shapeshifter"],                     ans: 2, fun: "Team Edward or Team Jacob — I'm always Team zz 💜" },
  { q: "What is on the Twilight book cover?",                           opts: ["Rose","Lily","Tulip","Apple"],                                   ans: 3, fun: "The apple! Loving you is the easiest thing I've ever done 🍎💜" },
  { q: "Which villain in Twilight hunts Bella for sport?",              opts: ["Aro","James","Victoria","Laurent"],                              ans: 1, fun: "James was scary, but nothing is scarier than how much I like you, my bebi 💜" },
  { q: "What is Alice Cullen's special ability?",                       opts: ["Telepathy","Super speed","See the future","Emotional control"],  ans: 2, fun: "Alice can see the future — and I hope ours is bright and endless. ✨" },
];
let quizIdx = 0, quizScoreN = 0;

function startQuiz() {
  quizIdx = 0; quizScoreN = 0;
  document.getElementById('quizScore').textContent = 0;
  document.getElementById('quizTotal').textContent = quizData.length;
  document.getElementById('quizResult').textContent = '';
  showQuizQ();
}
window.startQuiz = startQuiz;

function showQuizQ() {
  if (quizIdx >= quizData.length) { endQuiz(); return; }
  const q = quizData[quizIdx];
  document.getElementById('quizQ').textContent = q.q;
  document.getElementById('quizResult').textContent = '';
  const opts = document.getElementById('quizOpts');
  opts.innerHTML = '';
  q.opts.forEach((o, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = o;
    btn.onclick = () => answerQuiz(i, btn);
    opts.appendChild(btn);
  });
}

function answerQuiz(i, btn) {
  const q = quizData[quizIdx];
  document.querySelectorAll('.quiz-opt').forEach(b => b.onclick = null);
  if (i === q.ans) {
    btn.classList.add('correct');
    quizScoreN++;
    document.getElementById('quizScore').textContent = quizScoreN;
    document.getElementById('quizResult').textContent = '✓ Correct! ' + q.fun;
  } else {
    btn.classList.add('wrong');
    document.querySelectorAll('.quiz-opt')[q.ans].classList.add('correct');
    document.getElementById('quizResult').textContent = '✗ Not quite! ' + q.fun;
  }
  quizIdx++;
  setTimeout(showQuizQ, 2200);
}

function endQuiz() {
  document.getElementById('quizQ').textContent = `FINAL SCORE: ${quizScoreN}/${quizData.length}`;
  document.getElementById('quizOpts').innerHTML = '';
  document.getElementById('quizResult').textContent =
    quizScoreN === quizData.length ? 'Perfect score! My love for you scores the same 💜'
    : quizScoreN >= 5             ? 'Amazing!! You really know your Twilight, bebi! ✨'
                                  : 'You know your stuff, my zz! 🌙';
}

// ══ GAME TABS ══
function switchGame(name, evt) {
  document.querySelectorAll('.game-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.g-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('panel-' + name).classList.add('active');
  if (evt) evt.target.classList.add('active');
  if (name === 'memory') initMemory();
}
window.switchGame = switchGame;

// ══ SCROLL REVEAL ══
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ══ CONFETTI ══
const confColors = ['#8b5cf6','#dc2626','#c4b5fd','#f472b6','#5b21b6','#7f1d1d','#fbbf24'];
function launchConfetti() {
  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti-piece';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.top  = '-10px';
      el.style.background = confColors[Math.floor(Math.random() * confColors.length)];
      el.style.width  = el.style.height = (6 + Math.random() * 8) + 'px';
      el.style.animationDuration = (1.5 + Math.random() * 2.5) + 's';
      el.style.animationDelay   = (Math.random() * 0.6) + 's';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 5000);
    }, i * 25);
  }
}
document.getElementById('party-btn').addEventListener('click', launchConfetti);

// ══ NAV DOTS ══
const sectionIds = ['hero','player-sec','counter-sec','lovenote','timeline-sec','fun-zone','games-sec','letter-sec','wishes'];
const navDotEls  = document.querySelectorAll('.nav-dot');

function goTo(id) { document.getElementById(id).scrollIntoView({ behavior: 'smooth' }); }
window.goTo = goTo;

window.addEventListener('scroll', () => {
  let cur = 0;
  sectionIds.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - window.innerHeight / 2) cur = i;
  });
  navDotEls.forEach((d, i) => d.classList.toggle('active', i === cur));
}, { passive: true });