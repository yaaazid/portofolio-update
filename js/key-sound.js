/* A soft glass note for each tool, off until the visitor asks for it. `kuat` is the loudness: a tap, or a small bump */
let kAc = null,
  kSu = false;
const NADA = [523, 587, 659, 784, 880, 1047, 1175, 1319, 698, 988, 440, 1568];
const klik = (i, kuat = 0.5) => {
  if (!kSu || !kAc) return;
  const s = kAc.currentTime;
  [
    [1, 0.3, 0.55],
    [2.76, 0.09, 0.22],
    [5.4, 0.04, 0.09],
  ].forEach(([f, g, d]) => {
    const o = kAc.createOscillator(),
      v = kAc.createGain();
    o.frequency.value = NADA[i] * f;
    v.gain.setValueAtTime(g * kuat, s);
    v.gain.exponentialRampToValueAtTime(0.0001, s + d);
    o.connect(v).connect(kAc.destination);
    o.start(s);
    o.stop(s + d);
  });
};
$('#ksu').onclick = () => {
  try {
    kAc ??= new (window.AudioContext || webkitAudioContext)();
    kAc.resume();
    kSu = !kSu;
    $('#ksu').setAttribute('aria-pressed', kSu);
    klik(1);
  } catch {}
};
