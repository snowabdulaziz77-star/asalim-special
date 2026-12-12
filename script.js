const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Intro */
const intro = $('#intro');
const enterButton = $('#enterBtn');
document.body.classList.add('intro-active');
enterButton?.addEventListener('click', () => {
  intro?.classList.add('hidden');
  document.body.classList.remove('intro-active');
  window.setTimeout(() => $('#home')?.querySelector('a,button')?.focus({ preventScroll: true }), 250);
});

/* Responsive navigation */
const menuToggle = $('#menuToggle');
const nav = $('#nav');
function closeMenu() {
  nav?.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Menyuni ochish');
}
menuToggle?.addEventListener('click', () => {
  const opened = nav?.classList.toggle('open') ?? false;
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.setAttribute('aria-label', opened ? 'Menyuni yopish' : 'Menyuni ochish');
});
$$('#nav a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

/* Active section in navigation */
const navLinks = $$('#nav a');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const active = link.getAttribute('href') === '#' + entry.target.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-28% 0px -62% 0px', threshold: 0 });
  $$('main section[id]').forEach(section => sectionObserver.observe(section));
}

/* Letter reveal */
const envelope = $('#envelope');
const letterCard = $('#letterCard');
const openLetter = $('#openLetter');
openLetter?.addEventListener('click', () => {
  if (letterCard?.classList.contains('visible')) {
    letterCard.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    return;
  }
  envelope?.classList.add('open');
  openLetter.disabled = true;
  window.setTimeout(() => {
    letterCard?.classList.add('visible');
    letterCard?.setAttribute('aria-hidden', 'false');
    openLetter.textContent = 'Maktub ochildi ♡';
    openLetter.setAttribute('aria-expanded', 'true');
    openLetter.disabled = false;
    letterCard?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
  }, prefersReducedMotion ? 0 : 650);
});

/* Scroll reveals */
const revealItems = $$('.reveal');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

/* Gentle messages */
const kindnessMessages = [
  'Bugun o‘zingga ham vaqt ajrat. Sen ham mehr va e’tiborga loyiqsan. ♡',
  'Kichik quvonchlar ham kunni go‘zal qilishi mumkin. Ularni payqashni unutma. 🌷',
  'O‘zingga ishon. Oldinda hali ko‘plab chiroyli imkoniyatlar bor. ✨',
  'Bir oz dam ol, chuqur nafas ol va bugunning yaxshi tomonini ko‘r.',
  'Har bir yangi tong — yangi umidlar va yangi imkoniyatlar. ☀️'
];
let kindnessIndex = -1;
$('#kindnessBtn')?.addEventListener('click', () => {
  kindnessIndex = (kindnessIndex + 1) % kindnessMessages.length;
  const output = $('#kindnessMessage');
  if (output) output.textContent = kindnessMessages[kindnessIndex];
});

/* Local-only photo gallery and accessible lightbox */
const gallery = $('#galleryGrid');
const photoInput = $('#photoInput');
const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
const lightboxCaption = $('#lightboxCaption');
const lightboxCount = $('#lightboxCount');
const prevPhoto = $('#prevPhoto');
const nextPhoto = $('#nextPhoto');
const closeLightboxButton = $('#closeLightbox');
const galleryItems = [];
let currentPhotoIndex = 0;
let lastFocusedElement = null;

