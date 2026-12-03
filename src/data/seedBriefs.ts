import { BriefKilatAppState, TrapPattern } from '../types/brief';

export const DEFAULT_TRAPS: TrapPattern[] = [
  {
    id: 'trap-spekulasi',
    category: 'spekulasi',
    label: 'Spekulasi',
    sampleQuestion: 'Bagaimana kalau nanti gagal lagi?',
    pivotPhrase:
      'Kami tidak berspekulasi atas skenario andai-andai. Yang sudah terverifikasi berjalan saat ini adalah:',
    recommendedFactOrder: 1,
  },
  {
    id: 'trap-menyalahkan',
    category: 'menyalahkan',
    label: 'Menyalahkan',
    sampleQuestion: 'Siapa pejabat yang paling lalai?',
    pivotPhrase:
      'Fokus kami bukan mencari kambing hitam, melainkan menuntaskan layanan melalui langkah nyata berikut:',
    recommendedFactOrder: 3,
  },
  {
    id: 'trap-angka',
    category: 'angka',
    label: 'Angka Belum Pasti',
    sampleQuestion: 'Berapa total kerugian pastinya?',
    pivotPhrase:
      'Angka final menunggu verifikasi audit resmi agar publik tidak menerima data mentah. Fakta terukur kami:',
    recommendedFactOrder: 2,
  },
  {
    id: 'trap-luar-topik',
    category: 'luar_topik',
    label: 'Luar Topik',
    sampleQuestion: 'Bagaimana tanggapan soal isu politik X?',
    pivotPhrase:
      'Agar publik mendapat kejelasan utuh tanpa bias, mari kembali ke substansi agenda hari ini:',
    recommendedFactOrder: 1,
  },
];

export const SEED_BRIEFS_STATE: BriefKilatAppState = {
  activeBriefId: 'brf-01',
  preferences: {
    language: 'id',
    pocketTheme: 'obsidian',
    pocketFontScale: 'normal',
    drillSoundEnabled: true,
  },
  briefs: [
    {
      id: 'brf-01',
      code: 'BRF-01',
      title: 'Gangguan Sistem Layanan Digital',
      contextTag: 'Lobi Utama · Doorstop Krisis',
      status: 'SIAP TEMPUR',
      updatedAt: '2026-12-03T08:00:00+07:00',
      facts: [
        {
          id: 'brf-01-f1',
          order: 1,
          text: 'Layanan inti sudah pulih 100% sejak pukul 08.00 WIB.',
        },
        {
          id: 'brf-01-f2',
          order: 2,
          text: 'Seluruh data dan saldo pengguna dipastikan aman terenkripsi.',
        },
        {
          id: 'brf-01-f3',
          order: 3,
          text: 'Tim teknis melakukan pemantauan penuh 24 jam ke depan.',
        },
      ],
      redLine: {
        text: 'Jangan menyebut nominal kerugian sebelum audit internal selesai.',
        isLocked: true,
      },
    },
    {
      id: 'brf-02',
      code: 'BRF-02',
      title: 'Kebijakan Baru Beasiswa Riset Kampus',
      contextTag: 'Selasar Auditorium · Peluncuran',
      status: 'SIAP TEMPUR',
      updatedAt: '2026-12-03T07:30:00+07:00',
      facts: [
        {
          id: 'brf-02-f1',
          order: 1,
          text: 'Kuota penerima naik 40% untuk mahasiswa aktif semester 3–7.',
        },
        {
          id: 'brf-02-f2',
          order: 2,
          text: 'Pendaftaran dibuka penuh secara daring hingga akhir bulan.',
        },
        {
          id: 'brf-02-f3',
          order: 3,
          text: 'Dana riset dicairkan langsung tanpa potongan administrasi.',
        },
      ],
      redLine: {
        text: 'Jangan menjanjikan perpanjangan kuota di luar anggaran resmi.',
        isLocked: true,
      },
    },
    {
      id: 'brf-03',
      code: 'BRF-03',
      title: 'Isu Keluhan Antrean Layanan Publik',
      contextTag: 'Gedung Pelayanan · Klarifikasi',
      status: 'DRAF',
      updatedAt: '2026-12-03T06:45:00+07:00',
      facts: [
        {
          id: 'brf-03-f1',
          order: 1,
          text: 'Dua loket tambahan dan jalur prioritas sudah beroperasi hari ini.',
        },
        {
          id: 'brf-03-f2',
          order: 2,
          text: 'Waktu tunggu rata-rata berhasil dipangkas di bawah 15 menit.',
        },
        {
          id: 'brf-03-f3',
          order: 3,
          text: 'Pendaftaran nomor antrean kini bisa diambil lewat aplikasi.',
        },
      ],
      redLine: {
        text: 'Jangan menyalahkan gangguan vendor pihak ketiga di depan media.',
        isLocked: true,
      },
    },
  ],
  trapsByBriefId: {
    'brf-01': DEFAULT_TRAPS.map((t) => ({ ...t })),
    'brf-02': DEFAULT_TRAPS.map((t) => ({ ...t })),
    'brf-03': DEFAULT_TRAPS.map((t) => ({ ...t })),
  },
};
