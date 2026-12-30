const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// メニュー（スマホ）
const mb = $('.menu-btn'), menu = $('#menu');
const setMenu = open => { menu.hidden = !open; mb.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
mb.addEventListener('click', () => setMenu(menu.hidden));
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

// スクロールの進み具合、ヘッダーの背景、いま見ている章
const bar = $('.progress b'), hdr = $('.top');
const onScroll = () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%';
  hdr.classList.toggle('solid', h.scrollTop > innerHeight * 0.9);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const links = $$('.desk a');
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
links.forEach(a => { const s = $(a.hash); if (s) spy.observe(s); });

// 名前の登場
const hero = $('.hero');
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { hero.classList.add('in'); o.disconnect(); } }), { threshold: 0.35 }).observe(hero);

// 次の公演（なければ直近の公演）を名前の下に出す
const rows = $$('.sched li[data-date]').map(li => ({ li, t: new Date(li.dataset.date + 'T23:59:59') })).sort((a, b) => a.t - b.t);
const now = new Date(), nx = rows.find(r => r.t >= now), pick = nx || rows[rows.length - 1], card = $('.next-card');
if (pick && card) {
  $('.k', card).textContent = nx ? card.dataset.next : card.dataset.latest;
  $('.when', card).textContent = pick.t.getFullYear() + '.' + $('.d', pick.li).childNodes[0].textContent.trim();
  $('strong', card).textContent = $('strong', pick.li).textContent;
  $('.where', card).textContent = $(':scope > div span', pick.li)?.textContent || '';
  card.hidden = false;
}

// 映像：押したときだけYouTubeを読み込む
$$('.yt').forEach(b => b.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.id + '?autoplay=1&rel=0';
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.title = b.getAttribute('aria-label');
  b.replaceWith(f);
}));

// 写真：前後ボタン、矢印キー、拡大表示
const g = $('.gallery');
const step = dir => {
  const figs = [...g.children], mid = g.scrollLeft + g.clientWidth / 2;
  let i = figs.findIndex(f => f.offsetLeft + f.offsetWidth / 2 >= mid - 4); if (i < 0) i = figs.length - 1;
  const t = figs[Math.max(0, Math.min(figs.length - 1, i + dir))];
  g.scrollTo({ left: t.offsetLeft - (g.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
};
$$('.ctl button').forEach(b => b.addEventListener('click', () => step(+b.dataset.dir)));
g.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
const lb = $('.lightbox'), lbImg = $('img', lb);
$$('.zoom').forEach(b => b.addEventListener('click', () => { const im = $('img', b); lbImg.src = im.src; lbImg.alt = im.alt; lb.showModal(); }));
$('.x', lb).addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb || e.target === lbImg) lb.close(); });

// 冒頭の映像：動きを減らす設定のときは止めておく。画面から外れたら一時停止
const ov = $('.opening video');
if (ov) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ov.removeAttribute('autoplay'); ov.pause(); }
  else new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? ov.play().catch(() => {}) : ov.pause()), { threshold: 0.1 }).observe(ov);
}