function getPlaceholders() {
  return $$('.gallery-placeholder', gallery);
}
function renderLightbox() {
  const item = galleryItems[currentPhotoIndex];
  if (!item) return;
  lightboxImage.src = item.url;
  lightboxImage.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  lightboxCount.textContent = (currentPhotoIndex + 1) + ' / ' + galleryItems.length;
  const multiple = galleryItems.length > 1;
  prevPhoto.hidden = !multiple;
  nextPhoto.hidden = !multiple;
}
function openLightbox(index) {
  if (!galleryItems.length) return;
  currentPhotoIndex = (index + galleryItems.length) % galleryItems.length;
  lastFocusedElement = document.activeElement;
  renderLightbox();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeLightboxButton.focus();
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.removeAttribute('src');
  document.body.style.overflow = '';
  if (lastFocusedElement?.isConnected) lastFocusedElement.focus();
}
function movePhoto(direction) {
  if (galleryItems.length < 2) return;
  currentPhotoIndex = (currentPhotoIndex + direction + galleryItems.length) % galleryItems.length;
  renderLightbox();
}
function addPhoto(file) {
  if (!file.type.startsWith('image/')) return;
  const url = URL.createObjectURL(file);
  const caption = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ') || 'Go‘zal xotira';
  const figure = document.createElement('figure');
  figure.className = 'gallery-photo';
  const image = document.createElement('img');
  image.src = url;
  image.alt = 'Galereyaga qo‘shilgan surat: ' + caption;
  image.loading = 'lazy';
  const removeButton = document.createElement('button');
  removeButton.className = 'remove-photo';
  removeButton.type = 'button';
  removeButton.textContent = '×';
  removeButton.setAttribute('aria-label', 'Suratni olib tashlash');
  const item = { url, caption, figure };
  figure.addEventListener('click', () => openLightbox(galleryItems.indexOf(item)));
  removeButton.addEventListener('click', event => {
    event.stopPropagation();
    const index = galleryItems.indexOf(item);
    if (index === -1) return;
    if (lightbox.classList.contains('open') && index === currentPhotoIndex) closeLightbox();
    galleryItems.splice(index, 1);
    URL.revokeObjectURL(url);
    figure.remove();
    if (!galleryItems.length) getPlaceholders().forEach(node => node.hidden = false);
    else if (lightbox.classList.contains('open')) {
      currentPhotoIndex = Math.min(currentPhotoIndex, galleryItems.length - 1);
      renderLightbox();
    }
  });
  figure.append(image, removeButton);
  if (!galleryItems.length) getPlaceholders().forEach(node => node.hidden = true);
  galleryItems.push(item);
  gallery.append(figure);
}
photoInput?.addEventListener('change', event => {
  [...event.target.files].forEach(addPhoto);
  photoInput.value = '';
});
closeLightboxButton?.addEventListener('click', closeLightbox);
prevPhoto?.addEventListener('click', () => movePhoto(-1));
nextPhoto?.addEventListener('click', () => movePhoto(1));
lightbox?.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', event => {
  if (!lightbox?.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') movePhoto(-1);
  if (event.key === 'ArrowRight') movePhoto(1);
});
window.addEventListener('beforeunload', () => galleryItems.forEach(item => URL.revokeObjectURL(item.url)));

/* Original romantic ambient piano-like melody — starts only after the visitor taps */
let audioContext = null;
let masterGain = null;
let soundOn = false;
let musicTimer = null;

const melodyNotes = [
  [523.25, 0.00], [659.25, 0.48], [783.99, 0.96], [659.25, 1.44],
  [587.33, 1.92], [698.46, 2.40], [880.00, 2.88], [698.46, 3.36]
];
const warmChords = [
  [261.63, 329.63, 392.00],
  [220.00, 261.63, 329.63],
  [174.61, 220.00, 261.63],
  [196.00, 246.94, 293.66]
];

function playSoftNote(frequency, startAt, duration, volume, wave = 'sine') {
  if (!audioContext || !masterGain) return;
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = wave;
  oscillator.frequency.setValueAtTime(frequency, startAt);
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(volume, startAt + 0.12);
  envelope.gain.setValueAtTime(volume, startAt + Math.max(0.14, duration - 0.28));
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(envelope).connect(masterGain);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.03);
}

function playRomanticPhrase() {
  if (!soundOn || !audioContext || audioContext.state !== 'running') return;
  const start = audioContext.currentTime + 0.08;

  melodyNotes.forEach(([frequency, offset]) => {
    playSoftNote(frequency, start + offset, 0.62, 0.16, 'triangle');
    playSoftNote(frequency * 2, start + offset + 0.015, 0.38, 0.025, 'sine');
  });

  warmChords.forEach((chord, index) => {
    chord.forEach((frequency, noteIndex) => {
      playSoftNote(frequency, start + index * 0.96, 1.12, noteIndex === 0 ? 0.075 : 0.045, 'sine');
    });
  });

  musicTimer = window.setTimeout(() => {\n    musicTimer = null;\n    playRomanticPhrase();\n  }, 4200);
}

