/* Theme change spreads from where the visitor clicked */
let pX = innerWidth / 2,
  pY = innerHeight / 2;
addEventListener('pointerdown', (e) => ((pX = e.clientX), (pY = e.clientY)), { capture: true, passive: true });
const sebar = (f) => {
  const snap = () => {
    f();
    col = null;
    bgS = '';
    segar();
    frame(t0 + 16, 1);
  };
  if (!document.startViewTransition || calm || document.hidden || !t0) return snap();
  const r = Math.hypot(Math.max(pX, W - pX), Math.max(pY, H - pY));
  document
    .startViewTransition(snap)
    .ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${pX}px ${pY}px)`, `circle(${r}px at ${pX}px ${pY}px)`] },
        { duration: 650, easing: 'cubic-bezier(.4,0,.1,1)', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => {});
};
