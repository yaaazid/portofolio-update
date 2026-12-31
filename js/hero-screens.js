/* Floating project screens in the hero: x, y (percent of the screen), width, tilt, depth. Laptop, then phone and upright tablet, then a phone on its side, then the almost square ones. */
// a phone held sideways: very little height, so the dock moves to the left edge
const miring = () => H <= 500 && W > 560;
/* Sets follow that order. */
const APG = [
  [
    [0.8, 9, 'min(20vw,400px)', -8, 1, 'escape'],
    [78.6, 9, 'min(20vw,400px)', 7, 0.8, 'fajar'],
    [1.5, 55, 'min(21.5vw,430px)', 6, 0.65, 'teduh'],
    [77, 46, 'min(21.5vw,430px)', -6, 1.1, 'bidik'], // leaves the corner to the small planet,
  ],
  [
    [31, 8.8, 'min(38vw,20vh)', -4, 0.7, 'escape'],
    [-5, 74, '36vw', -9, 0.8, 'fajar'],
    [31, 69.5, '38vw', 0, 1.1, 'teduh'],
    [69, 74, '36vw', 9, 0.8, 'bidik'],
  ],
  [
    [9, 9, '21vw', -8, 1, 'escape'],
    [79, 17, '20vw', 7, 0.8, 'fajar'],
    [8, 60, '20vw', 6, 0.65, 'teduh'],
    [78, 58, '21vw', -6, 1.1, 'bidik'],
  ],
  // upright but almost square: a 4:3 tablet, then an unfolded phone
  [
    [36.5, 8.8, 'min(27vw,21vh)', -4, 0.7, 'escape'],
    [-5, 74, '36vw', -9, 0.8, 'fajar'],
    [31, 69.5, '38vw', 0, 1.1, 'teduh'],
    [69, 74, '36vw', 9, 0.8, 'bidik'],
  ],
  [
    [36.5, 8.8, 'min(27vw,20vh)', -4, 0.7, 'escape'],
    [-3, 81, '32vw', -9, 0.8, 'fajar'],
    [34, 77, '32vw', 0, 1.1, 'teduh'],
    [71, 81, '32vw', 9, 0.8, 'bidik'],
  ],
];
/** On phones these turn into an iPhone. Escape stays a wide iPad there, because it sits above the headline. */
const hpnya = (k) => k != 'escape' && WORK[kary(k)].m;
$('#apung').innerHTML = APG[0]
  .map(
    (a) =>
      `<button type="button" class="mly${hpnya(a[5]) ? ' ada' : ''}" data-pj="${kary(a[5])}" aria-label="${WORK[kary(a[5])].n}"><i class="pbk"></i><i class="pad"><img src="img/t/${a[5]}.webp" alt=""${hpnya(a[5]) ? ' loading="lazy"' : ''}></i>${hpnya(a[5]) ? ipon(WORK[kary(a[5])], 'hro') : ''}<span>${WORK[kary(a[5])].n}</span></button>`,
  )
  .join('');
const mly = $$('.mly');
let mlyP = -1;
const pasM = () => {
  const m = miring() ? 2 : W <= 760 || W < H ? (W / H < 0.7 ? 1 : W <= 760 ? 4 : 3) : 0;
  mly.forEach((e, i) => {
    const a = APG[m][i];
    e.style.setProperty('--x', a[0] + '%');
    e.style.setProperty('--y', a[1] + '%');
    e.style.setProperty('--w', a[2]);
    e._a = a;
    if (mlyP < 0 && !calm)
      e.animate(
        [
          { opacity: 0, translate: `${(45 - a[0]) * 0.35}vw ${(40 - a[1]) * 0.4}vh`, scale: 0.3 },
          { opacity: 1, offset: 0.3 },
          { opacity: 1, translate: '0 0', scale: 1 },
        ],
        { duration: 1100, delay: 520 + i * 90, fill: 'backwards', easing: 'cubic-bezier(.2,1.1,.3,1)' },
      );
  });
  mlyP = m;
};
const apung = (p) =>
  mly.forEach((e, i) => {
    const a = e._a;
    if (!a) return;
    const k = calm ? 0 : ss(0, 0.75, p),
      ki = a[0] < 25 ? -1 : a[0] > 45 ? 1 : 0,
      b = calm || S.fx != 'full' ? 0 : Math.sin(clk * 0.8 + i * 1.7) * 7; // they only float on Full, otherwise they rest in the middle
    e.style.transform = `translate3d(${-mx * 26 * a[4] + ki * k * W * 0.22}px,${-my * 18 * a[4] + b - k * H * (0.1 + a[4] * 0.2)}px,${k * 420 * a[4]}px) rotateZ(${a[3] * (1 + k)}deg) rotateY(${mx * 9 - ki * 14}deg) rotateX(${-my * 7}deg)`;
    const o = 1 - ss(0.3, 0.8, p);
    e.style.setProperty('--op', o);
    e.style.opacity = W <= 760 && e.classList.contains('ada') ? o : '';
    e.style.visibility = p > 0.8 ? 'hidden' : '';
  });