async function startRomanticMusic() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) throw new Error('Audio is not supported');
  audioContext = audioContext || new AudioCtx();
  if (audioContext.state === 'suspended') await audioContext.resume();
  if (!masterGain) {
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.42;
    masterGain.connect(audioContext.destination);
  }
  if (musicTimer) window.clearTimeout(musicTimer);
  playRomanticPhrase();
}

function stopRomanticMusic() {
  soundOn = false;
  if (musicTimer) window.clearTimeout(musicTimer);
  musicTimer = null;
  if (audioContext?.state === 'running') audioContext.suspend().catch(() => {});
}

$('#soundToggle')?.addEventListener('click', async () => {
  const button = $('#soundToggle');
  if (soundOn) {
    stopRomanticMusic();
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', 'Romantik musiqani yoqish');
    button.innerHTML = '♫ <span>Musiqa</span>';
    return;
  }

  soundOn = true;
  button.setAttribute('aria-pressed', 'true');
  button.setAttribute('aria-label', 'Romantik musiqani o‘chirish');
  button.innerHTML = '♫ <span>Musiqa yoqildi</span>';
  try {
    await startRomanticMusic();
  } catch (error) {
    stopRomanticMusic();
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', 'Musiqa mavjud emas');
    button.innerHTML = '♫ <span>Tovush mavjud emas</span>';
  }
});

document.addEventListener('visibilitychange', () => {
  if (!audioContext) return;
  if (document.hidden && audioContext.state === 'running') {
    audioContext.suspend().catch(() => {});
  } else if (!document.hidden && soundOn && audioContext.state === 'suspended') {
    audioContext.resume().then(() => {
      if (soundOn && !musicTimer) playRomanticPhrase();
    }).catch(() => {});
  }
});

/* Three surprise cards with rotating, non-repeating notes */
const surpriseNotes = [
  [
    'Ba’zi insonlar bilan suhbatlashishning o‘zi kunni biroz yorqinroq qiladi. Shunday iliq lahzalar ko‘p bo‘lsin. ♡',
    'Senga atalgan bu kichik sovg‘aning har bir detalida bitta niyat bor: yuzingda tabassum paydo bo‘lsin. 💌',
    'Qadrli insonlarga katta sabablar bilan emas, ba’zan shunchaki samimiyat bilan e’tibor ko‘rsatiladi. ♡'
  ],
  [
    'Bugun qalbing xotirjam, kayfiyating yorug‘ va kuning yoqimli kichik quvonchlarga boy bo‘lsin. 🌷',
    'Orzularingga eltadigan yo‘lingda yaxshi insonlar, chiroyli imkoniyatlar va ko‘p tabassumlar uchrasin. ✨',
    'Bugun o‘zing uchun ham bir yoqimli lahza top: sevimli qo‘shig‘ing, chiroyli manzara yoki sokin tanaffus. 🌼'
  ],
  [
    'Sen ham dam olishga, xursand bo‘lishga va o‘zingni qadrlashga loyiqsan. Buni unutma. ✨',
    'O‘zingdagi yaxshi jihatlarni ko‘rishni unutma. Har kimning o‘ziga xos nuri bor. ♡',
    'Har doim ham hammasi mukammal bo‘lishi shart emas. Ba’zan kichik qadamning o‘zi katta yutuq. 🌙'
  ]
];
const lastSurpriseIndex = [-1, -1, -1];
$$('.surprise-card').forEach(card => {
  card.addEventListener('click', () => {
    const type = Number(card.dataset.surprise);
    const notes = surpriseNotes[type];
    if (!notes) return;
    let index = Math.floor(Math.random() * notes.length);
    if (notes.length > 1 && index === lastSurpriseIndex[type]) index = (index + 1) % notes.length;
    lastSurpriseIndex[type] = index;
    $$('.surprise-card').forEach(other => {
      other.classList.toggle('opened', other === card);
      other.setAttribute('aria-pressed', String(other === card));
    });
    const output = $('#surpriseMessage');
    output.textContent = notes[index];
    output.classList.remove('message-pop');
    void output.offsetWidth;
    output.classList.add('message-pop');
  });
});

