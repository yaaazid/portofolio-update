/* All content: projects, apps, schools, tools, route, experience, certificates. Text is [english, indonesian]. Edit here. */
const GH = 'https://github.com/yaaazid/',
  PG = 'https://yaaazid.github.io/',
  MAIL = 'yazid234g@gmail.com',
  WA = 'https://wa.me/6285777610056';
const WORK = [
  {
    n: 'Escape Event Website',
    t: ['Website, Jan 2026', 'Website, Jan 2026'],
    d: [
      'A full-stack platform for an Islamic podcast series and its live events. Visitors check event details, buy tickets and shop merchandise.',
      'Platform full-stack untuk serial podcast Islami dan acara live-nya. Pengunjung bisa cek detail acara, beli tiket, dan belanja merchandise.',
    ],
    s: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    i: 'escape',
    l: [
      [['Visit site', 'Buka situs'], 'https://www.atescape.id/'],
      [['Case page', 'Studi kasus'], PG + 'work/escape/'],
    ],
    p: ['#4a0a12', '#c11d2c', '#2ec7b4', '#12040a'],
  },
  {
    n: 'Lembah Fajar School',
    t: ['Web design, self-made, Dec 2026', 'Desain web, buatan sendiri, Des 2026'],
    d: [
      'A concept site for a fictional boarding school. The 3D campus runs like a clock: scroll through one school day, walk into eight rooms, and play a card for every subject.',
      'Konsep web untuk sekolah berasrama fiktif. Kampus 3D-nya berjalan seperti jam: gulir satu hari penuh, masuk ke delapan ruang, dan mainkan kartu tiap pelajaran.',
    ],
    s: ['HTML', 'CSS', 'JavaScript', 'three.js'],
    i: 'fajar',
    l: [
      [['Open it', 'Buka'], PG + 'Fajar-Boarding-School-Profile/'],
      [['Code', 'Kode'], GH + 'Fajar-Boarding-School-Profile'],
    ],
    p: ['#0a1a78', '#1b3bd1', '#ffc93c', '#081048'],
  },
  {
    n: 'Bidik',
    t: ['Web design, self-made, Dec 2026', 'Desain web, buatan sendiri, Des 2026'],
    d: [
      'A photography site where the page is the camera. Take a 3D camera apart, set aperture, shutter and ISO, move the focus inside photos, then develop your own.',
      'Web fotografi yang halamannya jadi kamera. Bongkar kamera 3D, atur bukaan, rana, dan ISO, pindahkan fokus di dalam foto, lalu cuci fotomu sendiri.',
    ],
    s: ['HTML', 'CSS', 'JavaScript', 'WebGL', 'three.js'],
    i: 'bidik',
    l: [
      [['Open it', 'Buka'], PG + 'Bidik/'],
      [['Code', 'Kode'], GH + 'Bidik'],
    ],
    p: ['#121c2c', '#37607f', '#f2b488', '#070c15'],
  },
  {
    n: 'MAPEL Web Design',
    t: ['Web design, Nov 2026', 'Desain web, Nov 2026'],
    d: [
      'An old internal interface redesigned to be easier on the eyes for the coworkers who use it every day. Private data in the screenshot is hidden.',
      'Tampilan internal lama yang didesain ulang supaya lebih nyaman untuk rekan kerja yang memakainya tiap hari. Data pribadi di gambar disamarkan.',
    ],
    s: ['Figma', 'HTML', 'CSS'],
    i: 'mapel',
    l: [[['Case page', 'Studi kasus'], PG + 'work/mapel/']],
    p: ['#0b2f45', '#1f6f96', '#a5dcf0', '#061722'],
  },
  {
    n: 'Lyric Visualizer',
    t: ['Side project, Dec 2026', 'Proyek pribadi, Des 2026'],
    d: [
      'Play a song on Spotify and the screen shows its lyrics word by word, in sync, with eleven animated designs to choose from.',
      'Putar lagu di Spotify dan liriknya muncul kata per kata, sinkron, dengan sebelas desain animasi.',
    ],
    s: ['JavaScript', 'Spotify Web API'],
    i: 'lyric',
    l: [
      [['Open it', 'Buka'], PG + 'lyric-visualizer/'],
      [['Code', 'Kode'], GH + 'lyric-visualizer'],
    ],
    p: ['#1a1496', '#3f38e8', '#d7f03a', '#0a0838'],
  },
];
const IK = {
    rumah: 'M4 11l8-7 8 7v9h-5v-6H9v6H4Z',
    koper: 'M3 8h18v12H3ZM8 8V5h8v3M3 13h18',
    topi: 'M2 9l10-5 10 5-10 5ZM6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6',
    orang: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4 21c0-5 3.500-7 8-7s8 2 8 7',
    bumi: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    medali: 'M12 3a6 6 0 1 0 0 12a6 6 0 1 0 0-12M8.500 14L7 22l5-3 5 3-1.500-8',
    surat: 'M3 6h18v13H3ZM3 7l9 7 9-7',
    tiket: 'M3 7h18v3.500a1.700 1.700 0 0 0 0 3.500V17H3v-3a1.700 1.700 0 0 0 0-3.500ZM14 7v2M14 11v2M14 15v2',
    kisi: 'M4 4h7v7H4ZM13 4h7v4h-7ZM13 11h7v9h-7ZM4 14h7v6H4Z',
    nada: 'M9 18V6l11-2v12M9 18a3 3 0 1 1-3-3a3 3 0 0 1 3 3M20 16a3 3 0 1 1-3-3a3 3 0 0 1 3 3',
    papan: 'M6 5h12v16H6ZM9 3h6v4H9ZM9 12h6M9 16h4',
    kalender: 'M4 6h16v14H4ZM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4',
    koran: 'M4 5h13v14H6a2 2 0 0 1-2-2ZM17 9h3v8a2 2 0 0 1-3 2M7 9h7M7 13h7M7 16h4',
    centang: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M8 12.500l3 3 5-6',
    buku: 'M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2c2-2 5-2 9-2V4c-4 0-7 0-9 2ZM12 6v14',
    foto: 'M4 5h16v14H4ZM4 16l5-5 4 4 3-3 4 4M15 9h.01',
    main: 'M7 4l13 8-13 8Z',
    kamera: 'M3 8h4l2-3h6l2 3h4v11H3ZM12 9.500a3.500 3.500 0 1 0 0 7a3.500 3.500 0 1 0 0-7',
    salin: 'M8 8h12v12H8ZM16 8V4H4v12h4',
    term: 'M5 7l5 5-5 5M12 18h7',
    ulang: 'M4 12a8 8 0 1 0 3-6.200M4 4v5h5',
    jeda: 'M8 5v14M16 5v14',
  },
  ik = (k) => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[k]}"/></svg>`;
