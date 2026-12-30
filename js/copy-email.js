/* Copy email, and the short line that confirms a copy when nothing else on the screen does */
document.body.insertAdjacentHTML('beforeend', '<div id="kbr" role="status"></div>');
const kabar = (a) => {
  const e = $('#kbr');
  e.textContent = a;
  e.classList.add('ada');
  clearTimeout(e._t);
  e._t = setTimeout(() => e.classList.remove('ada'), 1900);
};
const salin = async () => {
  const s = $('#sl'),
    r = s.getBoundingClientRect();
  try {
    await navigator.clipboard.writeText(MAIL);
    // asked from search or the settings: the button that says "Copied" is out of sight
    if (sp.open || r.bottom < 0 || r.top > H) kabar(t('Email copied', 'Email disalin'));
    const b = s.lastElementChild;
    b.textContent = t('Copied', 'Disalin');
    clearTimeout(b._t);
    b._t = setTimeout(() => (b.textContent = t('Copy', 'Salin')), 1950);
  } catch {
    const g = document.createRange();
    g.selectNodeContents(s.firstElementChild);
    getSelection().removeAllRanges();
    getSelection().addRange(g);
    kabar(t('Press Ctrl C to copy', 'Tekan Ctrl C buat salin'));
  }
};
