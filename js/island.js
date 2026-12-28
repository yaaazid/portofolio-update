/* Dynamic Island and copy email */
const isl = $('#isl');
let notT = 0;
const lebar = () => {
    isl.style.width =
      (isl.classList.contains('fid')
        ? 132
        : isl.classList.contains('buka')
          ? Math.min(360, W - 24)
          : Math.max(130, $('#isl .kcl').offsetWidth)) + 'px';
  },
  tulis = (a, b) => {
    const k = a + '|' + b;
    if (isl._s === k) return;
    const ub = isl._a !== a;
    isl._s = k;
    isl._a = a;
    $('#it').textContent = a;
    $('#ip').textContent = b;
    if (ub) muncul(['#it'], 0, 9);
    lebar();
  },
  kabar = (a, b = '') => {
    notT = performance.now() + 1900;
    tulis(a, b);
    if (!calm)
      isl.animate([{ scale: '1' }, { scale: '1.07 .96' }, { scale: '1' }], {
        duration: 420,
        easing: 'cubic-bezier(.3,1.5,.45,1)',
      });
    setTimeout(segar, 1950);
  },
  islB = (v) => {
    isl.classList.toggle('buka', v);
    $('#isl .kcl').setAttribute('aria-expanded', v);
    lebar();
  };
$('#isl .kcl').onclick = () => islB(true);
$('#itu').onclick = () => islB(false);
const salin = async () => {
  try {
    await navigator.clipboard.writeText(MAIL);
    wajah(t('Email copied', 'Email disalin'));
  } catch {
    const r = document.createRange(),
      e = $('#sl span');
    r.selectNodeContents(e);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    kabar(t('Press Ctrl C to copy', 'Tekan Ctrl C buat salin'));
  }
};
