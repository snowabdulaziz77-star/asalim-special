const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

const intro = $('#intro');
$('#enterBtn').addEventListener('click', () => {
  intro.classList.add('hidden');
  document.body.classList.remove('intro-active');
});
document.body.classList.add('intro-active');

const menuToggle = $('#menuToggle');
const nav = $('#nav');
menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
$$('#nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const envelope = $('#envelope');
const letterCard = $('#letterCard');
$('#openLetter').addEventListener('click', () => {
  envelope.classList.add('open');
  window.setTimeout(() => {
    letterCard.classList.add('visible');
    letterCard.setAttribute('aria-hidden', 'false');
    $('#openLetter').textContent = 'Maktub ochildi ♡';
    letterCard.scrollIntoView({behavior: 'smooth', block: 'center'});
  }, 550);
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
$$('.reveal').forEach(el => revealObserver.observe(el));

const messages = [
  'Bugun o‘zingga vaqt ajratishni unutma. Sen ham mehrga loyiqsan. ♡',
  'Kichik quvonchlar ham katta kunning boshlanishi bo‘lishi mumkin.',
  'O‘zingga ishon. Oldinda hali juda ko‘p chiroyli imkoniyatlar bor. ✿',
  'Bir oz dam ol, chuqur nafas ol va bugungi kunning yaxshi tomonini ko‘r.'
];
let messageIndex = 0;
$('#kindnessBtn').addEventListener('click', () => {
  $('#kindnessMessage').textContent = messages[messageIndex % messages.length];
  messageIndex++;
});

const gallery = $('#galleryGrid');
const photoInput = $('#photoInput');
const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
const objectUrls = [];
photoInput.addEventListener('change', event => {
  [...event.target.files].filter(file => file.type.startsWith('image/')).forEach(file => {
    const url = URL.createObjectURL(file);
    objectUrls.push(url);
    const figure = document.createElement('figure');
    figure.className = 'gallery-photo';
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'Galereyaga qo‘shilgan surat';
    img.loading = 'lazy';
    const remove = document.createElement('button');
    remove.className = 'remove-photo';
    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label', 'Suratni olib tashlash');
    remove.addEventListener('click', e => {
      e.stopPropagation();
      figure.remove();
    });
    figure.append(img, remove);
    figure.addEventListener('click', () => {
      lightboxImage.src = url;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
    gallery.appendChild(figure);
  });
  photoInput.value = '';
});
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
}
$('#closeLightbox').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

/* Optional gentle Web Audio chime; no audio starts without a user click. */
let audioContext = null;
let soundOn = false;
$('#soundToggle').addEventListener('click', () => {
  soundOn = !soundOn;
  $('#soundToggle').setAttribute('aria-pressed', String(soundOn));
  $('#soundToggle').innerHTML = soundOn ? '♫ <span>Tovush yoqildi</span>' : '♫ <span>Tovush</span>';
  if (soundOn) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audioContext = audioContext || new AudioCtx();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.16);
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.07, audioContext.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.55);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.58);
  }
});
$('#year').textContent = new Date().getFullYear();
window.addEventListener('beforeunload', () => objectUrls.forEach(url => URL.revokeObjectURL(url)));


