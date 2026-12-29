const root = document.documentElement;
const localized = document.querySelectorAll('[data-en]');
const phone = document.querySelector('.phone');
const preview = document.querySelector('#preview');
const chapters = [...document.querySelectorAll('.chapters article')];
const sceneCopies = chapters.map(chapter => chapter.querySelector('.scene-copy'));
const mobile = matchMedia('(max-width: 760px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let english = false;
const t = (zh, en) => english ? en : zh;

function buildPhone() {
  const titles = [
    t('周末写了一个只显示下一班车的小组件', 'A widget for the next train home'),
    t('大家的第一台 Mac 用了多久？', 'How long did your first Mac last?'),
    t('分享一下我的家庭照片备份方案', 'How I back up our family photos'),
    t('你最喜欢的独立博客还在更新吗？', 'Is your favorite indie blog still active?')
  ];
  const names = ['mori','summer','orbit','luna'];
  const nodes = [t('分享创造','Create'),'Apple','NAS',t('阅读','Books')];
  const post = (i, text = titles[i]) =>
    '<div class="post"><div class="meta"><img alt="" src="app/avatar-' + (i+1) + '.webp">' +
    names[i] + '<span>' + nodes[i] + '</span></div>' + text + '</div>';
  const feed = titles.map((_,i) => post(i)).join('');
  const gift = '<div class="gift"><i class="box"></i><i class="lid"></i></div>';
  const reward = '<div class="banner"><div>' + t('今日登录奖励','Daily reward') +
    '<span>' + t('点击领取铜币','Tap to claim copper coins') + '</span></div>' + gift + '</div>';
  const tabs = [t('全部','All'),t('最热','Hot'),t('收藏','Saved'),t('订阅','Subscribed'),'Flame War'];
  const timeline = '<div class="feed">' + reward + feed +
    post(1,t('第一次用 Swift 写了个小工具','My first utility built with Swift')) +
    post(3,t('你平时怎么整理读书笔记？','How do you organize your reading notes?')) + '</div>';
  const views = {
    read:
    '<div class="tabs">' + tabs.map((tab,i) => '<span class="' + (i ? '' : 'active') + '">' + tab + '</span>').join('') + '</div><div class="feed-window">' + timeline + '</div>',
    gift:
    '<div class="prize">' + gift + '</div><h3>' + t('连续签到 7 天','7 day streak') + '</h3>' +
      '<div class="banner"><div class="claim"><div>' + t('点击领取铜币','Tap to claim copper coins') + '</div><div>' + t('今天已领取铜币','Claimed today') + '</div></div>' + '<img alt="" src="app/coin-copper.webp"></div>' + feed,
  };
  preview.innerHTML = '<div class="read-view">' + views.read + '</div><div class="gift-view">' + views.gift + '</div>';
}

function renderPreview() {
  const scene = chapters[current].dataset.scene;
  stage.dataset.scene = phone.dataset.scene = scene;
  storyMotion.enter(scene);
}

function language(en) {
  english = en;
  fps.setAttribute('aria-label', t('模拟帧率 118 至 120 FPS','Simulated frame rate, 118 to 120 FPS'));
  root.lang = en ? 'en' : 'zh-Hans';
  localized.forEach(el => {
    el.dataset.zh ??= el.innerHTML;
    el.innerHTML = en ? el.dataset.en : el.dataset.zh;
  });
  buildPhone();
  renderPreview();
  update();
}
document.querySelector('#ios-download').onclick = () => {
  document.querySelector('#ios-status').showModal();
};
document.querySelector('#language').onclick = () => {
  language(!english);
  try { localStorage.setItem('bv2ex_site_lang', t('zh','en')); } catch {}
};

const heroArt = [...document.querySelectorAll('.orbit img')];
const stage = document.querySelector('.stage');
const nodesDemo = document.querySelector('.nodes-demo');
const autoNode = nodesDemo.querySelector('[data-auto-follow]');
const subscribed = document.querySelector('.demo-hint output');
function setSubscription(button, pressed) {
  if (button.getAttribute('aria-pressed') === String(pressed)) return;
  button.setAttribute('aria-pressed', pressed);
  subscribed.value = nodesDemo.querySelectorAll('[aria-pressed=true]').length;
}
function previewSubscription(progress) {
  if (autoNode.hasAttribute('data-manual')) return;
  const t = reduced.matches ? 0 : Math.min(1, Math.max(0, (progress - .33) / .28));
  autoNode.style.setProperty('--pop', 1 + .13 * Math.sin(Math.PI * t));
  autoNode.style.setProperty('--fill', (100 * t*t*(3-2*t)) + '%');
  setSubscription(autoNode, t >= .5);
}
nodesDemo.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button === autoNode) button.dataset.manual = '';
  setSubscription(button, button.getAttribute('aria-pressed') !== 'true');
});
const translation = document.querySelector('#translation');
const translated = translation.querySelector('.parallel > div:last-child');
const rows = translation.querySelectorAll('.words div');
const community = document.querySelector('#community');
const brief = document.querySelector('#brief');
const ticker = document.querySelector('.ticker div');
const nativeTicker = CSS.supports('animation-timeline: view()');
let lastDrift;
const paper = document.querySelector('.paper');
const fps = document.querySelector('#fps');
const fpsSlot = document.querySelector('.fps-slot');
const digits = document.querySelector('#digits');
const digitShapes = {
  118: 'M32 0h4v24h8v4H24v-4h8V8h-4V4h4Z M48 0h20v28H48Z M52 4v8h12V4Z M52 16v8h12v-8Z',
  119: 'M32 0h4v24h8v4H24v-4h8V8h-4V4h4Z M48 0h20v28H48v-4h16v-8H48Z M52 4v8h12V4Z',
  120: 'M24 0h20v16H28v8h16v4H24V12h16V4H24Z M48 0h20v28H48Z M52 4v20h12V4Z'
};
let fpsTimer;
function showRate(rate) {
  digits.setAttribute('d', digitShapes[rate]);
  fps.dataset.rate = rate;
}
function syncRate() {
  if (fps.hidden || document.hidden || reduced.matches) {
    if (fpsTimer) clearInterval(fpsTimer);
    fpsTimer = undefined;
    if (fps.dataset.rate !== '120') showRate(120);
  } else if (!fpsTimer) {
    showRate(120);
    fpsTimer = setInterval(() => {
      const sample = Math.random();
      showRate(sample < .15 ? 118 : sample < .45 ? 119 : 120);
    }, 620);
  }
}
document.addEventListener('visibilitychange', syncRate);