const APPS = [
  ['Escape', 'web', 'tiket', '#c11d2c', ['Podcast events and tickets', 'Acara podcast dan tiket'], 'https://www.atescape.id/'],
  [
    'Lembah Fajar',
    'web',
    'topi',
    '#1b3bd1',
    ['A boarding school as a 3D clock', 'Sekolah berasrama dalam jam 3D'],
    PG + 'Fajar-Boarding-School-Profile/',
  ],
  [
    'Bidik',
    'web',
    'kamera',
    '#e8492c',
    ['A photography site you can shoot with', 'Web fotografi yang bisa memotret'],
    PG + 'Bidik/',
  ],
  ['MAPEL', 'web', 'kisi', '#1f6f96', ['Internal interface redesign', 'Desain ulang aplikasi internal'], PG + 'work/mapel/'],
  [
    'Lyric Visualizer',
    'web',
    'nada',
    '#3f38e8',
    ['Spotify lyrics, word by word', 'Lirik Spotify kata per kata'],
    PG + 'lyric-visualizer/',
  ],
  [
    'Schedule Generator',
    'mobile',
    'kalender',
    '#d8453c',
    ['Task list to plan, with AI', 'Dari daftar tugas ke jadwal, pakai AI'],
    GH + 'Schedule-Generator-WithGemini',
  ],
  [
    'News App',
    'mobile',
    'koran',
    '#3a3f4c',
    ['New York Times by category', 'New York Times per kategori'],
    GH + 'News-App-Flutter',
  ],
  ['Hadirin', 'mobile', 'centang', '#178a5a', ['Attendance with Firebase', 'Absensi dengan Firebase'], GH + 'attendance-app'],
  [
    'Quran App',
    'mobile',
    'buku',
    '#0f7d7a',
    ['A Quran reader for mobile', 'Aplikasi baca Quran di ponsel'],
    GH + 'Quran-App-Flutter',
  ],
];
// Set to true to show the classroom photos again (Teaching, the SMAN 8 sheet and the photo gallery)
const CLASS_PHOTOS = false;
const TEACH = [
  {
    n: 'SMKN 26 Jakarta',
    i: 'smkn26',
    c: '#1a78ad',
    w: ['Sep 2024', 'Sep 2024'],
    h: 4,
    s: 60,
    d: [
      'A four-day intensive web development program for vocational students: core fundamentals and guided practice in building responsive interfaces.',
      'Program intensif web development empat hari untuk siswa SMK: dasar-dasar web dan praktik membuat tampilan responsif.',
    ],
  },
  {
    n: 'SMA Al Anwar Bina Mulia',
    i: 'alanwar',
    c: '#0f7f3f',
    w: ['Nov 2024', 'Nov 2024'],
    h: 3,
    s: 40,
    d: [
      'A three-day training for high school students, introducing essential web technologies through hands-on responsive layouts.',
      'Pelatihan tiga hari untuk siswa SMA, mengenalkan teknologi web lewat praktik membuat layout responsif.',
    ],
  },
  {
    n: 'SMKN 10 Jakarta',
    i: 'smkn10',
    c: '#b3323c',
    w: ['Feb 2025', 'Feb 2025'],
    h: 2,
    s: 50,
    d: [
      'A two-day training for vocational students on core web principles, taught through hands-on responsive UI activities.',
      'Pelatihan dua hari untuk siswa SMK tentang prinsip dasar web lewat praktik UI responsif.',
    ],
  },
  {
    n: 'Qurrota A’yun Boarding School',
    i: 'qurrota',
    c: '#2347b8',
    w: ['Feb 2025', 'Feb 2025'],
    h: 3,
    s: 80,
    d: [
      'A three-day intensive for vocational students, building responsive projects with HTML, CSS and JavaScript.',
      'Pelatihan intensif tiga hari untuk siswa SMK, membuat proyek responsif dengan HTML, CSS, dan JavaScript.',
    ],
  },
  {
    n: 'SMAN 8 Jakarta',
    i: 'sman8',
    c: '#23262f',
    w: ['May 2025', 'Mei 2025'],
    h: 5,
    s: 120,
    f: ['sman8-3', 'sman8-1', 'sman8-2'],
    d: [
      'A five-day intensive web development course for high school students, from the fundamentals to building responsive interfaces.',
      'Kelas intensif web development lima hari untuk siswa SMA, dari dasar sampai membuat tampilan responsif.',
    ],
  },
];
const KEYS = [
  [
    'Laravel',
    '#ff5a4a',
    'web',
    [
      'My default when a project needs accounts, an admin side and a real database.',
      'Pilihan utama kalau proyek butuh akun, halaman admin, dan database.',
    ],
  ],
  [
    'React',
    '#38bdf0',
    'web',
    [
      'Interfaces built from small parts. The Escape site runs on it.',
      'Tampilan dari bagian-bagian kecil. Situs Escape memakainya.',
    ],
  ],
  ['Next.js', '#8b95ad', 'web', ['Used for the Escape event platform.', 'Dipakai untuk platform Escape.']],
  ['PHP', '#7d86e0', 'web', ['The language under my Laravel work.', 'Bahasa di balik proyek Laravel saya.']],
  [
    'JavaScript',
    '#f5c61e',
    'web',
    ['Plain, without a framework, in the Lyric Visualizer.', 'Tanpa framework, di Lyric Visualizer.'],
  ],
  [
    'Tailwind',
    '#2fc4c9',
    'web',
    [
      'How I style React and Next.js projects quickly and consistently.',
      'Untuk styling React dan Next.js dengan cepat dan konsisten.',
    ],
  ],
  [
    'Bootstrap',
    '#8a4be0',
    'web',
    ['For Laravel pages that need a solid grid fast.', 'Untuk halaman Laravel yang butuh grid rapi dengan cepat.'],
  ],
  ['MySQL', '#3f86b8', 'data', ['Where the Laravel apps keep their records.', 'Tempat aplikasi Laravel menyimpan data.']],
  [
    'Flutter',
    '#3aa5f5',
    'mobile',
    [
      'One codebase for Android and iOS. News App, Hadirin and Schedule Generator.',
      'Satu kode untuk Android dan iOS. News App, Hadirin, dan Schedule Generator.',
    ],
  ],
  [
    'Dart',
    '#1f9c9c',
    'mobile',
    ['The language behind every Flutter app I write.', 'Bahasa di balik semua aplikasi Flutter saya.'],
  ],
  ['Firebase', '#ff9d2e', 'data', ['Backend for the Hadirin attendance app.', 'Backend aplikasi absensi Hadirin.']],
  ['Node.js', '#5fb04f', 'data', ['APIs and tooling in JavaScript.', 'API dan tooling dengan JavaScript.']],
];
const TRIP = [
  ['Bekasi', 106.99, -6.24, '', '', 'home'],
  ['Malaysia', 101.7, 3.1, 'malaysia', 'my', 'plane'],
  ['China', 104, 35, '', 'cn', 'plane'],
  ['Egypt', 30.5, 28.5, 'egypt', 'eg', 'plane'],
  ['Morocco', -6.5, 32, 'morocco', 'ma', 'plane'],
  ['Netherlands', 5, 52.2, 'netherlands', 'nl', 'plane'],
  ['Belgium', 4.6, 50.6, 'belgium', 'be', 'bus'],
  ['Germany', 10.4, 51, 'germany', 'de', 'bus'],
  ['Czech Republic', 15.5, 49.8, 'czech-republic', 'cz', 'bus'],
  ['Austria', 14.5, 47.5, 'austria', 'at', 'bus'],
  ['Slovakia', 19.5, 48.7, 'slovakia', 'sk', 'bus'],
  ['Hungary', 19.3, 47.2, 'hungary', 'hu', 'bus'],
  ['Serbia', 20.8, 44, 'serbia', 'rs', 'bus'],
  ['Bulgaria', 25, 42.7, 'bulgaria', 'bg', 'bus'],
  ['Turkey', 34, 39, 'turkey', 'tr', 'bus'],
  ['Saudi Arabia', 44, 24, 'saudi-arabia', 'sa', 'plane'],
  ['Nepal', 84, 28.3, 'nepal', 'np', 'plane'],
  ['Thailand', 101, 15.5, 'thailand', 'th', 'plane'],
  ['Laos', 103.8, 18.5, 'laos', 'la', 'train'],
  ['Vietnam', 106.2, 16.5, '', 'vn', 'bus'],
  ['Hong Kong', 114.2, 22.3, '', 'hk', 'plane'],
  ['Macau', 113.5, 22.1, '', 'mo', 'plane'],
];
const NEG = {
    China: 'Tiongkok',
    Egypt: 'Mesir',
    Morocco: 'Maroko',
    Netherlands: 'Belanda',
    Belgium: 'Belgia',
    Germany: 'Jerman',
    'Czech Republic': 'Ceko',
    Slovakia: 'Slovakia',
    Hungary: 'Hungaria',
    Turkey: 'Turki',
    'Saudi Arabia': 'Arab Saudi',
    'Hong Kong': 'Hong Kong',
    Macau: 'Makau',
  },
  NAIK = { plane: 'pesawat', bus: 'bus', train: 'kereta' };