/* Optional five-question mini experience */
const questions = [
  {
    step: '01 — KICHKINA REJA',
    question: 'Qaysi kichik reja senga yoqimli tuyuladi?',
    hint: 'Kayfiyatingga mosini tanla 😊',
    scene: '♡',
    options: [
      ['Shinam kafeda suhbat ☕', 'Sokin suhbat va mazali ichimlik — yoqimli tanlov.'],
      ['Ochiq havoda sayr 🌿', 'Toza havo va chiroyli manzara har doim yaxshi fikr.'],
      ['Qiziqarli film 🎬', 'Yaxshi film va qulay muhit — ajoyib reja.']
    ]
  },
  {
    step: '02 — GULLAR DUNYOSI',
    question: 'Qaysi gul senga ko‘proq yoqadi?',
    hint: 'Har bir gulning o‘z chiroyi bor 🌷',
    scene: '🌷',
    options: [
      ['Atirgul 🌹', 'Klassik va nafis tanlov.'],
      ['Lola 🌷', 'Sodda, yorqin va bahoriy.'],
      ['Moychechak 🌼', 'Mayin va samimiy tanlov.']
    ]
  },
  {
    step: '03 — KAYFIYAT',
    question: 'Dam olish kunini qanday o‘tkazishni yoqtirasan?',
    hint: 'Bu yerda noto‘g‘ri javob yo‘q ✨',
    scene: '☀️',
    options: [
      ['Uyda, sokin dam olish 🧸', 'Ba’zan eng yaxshi reja — shunchaki dam olish.'],
      ['Do‘stlar bilan vaqt 🎈', 'Yaxshi suhbat va kulgu kunni bezaydi.'],
      ['Yangi joylarni ko‘rish 🗺️', 'Har bir yangi manzilda kichik kashfiyot bor.']
    ]
  },
  {
    step: '04 — MAYDA QUVONCH',
    question: 'Qaysi kichik sovg‘a kayfiyatingni ko‘taradi?',
    hint: 'Kichik e’tibor ham katta quvonch bo‘lishi mumkin 💌',
    scene: '🎁',
    options: [
      ['Qo‘lda yozilgan maktub 💌', 'Samimiy so‘zlar ba’zan eng esda qolarli sovg‘a.'],
      ['Sevimli shirinlik 🍰', 'Shirin tanaffus — yaxshi fikr!'],
      ['Chiroyli gul 🌸', 'Gulning o‘zi ham kayfiyatga iliqlik qo‘shadi.']
    ]
  },
  {
    step: '05 — SEHRLI LAHZA',
    question: 'Qaysi manzara senga ko‘proq yoqadi?',
    hint: 'Oxirgi savol — eng chiroyli manzara 🌙',
    scene: '✨',
    options: [
      ['Quyosh botishi 🌅', 'Osmonning iliq ranglari — haqiqiy go‘zallik.'],
      ['Yulduzli tun 🌌', 'Sokin osmon ostida orzu qilish yoqimli.'],
      ['Yashil bog‘ 🌳', 'Tabiat bag‘rida vaqt sekinroq o‘tgandek.']
    ]
  }
];
const quizCard = $('#romanticQuiz');
if (quizCard) {
  let currentQuestion = 0;
  let chosenAnswer = null;
  const quizStep = $('#quizStep');
  const quizQuestion = $('#quizQuestion');
  const quizHint = $('#quizHint');
  const quizScene = $('#quizScene');
  const quizOptions = $('#quizOptions');
  const quizFeedback = $('#quizFeedback');
  const quizNext = $('#quizNext');
  const quizSkip = $('#quizSkip');
  const quizFinish = $('#quizFinish');
  const quizProgress = $('#quizProgress');
  const progressTrack = $('.quiz-progress');
  const quizCounter = $('#quizCounter');

  function showFinish() {
    quizStep.textContent = 'KICHKINA SAYOHAT YAKUNLANDI';
    quizQuestion.hidden = true;
    quizHint.hidden = true;
    quizOptions.hidden = true;
    quizFeedback.hidden = true;
    quizNext.hidden = true;
    quizSkip.hidden = true;
    quizFinish.hidden = false;
    quizScene.textContent = '💗';
    quizProgress.style.width = '100%';
    progressTrack.setAttribute('aria-valuenow', String(questions.length));
    quizCounter.textContent = questions.length + ' / ' + questions.length;
  }
  function renderQuestion() {
    const item = questions[currentQuestion];
    chosenAnswer = null;
    quizStep.textContent = item.step;
    quizQuestion.textContent = item.question;
    quizHint.textContent = item.hint;
    quizScene.textContent = item.scene;
    quizCounter.textContent = (currentQuestion + 1) + ' / ' + questions.length;
    const percent = ((currentQuestion + 1) / questions.length) * 100;
    quizProgress.style.width = percent + '%';
    progressTrack.setAttribute('aria-valuenow', String(currentQuestion + 1));
    quizFeedback.textContent = '';
    quizNext.disabled = true;
    quizNext.textContent = currentQuestion === questions.length - 1 ? 'Yakunlash ♡' : 'Keyingi savol →';
    quizOptions.replaceChildren();
    quizOptions.hidden = false;
    item.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quiz-option';
      button.textContent = option[0];
      button.addEventListener('click', () => {
        chosenAnswer = index;
        [...quizOptions.children].forEach((choice, choiceIndex) => {
          choice.classList.toggle('selected', choiceIndex === index);
          choice.disabled = true;
        });
        quizScene.textContent = ['🌷', '✨', '♡'][index % 3];
        quizFeedback.textContent = option[1];
        quizNext.disabled = false;
      });
      quizOptions.append(button);
    });
  }
  quizNext.addEventListener('click', () => {
    if (chosenAnswer === null) return;
    if (currentQuestion < questions.length - 1) {
      currentQuestion += 1;
      renderQuestion();
    } else showFinish();
  });
  quizSkip.addEventListener('click', () => {
    if (currentQuestion < questions.length - 1) {
      currentQuestion += 1;
      renderQuestion();
    } else showFinish();
  });
  $('#quizRestart')?.addEventListener('click', () => {
    currentQuestion = 0;
    quizQuestion.hidden = false;
    quizHint.hidden = false;
    quizFeedback.hidden = false;
    quizNext.hidden = false;
    quizSkip.hidden = false;
    quizFinish.hidden = true;
    renderQuestion();
  });
  renderQuestion();
}