function updateDisplay(compact, headingOpacity, sectionTop) {
  const slot = fpsSlot.getBoundingClientRect();
  const vh = window.innerHeight;
  fps.hidden = slot.top >= vh || !slot.width;
  syncRate();
  if (fps.hidden) return;

  const inset = compact ? 12 : 22;
  const dockWidth = compact ? 94 : 120;
  // Keep the display below the copy until it reaches the top edge.
  const liftStart = stage.offsetHeight;
  const travel = slot.top-sectionTop-(compact ? liftStart-vh*.16 : inset);
  const t = Math.max(0, Math.min(1, (-sectionTop/travel-.18)/.82));
  const progress = reduced.matches ? Number(t === 1) : t*t*(3-2*t);
  const scale = 1 + (dockWidth/slot.width-1)*progress;
  const targetX = document.documentElement.clientWidth - inset - slot.width*scale;
  const sideways = compact ? 1-(1-progress)**3 : progress;
  const x = slot.left + (targetX-slot.left)*sideways;
  const lift = compact ? Math.min(1,Math.max(0,(liftStart-slot.top)/(vh*.16))) : 0;
  const y = Math.max(inset,slot.top+(inset-slot.top)*lift);
  fps.style.width = slot.width+'px';
  fps.style.opacity = headingOpacity;
  fps.style.transform = 'translate3d('+x+'px,'+y+'px,0) scale('+scale+')';
}

