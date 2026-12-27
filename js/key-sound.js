/* Keyboard sound, off until the visitor asks for it */
let kAc = null,
  kSu = false;
const klik = (i) => {
  if (!kSu || !kAc) return;
  const s = kAc.currentTime,
    n = kAc.sampleRate * 0.05,
    b = kAc.createBuffer(1, n, kAc.sampleRate),
    d = b.getChannelData(0);
  for (let j = 0; j < n; j++) d[j] = (Math.random() * 2 - 1) * Math.exp(-j / (n * 0.12));
  const q = kAc.createBufferSource(),
    f = kAc.createBiquadFilter(),
    g = kAc.createGain(),
    o = kAc.createOscillator(),
    h = kAc.createGain();
  q.buffer = b;
  f.type = 'bandpass';
  f.frequency.value = 1500 + (i % 5) * 170;
  g.gain.value = 0.5;
  q.connect(f).connect(g).connect(kAc.destination);
  q.start(s);
  o.frequency.setValueAtTime(190 + (i % 4) * 14, s);
  o.frequency.exponentialRampToValueAtTime(80, s + 0.07);
  h.gain.setValueAtTime(0.16, s);
  h.gain.exponentialRampToValueAtTime(0.0001, s + 0.09);
  o.connect(h).connect(kAc.destination);
  o.start(s);
  o.stop(s + 0.1);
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
