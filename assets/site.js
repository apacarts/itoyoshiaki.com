// 写真ギャラリーの前後ボタンと矢印キー
const g = document.querySelector('.gallery');
const step = dir => {
  const figs = [...g.children], mid = g.scrollLeft + g.clientWidth / 2;
  let i = figs.findIndex(f => f.offsetLeft + f.offsetWidth / 2 >= mid - 4);
  if (i < 0) i = figs.length - 1;
  const t = figs[Math.max(0, Math.min(figs.length - 1, i + dir))];
  g.scrollTo({ left: t.offsetLeft - (g.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
};
document.querySelectorAll('.ctl button').forEach(b => b.addEventListener('click', () => step(+b.dataset.dir)));
g.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
