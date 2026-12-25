/* ========== غيّر كلمة السر من هنا ========== */
let PASSWORD = '1';
/* ========================================== */

const START_DATE = new Date('2026-11-25T00:00:00');
const SECRET_WORD = 'بحبك';
const LETTER_AR = 'مش عارف رد فعلك هيبقى إيه...\nبس عملتلك حاجة مخصوص عشانك';
let typingDone = false;
let musicPlaying = true;
let voicePlaying = false;

document.addEventListener('DOMContentLoaded', () => {
  try { localStorage.removeItem('love_site_config'); } catch(e) {}
  I18n.load('ar');
  setupSongPlayer();
  createHearts();
  document.getElementById('passwordInput')?.addEventListener('keypress', e => {
    if (e.key === 'Enter') checkPassword();
  });
  document.getElementById('secretInput')?.addEventListener('keypress', e => {
    if (e.key === 'Enter') checkSecret();
  });
});

let envelopeOpening = false;

function openEnvelope() {
  if (envelopeOpening) return;
  envelopeOpening = true;
  const env = document.getElementById('envelopeBtn');
  const text = document.getElementById('openText');
  const screen1 = document.getElementById('screen1');
  if (text) text.classList.add('fade-out');
  if (env) env.classList.add('opening');
  // after flap opens, go to letter
  setTimeout(() => {
    if (screen1) screen1.classList.add('leaving');
    setTimeout(() => {
      goToScreen(2);
      // reset for if user navigates back somehow
      envelopeOpening = false;
      if (env) env.classList.remove('opening');
      if (text) text.classList.remove('fade-out');
      if (screen1) screen1.classList.remove('leaving');
    }, 380);
  }, 900);
}

function goToScreen(n) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen' + n).classList.add('active');
  if (n === 2 && !typingDone) setTimeout(typeLetter, 400);
  if (n === 4) {
    startCounter();
    initQuiz();
    showMusicBtn();
    tryPlayMusic();
  }
  if (n === 3) {
    const input = document.getElementById('passwordInput');
    const err = document.getElementById('errorMsg');
    if (input) input.value = '';
    if (err) err.style.display = 'none';
    setTimeout(() => input?.focus(), 300);
  }
}

function typeLetter() {
  const el = document.getElementById('letterBody');
  if (!el) return;
  const text = LETTER_AR;
  el.classList.add('typing-cursor');
  el.innerHTML = '';
  let i = 0;
  const interval = setInterval(() => {
    if (i < text.length) {
      el.innerHTML += text[i] === '\n' ? '<br>' : text[i];
      i++;
    } else {
      clearInterval(interval);
      el.classList.remove('typing-cursor');
      document.getElementById('letterNextBtn').style.display = 'block';
      typingDone = true;
    }
  }, 50);
}

function checkPassword() {
  const input = document.getElementById('passwordInput');
  const v = (input?.value || '').trim();
  if (v === PASSWORD) {
    launchConfetti();
    setTimeout(() => goToScreen(4), 500);
  } else {
    const err = document.getElementById('errorMsg');
    if (err) err.style.display = 'block';
    if (input) {
      input.style.borderColor = '#e74c3c';
      setTimeout(() => { input.style.borderColor = '#c4a35a'; }, 1500);
    }
  }
}

function startCounter() {
  function update() {
    let diff = Math.floor((new Date() - START_DATE) / 1000);
    if (diff < 0) diff = 0;
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set('days', Math.floor(diff / 86400));
    set('hours', String(Math.floor((diff % 86400) / 3600)).padStart(2, '0'));
    set('minutes', String(Math.floor((diff % 3600) / 60)).padStart(2, '0'));
    set('seconds', String(diff % 60).padStart(2, '0'));
  }
  update();
  setInterval(update, 1000);
}