const EXP = [
  [
    ['Jul to Nov 2026', 'Jul sampai Nov 2026'],
    ['IT Intern, BPK RI', 'Magang IT, BPK RI'],
    [
      'Four months at the Information Technology Bureau of the Audit Board of the Republic of Indonesia. Final score 92.3 out of 100.',
      'Empat bulan di Biro Teknologi Informasi BPK RI. Nilai akhir 92,3 dari 100.',
    ],
  ],
  [
    ['Jan 2026', 'Jan 2026'],
    'Cedar Gate Technologies',
    [
      'Industry visit in Nepal, to see how a global IT business runs and how healthcare software is made.',
      'Kunjungan industri di Nepal, melihat cara perusahaan IT global bekerja dan software kesehatan dibuat.',
    ],
  ],
  [
    ['Jul 2025 to Apr 2026', 'Jul 2025 sampai Apr 2026'],
    'IDN Backpacker School',
    [
      'Ten months on the road with a group. That is the globe you just scrolled through.',
      'Sepuluh bulan perjalanan bersama rombongan. Itu globe yang barusan kamu lewati.',
    ],
  ],
  [
    ['Sep 2024 to May 2025', 'Sep 2024 sampai Mei 2025'],
    ['IT Trainer, five schools', 'IT Trainer, lima sekolah'],
    [
      'Web development training for more than 350 students around Jakarta.',
      'Pelatihan web development untuk lebih dari 350 siswa di sekitar Jakarta.',
    ],
  ],
  [
    ['Since 2024', 'Sejak 2024'],
    ['Software engineering student', 'Siswa Software Engineering'],
    [
      'Vocational program in web and application development at IDN Boarding School.',
      'Program kejuruan pengembangan web dan aplikasi di IDN Boarding School.',
    ],
  ],
];
const CERT = [
  ['BPK RI', 'Industrial Internship', 'Grade A, 92.3 / 100', 'Jul 2026', '#5b86ff'],
  ['Dicoding', 'Data Processing Fundamentals', '4EXG19VDDPRL', 'Valid to Mar 2029', '#38bdf0'],
  ['Dicoding', 'Data Science with Microsoft Fabric', '53XE1WV9VZRN', 'Valid to Feb 2029', '#2fc4a0'],
  ['Dicoding', 'AI Gen Applications with Microsoft Azure', 'GRX5WLNVKZ0M', 'Valid to Feb 2029', '#5b86ff'],
  ['Dicoding', 'Getting Started with Python', 'GRX5J22GKX0M', 'Valid to Sep 2028', '#f5c61e'],
  ['Dicoding', 'Prompt Engineering for Developers', 'KEXL2L400ZG2', 'Valid to Sep 2028', '#ff7a5c'],
  ['Dicoding', 'Learn AI Basics', 'JLX15DNVNZ72', 'Valid to Sep 2028', '#8a6bff'],
  ['Dicoding', 'JavaScript Programming Basics', '81P2O45YYZOY', 'Valid to Aug 2028', '#f5c61e'],
  ['Dicoding', 'Cloud Basics and Gen AI on AWS', 'MRZM6K2LRPYQ', 'Valid to Aug 2028', '#ff9d2e'],
  ['Skilvul', 'Basic Bootstrap', 'Digital badge', 'Valid to Apr 2028', '#8a4be0'],
  ['Skilvul', 'Basic React', 'Digital badge', 'Valid to Apr 2028', '#38bdf0'],
  ['Google Play Academy', 'Store Listing Certificate', '120199396', 'Valid to Oct 2027', '#5fb04f'],
  ['Dicoding', 'Web Programming Basics', '53XEQQR1KXRN', 'Valid to Oct 2027', '#2fc4c9'],
];
const CIMG = {
  2: 'dicoding-53xe1wv9vzrn',
  3: 'dicoding-grx5wlnvkz0m',
  4: 'dicoding-grx5j22gkx0m',
  5: 'dicoding-kexl2l400zg2',
  6: 'dicoding-jlx15dnvnz72',
  11: 'google-play-academy',
  12: 'dicoding-53xeqqr1kxrn',
};
const ACC = {
  blue: ['#1265f0', ['Blue', 'Biru']],
  violet: ['#7a3ff2', ['Violet', 'Ungu']],
  pink: ['#d92d72', ['Pink', 'Merah muda']],
  orange: ['#cf5200', ['Orange', 'Oranye']],
  green: ['#0f7d43', ['Green', 'Hijau']],
  graphite: ['#565a68', ['Graphite', 'Abu']],
};
// position of a project by its image name
const kary = (k) => WORK.findIndex((w) => w.i == k);