/* Small ambient petals; disabled for reduced motion and hidden tabs */
if (!prefersReducedMotion) {
  const symbols = ['✿', '♡', '✧'];
  let activePetals = 0;
  const petalStyle = document.createElement('style');
  petalStyle.textContent = '@keyframes petalDrift{to{transform:translate3d(35px,110vh,0) rotate(240deg);opacity:0}}.ambient-petal{position:fixed;z-index:2;top:-30px;color:#c88e99aa;pointer-events:none;animation:petalDrift linear forwards}';
  document.head.append(petalStyle);
  function schedulePetal() {
    window.setTimeout(() => {
      if (!document.hidden && activePetals < 8) {
        const petal = document.createElement('span');
        petal.className = 'ambient-petal';
        petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        petal.setAttribute('aria-hidden', 'true');
        petal.style.left = (Math.random() * 100) + 'vw';
        petal.style.animationDuration = (10 + Math.random() * 7) + 's';
        petal.style.fontSize = (12 + Math.random() * 13) + 'px';
        document.body.append(petal);
        activePetals++;
        petal.addEventListener('animationend', () => {
          petal.remove();
          activePetals--;
        }, { once: true });
      }
      schedulePetal();
    }, 2600);
  }
  schedulePetal();
}

/* Footer year */
$('#year').textContent = new Date().getFullYear();