function createHearts() {
  const c = document.getElementById('hearts2');
  if (!c) return;
  const hearts = ['❤️','💕','💗','💖','🤍'];
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('span');
    s.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 8) + 's';
    s.style.fontSize = (12 + Math.random() * 14) + 'px';
    c.appendChild(s);
  }
}

function revealReason(card) { card.classList.toggle('revealed'); }
function toggleOpenWhen(header) { header.parentElement.classList.toggle('open'); }

function checkSecret() {
  const input = document.getElementById('secretInput');
  const v = (input?.value || '').trim();
  if (v === SECRET_WORD || v === 'bahbk' || v.toLowerCase() === 'bahbk') {
    document.getElementById('secretLock').style.display = 'none';
    document.getElementById('secretContent').classList.add('show');
    document.getElementById('secretError').style.display = 'none';
  } else {
    document.getElementById('secretError').style.display = 'block';
    if (input) {
      input.style.borderColor = '#c41e3a';
      setTimeout(() => { input.style.borderColor = '#e0d4c0'; }, 1200);
    }
  }
}









function showMusicBtn() { document.getElementById('musicBtn')?.classList.add('visible'); }
function tryPlayMusic() {
  const audio = document.getElementById('bgMusic');
  if (!audio) return;
  audio.volume = 0.45;
  audio.play().then(() => {
    musicPlaying = true;
    const btn = document.getElementById('musicBtn');
    if (btn) { btn.classList.add('playing'); /* icon via CSS */ }
  }).catch(() => {});
}
function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  const btn = document.getElementById('musicBtn');
  if (!audio || !btn) return;
  if (musicPlaying) {
    audio.pause(); musicPlaying = false;
    btn.classList.remove('playing'); /* icon via CSS */
  } else {
    audio.play().then(() => {
      musicPlaying = true;
      btn.classList.add('playing'); /* icon via CSS */
    }).catch(() => alert('حط ملف music.mp3 في فولدر images'));
  }
}

// Quiz
const quizData = [
  { q: 'إيه أكتر حاجة بحبها فيكي؟',
    options: ['ضحكتك','عيونك','كل حاجة فيكي','صوتك'],
    correct: 2 },
  { q: 'إيه تاريخ بداية حكايتنا؟',
    options: ['25/6/2007','30/10/2025','7/11/2025','8/11/2025'],
    correct: 1 },
  { q: 'إيه اللي بنعمله أكتر مع بعض؟',
    options: ['نتكلم ساعات طويلة','نسافر','نطبخ','نلعب جيمز'],
    correct: 0 },
  { q: 'مين أكتر واحد بيحبك؟',
    options: ['ماما','Marwan','صحابك','كلنا'],
    correct: 1 }
];
let currentQuiz = 0, answered = false;

function initQuiz() { currentQuiz = 0; answered = false; showQuiz(); }
function showQuiz() {
  const data = quizData[currentQuiz];
  document.getElementById('quizQuestion').textContent = data.q;
  const opts = document.getElementById('quizOptions');
  opts.innerHTML = '';
  data.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-btn';
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i);
    opts.appendChild(btn);
  });
  document.getElementById('quizFeedback').textContent = '';
  answered = false;
  document.getElementById('quizPrev').disabled = currentQuiz === 0;
  document.getElementById('quizNext').disabled = currentQuiz === quizData.length - 1;
}
function selectAnswer(index) {
  if (answered) return;
  answered = true;
  const data = quizData[currentQuiz];
  document.querySelectorAll('#quizOptions .quiz-btn').forEach((btn, i) => {
    if (i === data.correct) btn.classList.add('correct');
    else if (i === index) btn.classList.add('wrong');
    btn.onclick = null;
  });
  document.getElementById('quizFeedback').textContent = index === data.correct ? '❤️' : '…';
}
function changeQuiz(dir) {
  currentQuiz += dir;
  if (currentQuiz < 0) currentQuiz = 0;
  if (currentQuiz >= quizData.length) currentQuiz = quizData.length - 1;
  showQuiz();
}