function updateEditorial() {
  const vh = window.innerHeight;
  updateCommunity(reduced.matches);
  updateDoor(english, reduced.matches);
  const rect = translation.getBoundingClientRect();
  if (rect.bottom > 0 && rect.top < vh) {
    const progress = reduced.matches ? .5 : (vh-rect.top)/(vh+rect.height);
    // Settle the wide desktop rows before the newspaper enters the viewport.
    // Dropping the 3D transforms lets the browser release the large layers.
    const drift = mobile.matches ? progress-.5 : -.5 * Math.max(0, 1-2*progress)**2;
    if (drift !== lastDrift) {
      rows.forEach((row,i) => {
        const x = drift*(i%2 ? -1 : 1)*(30+i*9);
        row.style.transform = drift ? 'translate3d('+x+'vw,0,0)' : 'none';
      });
      lastDrift = drift;
    }
    const reveal = Math.min(1,Math.max(0,(progress-.19)/.28));
    translated.style.opacity = reveal;
    translated.style.transform = 'translate3d(0,'+(1-reveal)*30+'%,0)';
  }
  const news = brief.getBoundingClientRect();
  if (news.top >= vh || news.bottom <= 0) return;
  const newsProgress = (vh-news.top)/(vh+news.height);
  if (!nativeTicker) ticker.style.transform = reduced.matches ? 'none' : 'translate3d(' + -newsProgress*115 + 'vw,0,0)';
  paper.style.transform = reduced.matches ? 'none' : 'rotate(' + (11-14*newsProgress) + 'deg) translateY(' + (50-100*newsProgress) + 'px)';
}
const features = document.querySelector('#features');
// The sticky phone occupies the top of the mobile viewport. Align chapter
// feedback with the same focus line as the animation, and rearm after leaving.
const sections = [...document.querySelectorAll('main > section:not(#features), .chapters article')];
let centered = -1;
let lastPulse = -Infinity;
function updateHaptics(scrolling) {
  if (!navigator.vibrate || reduced.matches) return;
  const vh = window.innerHeight;
  const focus = mobile.matches ? stage.offsetHeight + vh * .325 : stage.offsetHeight / 2;
  const distances = sections.map(section => {
    const rect = section.getBoundingClientRect();
    const center = section.matches('.guest') ? vh / 2 : rect.height / 2;
    return Math.abs(rect.top + center - (section.dataset.scene ? focus : vh / 2));
  });
  if (centered >= 0 && distances[centered] < vh * .15) return;
  centered = distances.findIndex(distance => distance <= vh * .035);
  if (centered < 0) return;
  const now = performance.now();
  if (scrolling && !document.hidden && now - lastPulse > 240) {
    navigator.vibrate(8);
    lastPulse = now;
  }
}
let pastTour = false;
function update(force = true) {
  updateHaptics(!force);
  updateEditorial();
  const bounds = features.getBoundingClientRect();
  // Keep the docked FPS counter alive, but stop sampling offscreen scenes.
  const finished = bounds.bottom <= stage.offsetHeight * .5;
  if (!force && pastTour && finished) return;
  pastTour = finished;
  const height = stage.offsetHeight;
  const top = bounds.top;
  const progress = Math.max(0, Math.min(1, top / (height * .6)));
  const compact = mobile.matches;
  const motion = reduced.matches || compact ? 0 : progress;
  phone.style.setProperty('--x', motion * 25 + 'vw');
  phone.style.setProperty('--y', -motion * (height - phone.offsetHeight) / 2 + 'px');
  phone.style.setProperty('--tilt', -motion * 6 + 'deg');
  const headingOpacity = Math.max(0, Math.min(1, (0.63 - motion) * 3.4));
  updateDisplay(compact, headingOpacity, top);
  const heroProgress = reduced.matches ? 0 : Math.min(1, window.scrollY / community.offsetTop);
  heroArt.forEach((el,i) => {
    el.style.translate = '0 ' + heroProgress * (i % 2 ? -8 : 10) + 'vh';
    el.style.rotate = heroProgress * (i % 2 ? 18 : -16) + 'deg';
  });
  const focus = compact ? height + window.innerHeight * .325 : height * .5;
  let index = 0;
  let fraction = 0;
  chapters.forEach((chapter,i) => {
    const y = chapter.getBoundingClientRect().top;
    // Stretch only the middle of the scene, keeping entry and exit distances fixed.
    const length = chapter.offsetHeight;
    const copy = sceneCopies[i];
    let progress = (focus-y)/length;
    if (copy && !reduced.matches) {
      const edge = .25 * copy.offsetHeight / length;
      if (progress < edge) progress = .25 * progress / edge;
      else if (progress > 1-edge) progress = 1 - .25 * (1-progress) / edge;
      else progress = .25 + .5 * (progress-edge) / (1-2*edge);
    }
    if (y <= focus) {
      index = i;
      fraction = Math.min(1, progress);
    }
    if (!compact && !reduced.matches) {
      const distance = Math.abs(progress-.5);
      const fade = Math.max(0,Math.min(1,(.68-distance)*3));
      chapter.style.opacity = i || y < 0 ? fade : headingOpacity;
    } else chapter.style.opacity = 1;
    chapter.style.clipPath = compact ? 'inset(' + Math.max(0,height-y) + 'px 0 0)' : '';
  });
  if (index !== current) {
    current = index;
    renderPreview();
  }
  if (stage.dataset.scene === 'nodes') previewSubscription(fraction);
  storyMotion.seek(fraction, compact, reduced.matches, top <= height && stage.getBoundingClientRect().bottom > 0);
}
let saved;
try { saved = localStorage.getItem('bv2ex_site_lang'); } catch {}
language(saved === 'en');
let pending = false;
function scheduleUpdate() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    update(false);
  });
}
window.addEventListener('scroll', scheduleUpdate, {passive:true});
reduced.addEventListener('change', () => { renderPreview(); update(); });
window.addEventListener('resize', update);
document.fonts.ready.then(update);
