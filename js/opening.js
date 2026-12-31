/* The opening screen (markup and styles in index.html) hands its icons over to the dock */
const MUAT = 1150; // shown at least this long, in ms since the page was opened, so it never just flickers
const lepasMuat = () => {
  dunia.muncul();
  const m = $('#muat'),
    A = [...dk.children],
    U = [...m.querySelectorAll('u')],
    selesai = () => m.remove();
  if (calm) return selesai();
  if (dunia.dari) {
    // everything stands in its place already, the planet flies home over it
    selesai();
    document.getAnimations().forEach((q) => q.effect.target?.closest?.('#home,#nama,#kanan,#dock') && q.effect.getComputedTiming().iterations == 1 && q.finish());
    return dunia.pulang();
  }
  // where every icon is right now, and where it lives in the dock
  const dari = U.map((u) => u.getBoundingClientRect()),
    ke = A.map((a) => (hpL() ? a.querySelector('.ik') : a).getBoundingClientRect()),
    lapis = document.createElement('div');
  lapis.style.cssText = 'position:fixed;inset:0;z-index:100;pointer-events:none';
  document.body.append(lapis);
  m.classList.add('pergi');
  setTimeout(selesai, 700);
  // the first screen waits for the icons to clear it, so nothing flies across the text
  $('#home').getAnimations({ subtree: true }).forEach((a) => a.effect.updateTiming({ delay: a.effect.getTiming().delay + 330 }));
  dk.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 180, fill: 'backwards', easing: 'ease-out' });
  U.forEach((u, i) => {
    const a = A[i],
      r = ke[i],
      f = dari[i],
      e = u.cloneNode(true),
      s0 = f.width / 46,
      ada = r.width > 0,
      x0 = f.left + f.width / 2,
      y0 = f.top + f.height / 2,
      x1 = ada ? r.left + r.width / 2 : x0,
      y1 = ada ? r.top + r.height / 2 : H + 60,
      s1 = ada ? r.width / 46 : 0.5,
      o = { duration: 700, delay: i * 28, fill: 'both' };
    e.style.cssText = `--c:${u.parentNode.style.getPropertyValue('--c')};position:absolute;left:0;top:0;width:46px;height:46px;margin:-23px;display:grid;place-items:center;border-radius:14px;color:#fff;animation:none;background:linear-gradient(160deg,color-mix(in srgb,var(--c) 72%,#fff),var(--c) 60%);box-shadow:inset 0 1px 1px #ffffffa6,inset 0 -6px 10px #0000001a`;
    e.firstElementChild.style.cssText = 'width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round';
    lapis.append(e);
    u.style.visibility = 'hidden';
    // up a little, then down into place: sideways and vertical run on their own curves, which bends the path
    e.animate([{ translate: `${x0}px 0` }, { translate: `${x1}px 0` }], { ...o, easing: 'cubic-bezier(.45,0,.2,1)' });
    e.animate(
      [
        { transform: `translateY(${y0}px) scale(${s0})`, easing: 'cubic-bezier(.2,.7,.5,1)' },
        { transform: `translateY(${y0 - H * 0.07}px) scale(${s0 * 1.12})`, offset: 0.28, easing: 'cubic-bezier(.6,0,.25,1)' },
        { transform: `translateY(${y1}px) scale(${s1})` },
      ],
      o,
    );
    // phones have flat symbols in the dock: the coloured tile fades as the symbol takes over
    if (hpL() || !ada) e.animate([{ opacity: 1 }, { opacity: 1, offset: 0.72 }, { opacity: 0 }], o);
    if (!ada) return;
    const n = hpL() ? a.querySelector('.ik') : a;
    n.animate([{ opacity: 0 }, { opacity: 0, offset: hpL() ? 0.72 : 0.99 }, { opacity: 1 }], o);
    n.animate([{ scale: 1 }, { scale: '1.12 .9' }, { scale: 1 }], { duration: 340, delay: o.delay + o.duration, easing: 'cubic-bezier(.3,1.5,.45,1)' });
  });
  setTimeout(() => lapis.remove(), 7 * 28 + 720);
};