// Map
const mapPlaces = [
  { title: 'الجامعة 🎓', text: 'المكان اللي جمعنا في الأول', img: 'images/photo1.jpg' },
  { title: 'مول العرب 🛍️', text: 'يوم من الأيام الحلوة سوا', img: 'images/photo2.jpg' },
  { title: 'أول خروج ❤️', text: 'أول مرة ننزل مع بعض بجد', img: 'images/photo3.jpg' },
  { title: 'العربية 🚗', text: 'رحلات قصيرة وكلام كتير', img: 'images/photo4.jpg' },
  { title: 'المكالمات 📞', text: 'ساعات بنقعد نتكلم من غير ما نحس بالوقت', img: 'images/photo5.jpg' }
];
let mapCloseTimer = null;
let mapRequest = 0;

function showMapPlace(index) {
  const p = mapPlaces[index];
  if (!p) return;
  document.querySelectorAll('.map-pin').forEach(el => el.classList.remove('active'));
  const pin = document.querySelector('.map-pin[data-index="' + index + '"]');
  pin?.classList.add('active');

  const modal = document.getElementById('mapModal');
  const card = document.getElementById('mapModalCard');
  const img = document.getElementById('mapModalImg');
  const title = document.getElementById('mapModalTitle');
  const text = document.getElementById('mapModalText');
  if (!modal || !card) return;

  clearTimeout(mapCloseTimer);
  const request = ++mapRequest;

  if (img) {
    if (p.img) { img.src = p.img; img.hidden = false; }
    else { img.removeAttribute('src'); img.hidden = true; }
  }
  if (title) title.textContent = p.title || '';
  if (text) text.textContent = p.text || '';

  // نحسب مكان النقطة عشان الكارت يطلع منها
  if (pin) {
    const r = pin.getBoundingClientRect();
    card.style.setProperty('--from-x', (r.left + r.width / 2 - window.innerWidth / 2) + 'px');
    card.style.setProperty('--from-y', (r.top + r.height / 2 - window.innerHeight / 2) + 'px');
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  // نستنى الصورة تحمل عشان الأنيميشن ميقطعش
  const ready = (img && p.img && img.decode) ? img.decode().catch(() => {}) : Promise.resolve();
  // لو الصورة اتأخرت، افتح الكارت برضه بعد نص ثانية
  Promise.race([ready, new Promise(done => setTimeout(done, 500))]).then(() => {
    if (request !== mapRequest) return;
    void card.offsetWidth;
    modal.classList.add('open');
  });
}

function closeMapModal() {
  const modal = document.getElementById('mapModal');
  if (!modal) return;
  mapRequest++;
  modal.classList.remove('open');
  clearTimeout(mapCloseTimer);
  mapCloseTimer = setTimeout(() => {
    modal.hidden = true;
    document.body.style.overflow = '';
  }, 420);
}

function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#e74c3c','#c41e3a','#f5e6c8','#d4a017','#ff6b6b','#fff'];
  const pieces = [];
  for (let i = 0; i < 100; i++) {
    pieces.push({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height - canvas.height,
      w: 6 + Math.random() * 8, h: 8 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 2 + Math.random() * 4, rot: Math.random() * 360, rotSpeed: -4 + Math.random() * 8
    });
  }
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speed; p.rot += p.rotSpeed;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color; ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); ctx.restore();
    });
    if (++frame < 140) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}



// ========== Song player UI ==========
function setupSongPlayer() {
  const audio = document.getElementById('bgMusic');
  const range = document.getElementById('songRange');
  if (!audio || !range) return;
  audio.addEventListener('loadedmetadata', () => {
    document.getElementById('songDuration').textContent = formatTime(audio.duration);
  });
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    range.value = (audio.currentTime / audio.duration) * 100;
    document.getElementById('songCurrent').textContent = formatTime(audio.currentTime);
    document.getElementById('songDuration').textContent = formatTime(audio.duration || 0);
  });
  range.addEventListener('input', () => {
    if (!audio.duration) return;
    audio.currentTime = (range.value / 100) * audio.duration;
  });
  audio.addEventListener('play', () => {
    document.getElementById('songPlayBtn')?.classList.add('playing');
    musicPlaying = true;
    document.getElementById('musicBtn')?.classList.add('playing');
  });
  audio.addEventListener('pause', () => {
    document.getElementById('songPlayBtn')?.classList.remove('playing');
  });
}