/* =========================================================
   ASALIM — FIVE INTERACTIVE QUESTIONS
========================================================= */
const romanticQuestions = [
  {
    step: "01 — KICHKINA REJA",
    question: "Men bilan qachon ko‘rishishni xohlaysan?",
    hint: "O‘zingga yoqqan javobni tanla 😊",
    scene: "♡",
    options: [
      { text: "Bugun 🥰", message: "Bugun degan javob juda yoqimli! 🌷", scene: "☀️" },
      { text: "Hech qachon 🙈", message: "Haha, tanlovingni hurmat qilamiz — bu o‘yin faqat kayfiyat uchun! ♡", scene: "🙈" },
      { text: "Yaqin kunlarda 🌷", message: "Unda chiroyli kunlardan birini kutamiz! ✨", scene: "🌷" }
    ]
  },
  {
    step: "02 — GULLAR DUNYOSI",
    question: "Senga nechta gul sovg‘a qilishim kerak?",
    hint: "Tanlovingga qarab gullar ochiladi 🌹",
    scene: "🌹",
    options: [
      { text: "Bitta, eng chiroylisi 🌹", message: "Bitta gul ham samimiy bo‘lsa, juda qadrli. 🌹", scene: "🌹" },
      { text: "Katta guldasta 💐", message: "Guldasta tayyor — gullar bayrami boshlandi! 💐", scene: "💐" },
      { text: "Butun bir gulzor! 🌸", message: "Voy, unda butun ekran gulzorga aylandi! 🌸", scene: "🌸" }
    ]
  },
  {
    step: "03 — VAQT SINOVI",
    question: "Suhbatimiz qancha davom etsin?",
    hint: "Bu savolda vaqt biroz sehrli ishlaydi ⏰",
    scene: "⏰",
    options: [
      { text: "5 daqiqa 🙈", message: "5 daqiqa ham yoqimli suhbat uchun yetishi mumkin. 😊", scene: "⌛" },
      { text: "Bir soat 🥰", message: "Bir soatlik suhbat uchun choy ham tayyor! ☕", scene: "☕" },
      { text: "Suhbat tugamaguncha ❤️", message: "Unda soatga emas, suhbatga qaraymiz. ❤️", scene: "✨" }
    ]
  },
  {
    step: "04 — SIRLI KONVERT",
    question: "Senga sirli xat yuborsam, nima qilasan?",
    hint: "Konvert ichida kichkina syurpriz bor 💌",
    scene: "💌",
    options: [
      { text: "Darhol ochaman!", message: "Konvert ochildi! Ichidan senga iliq tilak chiqdi. 💌", scene: "💌" },
      { text: "Kimdanligini topaman 🕵️", message: "Sirni topishga harakat qilyapsan-a? Juda qiziq! ✨", scene: "🔎" },
      { text: "Hayajon bilan ochaman 🥹", message: "Ba’zi maktublar kichkina tabassum olib keladi. ♡", scene: "♡" }
    ]
  },
  {
    step: "05 — SEHRLI KUN",
    question: "Agar bitta sehrli kun sovg‘a qilinsa, nimani tanlarding?",
    hint: "Oxirgi savol — eng chiroyli manzara! ✨",
    scene: "✨",
    options: [
      { text: "Quyosh botishini ko‘rish 🌅", message: "Osmon pushti rangga bo‘yaldi. 🌅", scene: "🌅" },
      { text: "Birga sayr va kulgu 🎡", message: "Bu kun kulguga to‘la bo‘lsin! 🎡", scene: "🎡" },
      { text: "Yulduzlar ostida suhbat 🌙", message: "Yulduzlar ostida sokin bir lahza. 🌙", scene: "🌙" },
      { text: "Kutilmagan syurpriz 🎁", message: "Syurpriz qutisi ochildi! 🎁", scene: "🎁" }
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
  const quizFinish = $('#quizFinish');
  const quizProgress = $('#quizProgress');
  const quizCounter = $('#quizCounter');

  function renderQuestion() {
    const item = romanticQuestions[currentQuestion];
    chosenAnswer = null;
    quizCard.classList.remove('is-changing');
    void quizCard.offsetWidth;
    quizCard.classList.add('is-changing');

    quizStep.textContent = item.step;
    quizQuestion.textContent = item.question;
    quizHint.textContent = item.hint;
    quizScene.textContent = item.scene;
    quizCounter.textContent = `${currentQuestion + 1} / ${romanticQuestions.length}`;
    quizProgress.style.width = `${((currentQuestion + 1) / romanticQuestions.length) * 100}%`;
    quizFeedback.textContent = '';
    quizNext.disabled = true;
    quizNext.textContent = currentQuestion === romanticQuestions.length - 1 ? 'Yakunlash ♡' : 'Keyingi savol →';
    quizOptions.innerHTML = '';

    item.options.forEach((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quiz-option';
      button.textContent = option.text;
      button.addEventListener('click', () => chooseAnswer(index));
      // Birinchi savoldagi tugmalar hazil tariqasida jonlanadi,
      // ammo barcha javoblar baribir tanlanishi mumkin.
      if (currentQuestion === 0 && index === 0) {
        button.addEventListener('pointerenter', () => button.classList.add('playful-grow'));
        button.addEventListener('pointerleave', () => button.classList.remove('playful-grow'));
      }
      if (currentQuestion === 0 && index === 1) {
        button.addEventListener('pointerenter', () => button.classList.add('playful-dodge'));
        button.addEventListener('pointerleave', () => button.classList.remove('playful-dodge'));
      }
      quizOptions.appendChild(button);
    });
  }

  function chooseAnswer(index) {
    const item = romanticQuestions[currentQuestion];
    const option = item.options[index];
    chosenAnswer = index;

    [...quizOptions.children].forEach((button, buttonIndex) => {
      button.classList.toggle('selected', buttonIndex === index);
      button.disabled = true;
    });

    quizScene.textContent = option.scene;
    quizFeedback.textContent = option.message;
    quizNext.disabled = false;
  }

  quizNext.addEventListener('click', () => {
    if (chosenAnswer === null) return;

    if (currentQuestion < romanticQuestions.length - 1) {
      currentQuestion += 1;
      renderQuestion();
    } else {
      quizStep.textContent = 'KICHKINA SAYOHAT YAKUNLANDI';
      quizQuestion.hidden = true;
      quizHint.hidden = true;
      quizScene.textContent = '💗';
      quizOptions.hidden = true;
      quizFeedback.hidden = true;
      quizNext.hidden = true;
      quizFinish.hidden = false;
      quizProgress.style.width = '100%';
      quizCounter.textContent = '5 / 5';
    }
  });

  const quizSkip = $('#quizSkip');
  if (quizSkip) {
    quizSkip.addEventListener('click', () => {
      if (currentQuestion < romanticQuestions.length - 1) {
        currentQuestion += 1;
        renderQuestion();
      } else {
        quizStep.textContent = 'KICHKINA SAYOHAT YAKUNLANDI';
        quizQuestion.hidden = true;
        quizHint.hidden = true;
        quizScene.textContent = '💗';
        quizOptions.hidden = true;
        quizFeedback.hidden = true;
        quizNext.hidden = true;
        quizFinish.hidden = false;
        quizProgress.style.width = '100%';
        quizCounter.textContent = '5 / 5';
      }
    });
  }

  $('#quizRestart').addEventListener('click', () => {
    currentQuestion = 0;
    quizQuestion.hidden = false;
    quizHint.hidden = false;
    quizOptions.hidden = false;
    quizFeedback.hidden = false;
    quizNext.hidden = false;
    quizFinish.hidden = true;
    renderQuestion();
  });

  renderQuestion();
}

/* ASALIM POLISH PASS: interactive surprise notes */
(()=>{
 const notes=[
 'Sening samimiyliging oddiy lahzalarni ham chiroyli qiladi. Doim o‘zingdek bo‘lib qol. ♡',
 'Bugun qalbing xotirjam, kayfiyating yorug‘ va kuning yoqimli kichik quvonchlarga boy bo‘lsin. 🌷',
 'Orzularing, fikrlaring va tabassuming qadrlidir. O‘zingga ishonishni unutma. ✨'
 ];
 document.querySelectorAll('.surprise-card').forEach(card=>card.addEventListener('click',()=>{
  const note=notes[Number(card.dataset.surprise)];
  const out=document.getElementById('surpriseMessage');
  if(!note||!out)return;
  document.querySelectorAll('.surprise-card').forEach(el=>el.classList.remove('opened'));
  card.classList.add('opened');out.textContent=note;
 }));
})();


/* ASALIM — soft floating details and gentle reveal */
(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const symbols=['✿','♡','✧'];
  let count=0;
  const makePetal=()=>{
    if(count>=12)return;
    const p=document.createElement('span');
    p.className='ambient-petal';
    p.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    p.setAttribute('aria-hidden','true');
    p.style.left=(Math.random()*100)+'vw';
    p.style.animationDuration=(9+Math.random()*8)+'s';
    p.style.fontSize=(12+Math.random()*13)+'px';
    document.body.appendChild(p);count++;
    p.addEventListener('animationend',()=>{p.remove();count--},{once:true});
  };
  const style=document.createElement('style');
  style.textContent='.ambient-petal{position:fixed;z-index:2;top:-30px;color:#c88e99aa;pointer-events:none;animation:petalDrift linear forwards}@keyframes petalDrift{to{transform:translate3d(35px,110vh,0) rotate(240deg);opacity:0}}';
  document.head.appendChild(style);
  window.setInterval(makePetal,1900);
})();


/* ASALIM — accessibility refinements */
(()=>{
 const intro=document.getElementById('intro');
 const enter=document.getElementById('enterBtn');
 if(intro&&enter){
   enter.addEventListener('keydown',event=>{
     if(event.key==='Enter'||event.key===' '){event.preventDefault();enter.click();}
   });
 }
})();
