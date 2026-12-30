/* The CV: a sheet with its pages to read, then Close or Download at the bottom.
   img/cv/ holds the pages of media/resume.pdf as pictures. When the PDF changes, redo those and the links below. */
// links on each page: address, then left, top, width and height in percent
const CVL = [
  [
    ['mailto:yazid234g@gmail.com', 62.7, 6.2, 15.9, 1.8],
    ['https://yazidtroya.my.id/', 62.7, 8.0, 11.2, 1.8],
    ['https://www.bpk.go.id/', 6.7, 30.0, 35.5, 1.2],
    ['https://psb.idn.sch.id/', 6.7, 38.5, 17.8, 1.2],
    ['https://www.cedargate.com/', 6.7, 46.9, 18.9, 1.2],
    ['https://www.atescape.id/', 6.7, 65.6, 9.6, 1.2],
    ['https://yaaazid.github.io/attendance-app/', 6.7, 72.5, 24.8, 1.2],
    ['https://yaaazid.github.io/News-App-Flutter/', 6.7, 79.6, 26.0, 1.2],
    ['https://yaaazid.github.io/lyric-visualizer/', 6.7, 86.6, 23.7, 1.2],
  ],
  [
    ['https://drive.google.com/file/d/1Sd7B8Q5qdqBb6_vBEgcL_sdb3RhQBK-g/view?usp=drive_link', 6.7, 17.5, 43.5, 1.2],
    ['https://www.dicoding.com/certificates/4EXG19VDDPRL', 6.7, 24.6, 34.2, 1.2],
    ['https://www.dicoding.com/certificates/53XE1WV9VZRN', 6.7, 28.5, 45.8, 1.2],
    ['https://www.dicoding.com/certificates/GRX5WLNVKZ0M', 6.7, 32.4, 42.7, 1.2],
    ['https://www.dicoding.com/certificates/GRX5J22GKX0M', 6.7, 36.3, 37.2, 1.2],
    ['https://www.dicoding.com/certificates/KEXL2L400ZG2', 6.7, 40.2, 39.1, 1.2],
    ['https://www.dicoding.com/certificates/JLX15DNVNZ72', 6.7, 44.1, 18.9, 1.2],
    ['https://www.dicoding.com/certificates/81P2O45YYZOY', 6.7, 47.9, 34.7, 1.2],
    ['https://www.dicoding.com/certificates/MRZM6K2LRPYQ', 6.7, 51.8, 35.3, 1.2],
    ['https://skilvul.com/courses/bootstrap-5-membuat-website-landing-page/student/cma26xbre00xj01nx0pbjafxb/', 6.7, 55.8, 17.6, 1.2],
    ['https://skilvul.com/courses/react-dasar/student/cma26xbre00xj01nx0pbjafxb/', 6.7, 59.7, 14.7, 1.2],
    ['https://www.credential.net/81f0e3c4-9ab7-4eb8-8e4c-160426d7400a#acc.ZpnKC7YR', 6.7, 63.5, 16.8, 1.2],
  ],
];
const rCv = () =>
    `<div id="cvh">${CVL.map(
      (q, i) =>
        `<div class="hal"><img src="img/cv/${i + 1}.webp" width="1700" height="2405" alt="${t(`Page ${i + 1} of my CV`, `Halaman ${i + 1} CV saya`)}">${q
          .map(
            ([u, x, y, w, h]) =>
              `<a href="${u}" target="_blank" rel="noopener" aria-label="${u.replace(/^(https?:..|mailto:)/, '')}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></a>`,
          )
          .join('')}</div>`,
    ).join('')}</div>`,
  bukaCv = () => {
    besar(false);
    lembar([0], 0, rCv, t('My CV', 'CV saya'));
  };
/** Zooms the pages in or out, keeping the tapped point (0..1 across and down) in view. */
const besar = (v, x = 0.5, y = null) => {
  const s = $('#shi'),
    y0 = y ?? (s.scrollTop + s.clientHeight / 2) / s.scrollHeight;
  s.classList.toggle('dkt', v);
  $('#shz').setAttribute('aria-pressed', v);
  s.scrollLeft = x * s.scrollWidth - s.clientWidth / 2;
  s.scrollTop = y0 * s.scrollHeight - s.clientHeight / 2;
};
$('#shz').onclick = () => besar(!$('#shi').classList.contains('dkt'));
$('#shi').addEventListener('click', (e) => {
  if (!e.target.closest('.hal') || e.target.closest('a')) return;
  const r = $('#cvh').getBoundingClientRect();
  besar(!$('#shi').classList.contains('dkt'), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
});
$('#shk button').onclick = () => tutupS();
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-cv]') || e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  bukaCv();
});