function formatTime(s) {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return m + ':' + String(sec).padStart(2, '0');
}

function toggleSongPlay() {
  const audio = document.getElementById('bgMusic');
  if (!audio) return;
  if (audio.paused) {
    audio.play().then(() => {
      musicPlaying = true;
      document.getElementById('songPlayBtn')?.classList.add('playing');
      document.getElementById('musicBtn')?.classList.add('playing', 'visible');
    }).catch(() => alert('حط ملف music.mp3 في فولدر images'));
  } else {
    audio.pause();
    musicPlaying = false;
    document.getElementById('songPlayBtn')?.classList.remove('playing');
    document.getElementById('musicBtn')?.classList.remove('playing');
  }
}


// ========== Door mini-game ==========
const DOOR_MESSAGES = [
  { text: 'الباب ده فاضي… بس الفكرة إنك دوستي 🤍', surprise: false },
  { text: 'لقيتي المفاجأة 💕\n\nحتى لو بعيد، مكانك ثابت عندي.\nوبحبك في الأيام الهادية والأيام الصعبة.', surprise: true },
  { text: 'باب تاني… الرسالة مستنياك في باب مختلف 😉', surprise: false }
];
let doorPicked = false;

function pickDoor(index) {
  if (doorPicked) return;
  doorPicked = true;
  const result = document.getElementById('doorResult');
  const reset = document.getElementById('doorReset');
  const msg = DOOR_MESSAGES[index];

  document.querySelectorAll('.door-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === index) {
      btn.classList.add(msg.surprise ? 'door-win' : 'door-open');
      btn.querySelector('.door-emoji').textContent = msg.surprise ? '✨' : '📭';
    } else {
      btn.classList.add('door-dim');
    }
  });

  if (result) {
    result.hidden = false;
    result.className = 'door-result' + (msg.surprise ? ' door-result-win' : '');
    result.innerHTML = msg.text.replace(/\n/g, '<br>');
  }
  if (reset) reset.hidden = false;
}

function resetDoors() {
  doorPicked = false;
  document.querySelectorAll('.door-btn').forEach((btn, i) => {
    btn.disabled = false;
    btn.classList.remove('door-open', 'door-win', 'door-dim');
    btn.querySelector('.door-emoji').textContent = '🚪';
  });
  const result = document.getElementById('doorResult');
  const reset = document.getElementById('doorReset');
  if (result) { result.hidden = true; result.innerHTML = ''; }
  if (reset) reset.hidden = true;
}




