/* Phones: certificates as passes you swipe, one at a time with room around it, instead of the crowded ring */
$('#cert .pin').insertAdjacentHTML('beforeend', '<div id="sfj"><ul id="sft"></ul><div id="sfn" role="group"></div></div>');
const sft = $('#sft');
let sfA = [],
  sfM = [],
  sfN = [],
  sfK = '',
  sfI = 0;
/** Writes the passes, again after a language change. */
const sfTeks = () => {
  sft.innerHTML = CERT.map(
    (c, i) =>
      `<li class="sf" style="--c:${c[4]}"><button type="button" data-ce="${i}"><span class="sfa"><span class="sfb"><b>${c[0]}</b><span>${i + 1}/${CERT.length}</span></span><i class="sfm"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${SEGEL}"/><circle cx="50" cy="50" r="31"/><path class="ctg" d="M37 51l9 9 18-20"/></svg></i><span class="sfg"></span></span><span class="sfx"><strong>${c[1]}</strong><span class="sfd"><span><small>${/^[\dA-Z]{8,}$/.test(c[2]) ? t('Certificate ID', 'Nomor sertifikat') : t('Result', 'Hasil')}</small>${c[2]}</span><span><small>${t('Date', 'Tanggal')}</small>${sah(c[3])}</span></span></span></button></li>`,
  ).join('');
  $('#sfn').setAttribute('aria-label', t('Certificates', 'Sertifikat'));
  $('#sfn').innerHTML = CERT.map((c, i) => `<button type="button" data-w="${i}" aria-label="${c[1]}"><i style="--c:${c[4]}"></i></button>`).join('');
  sfA = [...sft.children];
  sfM = $$('#sft .sfm');
  sfN = $$('#sfn button');
  sfK = '';
};
// a wax seal outline: 16 soft teeth
const SEGEL =
  Array.from({ length: 97 }, (_, i) => {
    const a = (i / 96) * PI * 2,
      r = 43 + Math.cos(a * 16) * 2.6;
    return (i ? 'L' : 'M') + (50 + Math.cos(a) * r).toFixed(1) + ' ' + (50 + Math.sin(a) * r).toFixed(1);
  }).join('') + 'Z';
$('#sfn').onclick = (e) => {
  const b = e.target.closest('[data-w]'),
    c = b && sfA[+b.dataset.w];
  if (c) sft.scrollTo({ left: c.offsetLeft - (sft.clientWidth - c.offsetWidth) / 2, behavior: calm ? 'instant' : 'smooth' });
};
sft.addEventListener('scroll', () => segar(), { passive: true });
/** Per frame: the seal turns with the swipe, a gleam crosses the pass, the colour bar follows. */
const sfF = () => {
  if ($('#cert').classList.contains('dft') || Y < box.cert[0] - H * 1.1 || Y > box.cert[0] + box.cert[1]) return;
  const u = cl(sft.scrollLeft / (sfA[1].offsetLeft - sfA[0].offsetLeft), 0, CERT.length - 1),
    m = calm ? 1 : ss(box.cert[0] - H * 0.7, box.cert[0] - H * 0.05, Y),
    k = u.toFixed(3) + m.toFixed(3) + W;
  if (k === sfK) return;
  sfK = k;
  const i = Math.round(u);
  if (i !== sfI) {
    sfI = i;
    if (sec == 'cert') getar(6);
  }
  sfA.forEach((e, n) => {
    const d = n - u;
    if (!calm && Math.abs(d) < 1.8) {
      sfM[n].style.transform = `rotate(${(d * 95 + (1 - m) * 120).toFixed(1)}deg) scale(${(1 - Math.min(1, Math.abs(d)) * 0.25 - (1 - m) * 0.3).toFixed(3)})`;
      e.style.setProperty('--kl', (50 + d * 110).toFixed(1) + '%');
    }
    const z = Math.max(0, 1 - Math.abs(d));
    sfN[n].firstElementChild.style.cssText = `--c:${CERT[n][4]};height:${(7 + z * 17).toFixed(1)}px;opacity:${(0.5 + z * 0.5).toFixed(2)}`;
    n == i ? sfN[n].setAttribute('aria-current', 'true') : sfN[n].removeAttribute('aria-current');
  });
};
