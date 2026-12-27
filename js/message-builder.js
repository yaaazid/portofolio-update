/* Message builder: chips write the message until the visitor types their own */
const PSN = [
  [
    ['What do you need?', 'Butuh apa?'],
    [
      [
        ['A website', 'Website'],
        ['I need a website.', 'saya butuh website.'],
      ],
      [
        ['A mobile app', 'Aplikasi mobile'],
        ['I need a mobile app.', 'saya butuh aplikasi mobile.'],
      ],
      [
        ['A redesign', 'Desain ulang'],
        ['I have something that needs a redesign.', 'ada tampilan yang mau saya desain ulang.'],
      ],
      [
        ['A trainer', 'Pengajar'],
        ['I am looking for a web development trainer.', 'saya cari pengajar web development.'],
      ],
    ],
  ],
  [
    ['When?', 'Kapan?'],
    [
      [
        ['Soon', 'Secepatnya'],
        ['I would like to start as soon as possible.', 'Kalau bisa mulai secepatnya.'],
      ],
      [
        ['Next month', 'Bulan depan'],
        ['I would like to start next month.', 'Rencananya mulai bulan depan.'],
      ],
      [
        ['Flexible', 'Fleksibel'],
        ['The timing is flexible.', 'Waktunya fleksibel.'],
      ],
    ],
  ],
];
let pP = [-1, -1],
  pA = '';
const tP = () => {
  $('#pw').innerHTML = PSN.map(
    (g, a) =>
      `<span>${l(g[0])}</span><div role="group" aria-label="${l(g[0])}">${g[1].map((x, i) => `<button type="button" data-ps="${a},${i}" aria-pressed="${pP[a] === i}">${l(x[0])}</button>`).join('')}</div>`,
  ).join('');
};
const sus = () => {
  const q = pP.map((i, a) => (i < 0 ? '' : l(PSN[a][1][i][1]))).filter(Boolean);
  return q.length ? t('Hi Yazid, ', 'Halo Yazid, ') + q.join(' ') : '';
};
const drf = (v) => {
  try {
    v == null ? localStorage.removeItem('ydt-draft') : localStorage.setItem('ydt-draft', v);
  } catch {}
};
$('#pw').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const [a, i] = b.dataset.ps.split(',').map(Number),
    x = $('#tx'),
    auto = !x.value.trim() || x.value === pA;
  pP[a] = pP[a] === i ? -1 : i;
  tP();
  if (auto) x.value = pA = sus();
  else if (pP[a] === i) x.value = x.value.trimEnd() + ' ' + l(PSN[a][1][i][1]);
  drf(x.value);
};
$('#tx').oninput = (e) => drf(e.target.value);
try {
  $('#tx').value = localStorage.getItem('ydt-draft') || '';
} catch {}