// ========== Polaroid overlapping stack ==========
function initPolaroidStack() {
  const stack = document.getElementById('polaroidStack');
  if (!stack) return;
  const cards = Array.from(stack.querySelectorAll('.polaroid'));
  const n = cards.length;
  if (!n) return;

  let index = 0;
  let drag = 0;          // مقدار السحب (بعدد الكروت)
  let startX = 0, lastX = 0, lastT = 0, speed = 0;
  let dragging = false;
  let moved = false;
  let opened = false;    // الصور لسه متجمعة لحد ما توصل للقسم
  let onScreen = false;
  const STEP = 90;       // كل كام بكسل سحب = صورة

  const baseRot = cards.map((_, i) => ((i % 5) - 2) * 2.2);

  function layout() {
    const center = index - drag;
    cards.forEach((card, i) => {
      const offset = i - center;
      const abs = Math.abs(offset);
      const near = Math.max(0, 1 - abs); // 1 للصورة اللي في النص
      card.classList.toggle('is-hidden', abs > 3.4);

      const x = opened ? offset * 74 : 0;
      const y = opened ? abs * 12 - near * 8 : i * 1.5;
      const rot = opened ? baseRot[i] * (1 - near) + offset * 6 : baseRot[i] * 2;
      const scale = 1 - Math.min(abs, 3) * 0.09 + near * 0.03;
      const turn = opened ? Math.max(-1.5, Math.min(1.5, offset)) * -16 : 0;

      card.style.zIndex = String(100 - Math.round(abs * 10));
      card.style.transform =
        'translate(-50%, -50%) translate3d(' + x + 'px, ' + y + 'px, 0) ' +
        'rotate(' + rot + 'deg) rotateY(' + turn + 'deg) scale(' + scale + ')';
      card.style.opacity = String(Math.max(0, Math.min(1, 3.4 - abs)));
      card.style.filter = 'brightness(' + Math.max(0.45, 1 - abs * 0.18) + ')';
    });
  }

  // الفيديو اللي في النص بس هو اللي يشتغل (من غير صوت)
  function setActive() {
    cards.forEach((card, i) => {
      const active = opened && i === index;
      card.classList.toggle('is-active', active);
      const v = card.querySelector('video');
      if (!v) return;
      if (active && onScreen) v.play().catch(() => {});
      else v.pause();
    });
  }

  function onStart(x) {
    dragging = true;
    moved = false;
    startX = lastX = x;
    lastT = performance.now();
    speed = 0;
    stack.classList.add('dragging');
  }
  function onMove(x) {
    if (!dragging) return;
    const now = performance.now();
    speed = (x - lastX) / Math.max(1, now - lastT);
    lastX = x; lastT = now;
    const dx = x - startX;
    if (Math.abs(dx) > 8) moved = true;
    drag = dx / STEP;
    // مقاومة خفيفة عند أول وآخر صورة
    const c = index - drag;
    if (c < 0) drag = index + (drag - index) * 0.25;
    if (c > n - 1) drag = index - (n - 1) + (drag - (index - (n - 1))) * 0.25;
    layout();
  }
  function onEnd() {
    if (!dragging) return;
    dragging = false;
    stack.classList.remove('dragging');
    let target = Math.round(index - drag);
    // سحبة سريعة وقصيرة تقلب صورة
    if (target === index && moved && Math.abs(speed) > 0.3 && performance.now() - lastT < 120) {
      target += speed < 0 ? 1 : -1;
    }
    index = Math.max(0, Math.min(n - 1, target));
    drag = 0;
    layout();
    setActive();
  }

  stack.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    onStart(e.clientX);
  });
  window.addEventListener('pointermove', e => onMove(e.clientX));
  window.addEventListener('pointerup', onEnd);
  window.addEventListener('pointercancel', onEnd);
  stack.addEventListener('dragstart', e => e.preventDefault());

  cards.forEach((card, i) => {
    card.addEventListener('click', () => {
      if (moved) return;
      if (i !== index) {
        index = i;
        layout();
        setActive();
        return;
      }
      openLightbox(card.getAttribute('data-src'), card.getAttribute('data-type') || 'img');
    });
  });

  cards.forEach(card => {
    const v = card.querySelector('video');
    if (!v) return;
    v.addEventListener('playing', () => card.classList.add('is-playing'));
    v.addEventListener('pause', () => card.classList.remove('is-playing'));
  });

  layout();

  // لما توصل للقسم الصور تتفرد
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      onScreen = entries[0].isIntersecting;
      if (onScreen && !opened && entries[0].intersectionRatio >= 0.45) {
        opened = true;
        index = Math.min(2, n - 1);
        stack.classList.add('opening');
        layout();
        setTimeout(() => stack.classList.remove('opening'), 1200);
      }
      setActive();
    }, { threshold: [0, 0.45] }).observe(stack);
  } else {
    opened = true; onScreen = true; layout(); setActive();
  }
}

