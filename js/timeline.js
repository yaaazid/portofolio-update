/* Timeline: rows of [label, colour, start, end, action, list item]. Months count from Sep 2024 = 0. */
const G0 = 2024 * 12 + 8,
  GN = 28,
  bln = (y, m) => y * 12 + m - 1 - G0,
  GNT = [
    [[['Student at IDN Boarding School', 'Siswa IDN Boarding School'], '#565a68', 0, GN, () => ke(yS('exp')), 4, 'awal']],
    [
      [
        ['IT Trainer', 'IT Trainer'],
        '#1f9d5b',
        bln(2024, 9),
        bln(2025, 6),
        () => ke(yS('teach')),
        3,
        '',
        [bln(2024, 9), bln(2024, 11), bln(2025, 2), bln(2025, 5)],
      ],
      [['IT Intern, BPK RI', 'Magang IT, BPK RI'], '#2f7cf6', bln(2026, 7), bln(2026, 12), () => lembar(CERT, 0, rCe), 0, 'kr2'],
    ],
    [
      [['21 stops', '21 persinggahan'], '#1797c4', bln(2025, 7), bln(2026, 5), () => ke(yS('journey')), 2],
      [['MAPEL', 'MAPEL'], '#1f6f96', bln(2026, 11), bln(2026, 12), () => lembar(WORK, kary('mapel'), rPj), -1, 'kr2'],
    ],
    [
      [['Escape', 'Escape'], '#c11d2c', bln(2026, 1), bln(2026, 2), () => lembar(WORK, kary('escape'), rPj), -1, 'lr'],
      [['9 projects', '9 proyek'], '#e8492c', bln(2026, 12), bln(2027, 1), () => ke(yS('work')), -1, 'kr2'],
    ],
  ];
const tG = () => {
  const p = (v) => (v / GN) * 100 + '%',
    n = new Date(),
    kini = n.getFullYear() * 12 + n.getMonth() + (n.getDate() - 1) / 31 - G0;
  let i = 0;
  $('#gnt').innerHTML = `<div class="sb">${[
    [0, '2024'],
    [bln(2025, 1), '2025'],
    [bln(2026, 1), '2026'],
  ]
    .map((a) => `<span style="--l:${p(a[0])}">${a[1]}</span>`)
    .join('')}</div><div class="br2" style="--q:${p(4)};--o:0">${GNT.map(
    (r, y) =>
      `<div class="bs">${r
        .map(
          (b, x) =>
            `<button type="button" class="bl ${b[6] || ''}" data-gn="${y},${x}" style="--c:${b[1]};--l:${p(b[2])};--n:${p(b[3] - b[2])};--i:${i++}"><span>${l(b[0])}</span>${(b[7] || []).map((d) => `<i style="--t:${((d + 0.5 - b[2]) / (b[3] - b[2])) * 100}%"></i>`).join('')}</button>`,
        )
        .join('')}</div>`,
  ).join('')}${kini >= 0 && kini <= GN ? `<i class="kn" style="--l:${p(kini)}"></i>` : ''}</div>`;
  $$('#gnt .bl').forEach((e) => {
    const [y, x] = e.dataset.gn.split(',').map(Number),
      b = GNT[y][x],
      s = (v) => {
        $('#exp').classList.toggle('pilih', v && b[5] >= 0);
        [...$('#exl').children, ...$('#edl').children][b[5]]?.classList.toggle('on', v); // numbers go through EXP, then EDU
      };
    e.onclick = () => b[4]();
    e.onpointerenter = (q) => q.pointerType != 'touch' && s(true);
    e.onpointerleave = () => s(false);
  });
};
