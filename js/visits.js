/* Counts visits and the clicks that matter (Umami, no cookies). Without an id nothing is loaded and nothing is sent.
   Only the name of what was clicked goes out, never anything a visitor types. */
const UKUR = {
  id: '02224373-838e-47ba-a211-5c6271dfc994', // Website ID from umami.is, meant to be public
  src: 'https://cloud.umami.is/script.js',
  host: 'yazidtroya.my.id',
};
if (UKUR.id && location.hostname.replace(/^www\./, '') == UKUR.host) {
  const nunggu = [],
    catat = (n, d) => (window.umami ? window.umami.track(n, d) : nunggu.length < 20 && nunggu.push([n, d])),
    rapi = (u) => u.replace(/[?#].*/, '').replace(/\/$/, '').toLowerCase(),
    punya = {};
  APPS.forEach((a) => (punya[rapi(a[5] || '')] = a[0]));
  WORK.forEach((w) => w.l.forEach((x) => (punya[rapi(x[1])] = w.n)));
  addEventListener(
    'click',
    (e) => {
      const q = (s) => e.target.closest?.(s),
        p = q('[data-pj]'),
        j = q('.jdl'),
        a = q('a[href]');
      if (p || j) return catat('project-look', { project: WORK[p ? p.dataset.pj : j.dataset.i]?.n });
      if (q('a[download]')) return catat('cv-download');
      if (q('[data-cv]')) return catat('cv-view');
      if (q('#kwa') || /wa\.me/.test(a?.href)) return catat('contact', { via: 'whatsapp' });
      if (q('#kem') || a?.protocol == 'mailto:') return catat('contact', { via: 'email' });
      if (q('#sl')) return catat('contact', { via: 'copy-email' });
      if (!a) return;
      if (/^\/world\//.test(a.pathname) && a.host == location.host) return catat('wander-world');
      const n = punya[rapi(a.href)];
      if (n) return catat('project-open', { project: n, page: /github\.com$/.test(a.hostname) ? 'code' : 'site' });
      if (/^http/.test(a.protocol) && a.host != location.host) catat('link', { to: a.hostname.replace(/^www\./, '') });
    },
    { capture: true, passive: true },
  );
  // fetched once the page has opened and the browser has nothing better to do
  const mulaiU = () => {
    const s = document.createElement('script');
    s.src = UKUR.src;
    s.async = true;
    s.dataset.websiteId = UKUR.id;
    s.dataset.domains = `${UKUR.host},www.${UKUR.host}`;
    s.dataset.doNotTrack = 'true';
    s.dataset.excludeHash = 'true'; // moving between sections is not a new visit
    s.onload = () => nunggu.splice(0).forEach((x) => catat(...x));
    document.head.append(s);
  };
  const nanti = () => setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(mulaiU, { timeout: 4000 }) : mulaiU()), 2500);
  document.readyState == 'complete' ? nanti() : addEventListener('load', nanti);
}