let resumeSong = false; // الأغنية كانت شغالة قبل الفيديو؟

function openLightbox(src, type) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const vid = document.getElementById('lightboxVideo');
  if (!lb) return;
  if (type === 'video') {
    // وقف أغنية الموقع والرسائل الصوتية وقت الفيديو
    const song = document.getElementById('bgMusic');
    resumeSong = !!song && !song.paused;
    song?.pause();
    musicPlaying = false;
    document.getElementById('musicBtn')?.classList.remove('playing');
    stopAllVoiceNotes();
    if (img) img.hidden = true;
    if (vid) { vid.hidden = false; vid.src = src; vid.play().catch(()=>{}); }
  } else {
    if (vid) { vid.pause(); vid.removeAttribute('src'); vid.hidden = true; }
    if (img) { img.hidden = false; img.src = src; }
  }
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = document.getElementById('lightbox');
  const vid = document.getElementById('lightboxVideo');
  if (vid) { vid.pause(); vid.removeAttribute('src'); }
  if (lb) lb.hidden = true;
  // رجّع الأغنية لو كانت شغالة
  if (resumeSong) { resumeSong = false; tryPlayMusic(); }
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  try { initPolaroidStack(); } catch(e) {}
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox')?.addEventListener('click', e => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
});


// ========== WhatsApp-style voice notes ==========
function formatVnTime(s) {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return m + ':' + String(sec).padStart(2, '0');
}

let activeVn = -1;

function stopAllVoiceNotes() {
  for (let i = 0; i < 2; i++) {
    const a = document.getElementById('voiceAudio' + i);
    const b = document.getElementById('vnBubble' + i);
    if (a) { a.pause(); a.currentTime = 0; }
    if (b) b.classList.remove('playing');
  }
  activeVn = -1;
  voicePlaying = false;
}

function toggleVoiceNote(index) {
  const audio = document.getElementById('voiceAudio' + index);
  const bubble = document.getElementById('vnBubble' + index);
  const durEl = document.getElementById('vnDur' + index);
  if (!audio || !bubble) return;

  // if same playing → stop
  if (activeVn === index && voicePlaying) {
    stopAllVoiceNotes();
    return;
  }

  stopAllVoiceNotes();

  audio.play().then(() => {
    activeVn = index;
    voicePlaying = true;
    bubble.classList.add('playing');
  }).catch(() => {
    alert('حط ملف voice.mp3 (و voice2.mp3 لو عايز تاني) في فولدر images');
  });

  audio.ontimeupdate = () => {
    if (durEl) durEl.textContent = formatVnTime(audio.currentTime);
  };
  audio.onloadedmetadata = () => {
    if (durEl && audio.duration) durEl.textContent = formatVnTime(audio.duration);
  };
  if (audio.duration && durEl) durEl.textContent = formatVnTime(audio.duration);

  audio.onended = () => {
    bubble.classList.remove('playing');
    if (durEl) durEl.textContent = formatVnTime(audio.duration || 0);
    activeVn = -1;
    voicePlaying = false;
  };
}

function toggleVoice() { toggleVoiceNote(0); }

document.addEventListener('DOMContentLoaded', () => {
  // varied waveform heights
  document.querySelectorAll('.vn-wave').forEach(wave => {
    wave.querySelectorAll('i').forEach((bar, i) => {
      const h = 22 + ((i * 37) % 70);
      bar.style.height = h + '%';
    });
  });
  // preload durations
  for (let i = 0; i < 2; i++) {
    const a = document.getElementById('voiceAudio' + i);
    const d = document.getElementById('vnDur' + i);
    if (!a || !d) continue;
    const set = () => { if (a.duration) d.textContent = formatVnTime(a.duration); };
    a.addEventListener('loadedmetadata', set);
    if (a.readyState >= 1) set();
  }
});
