import { BriefKilatStore, TrapPattern } from '../types';

export const DEFAULT_TRAP_PATTERNS: TrapPattern[] = [
  {
    id: 'trap-spekulasi',
    category: 'Spekulasi',
    title: 'Spekulasi',
    sampleTrap: 'Bagaimana kalau nanti gagal lagi?',
    pivotFormula:
      'Kami tidak berspekulasi atas skenario andai-andai. Yang sudah terverifikasi berjalan saat ini adalah:',
  },
  {
    id: 'trap-menyalahkan',
    category: 'Menyalahkan',
    title: 'Menyalahkan',
    sampleTrap: 'Siapa pejabat yang paling lalai?',
    pivotFormula:
      'Fokus kami bukan mencari kambing hitam, melainkan menuntaskan dampak layanan melalui langkah nyata ini:',
  },
  {
    id: 'trap-angka',
    category: 'Angka Belum Pasti',
    title: 'Angka Belum Pasti',
    sampleTrap: 'Berapa total kerugian pastinya?',
    pivotFormula:
      'Angka final menunggu verifikasi audit resmi agar publik tidak menerima data mentah. Fakta terukur kami:',
  },
  {
    id: 'trap-luar-topik',
    category: 'Luar Topik',
    title: 'Luar Topik',
    sampleTrap: 'Bagaimana tanggapan soal isu politik X?',
    pivotFormula:
      'Agar publik mendapat kejelasan utuh tanpa bias, mari kembali ke substansi agenda hari ini:',
  },
];

export const LINEAR_SEED_DATA: BriefKilatStore = {
  activeAgendaId: 'agenda-brf-01',
  preferences: {
    pocketTheme: 'obsidian',
    pocketFontScale: 'normal',
    drillSoundEnabled: true,
  },
  agendas: [
    {
      id: 'agenda-brf-01',
      code: 'BRF-01',
      title: 'Gangguan Sistem Layanan Digital',
      context: 'Lobi Utama · Keterangan Pers',
      status: 'SIAP TEMPUR',
      updatedAt: '2026-12-02T08:05:00+07:00',
      keyFacts: [
        'Layanan inti sudah pulih 100% sejak pukul 08.00 WIB.',
        'Seluruh data dan saldo pengguna dipastikan aman terenkripsi.',
        'Tim teknis melakukan pemantauan penuh 24 jam ke depan.',
      ],
      redLine: 'Jangan menyebut nominal kerugian sebelum audit internal selesai.',
      trapPatterns: DEFAULT_TRAP_PATTERNS.map((item) => ({ ...item })),
      drillQuestions: [
        {
          id: 'drill-01-1',
          trapCategory: 'Spekulasi',
          question:
            'Kalau malam ini trafik transaksi melonjak lagi, apakah sistem Anda bakal tumbang lagi?',
          recommendedPivot:
            'Kami tidak berspekulasi atas skenario andai-andai. Yang sudah terverifikasi berjalan saat ini adalah:',
        },
        {
          id: 'drill-01-2',
          trapCategory: 'Menyalahkan',
          question:
            'Siapa pejabat IT atau vendor yang paling lalai sampai aplikasi sempat mati pagi tadi?',
          recommendedPivot:
            'Fokus kami bukan mencari kambing hitam, melainkan menuntaskan dampak layanan melalui langkah nyata ini:',
        },
        {
          id: 'drill-01-3',
          trapCategory: 'Angka Belum Pasti',
          question:
            'Berapa total kerugian pastinya? Sebutkan saja angka kisaran sementara!',
          recommendedPivot:
            'Angka final menunggu verifikasi audit resmi agar publik tidak menerima data mentah. Fakta terukur kami:',
        },
        {
          id: 'drill-01-4',
          trapCategory: 'Luar Topik',
          question:
            'Apakah gangguan ini terkait rumor perombakan direksi di kementerian minggu depan?',
          recommendedPivot:
            'Agar publik mendapat kejelasan utuh tanpa bias, mari kembali ke substansi agenda hari ini:',
        },
      ],
    },
    {
      id: 'agenda-brf-02',
      code: 'BRF-02',
      title: 'Kebijakan Baru Beasiswa Riset Kampus',
      context: 'Selasar Auditorium · Peluncuran',
      status: 'SIAP TEMPUR',
      updatedAt: '2026-12-02T07:40:00+07:00',
      keyFacts: [
        'Kuota penerima naik 40% untuk mahasiswa aktif semester 3–7.',
        'Pendaftaran dibuka penuh secara daring hingga akhir bulan.',
        'Dana riset dicairkan langsung tanpa potongan administrasi.',
      ],
      redLine: 'Jangan menjanjikan perpanjangan kuota di luar anggaran resmi.',
      trapPatterns: DEFAULT_TRAP_PATTERNS.map((item) => ({ ...item })),
      drillQuestions: [
        {
          id: 'drill-02-1',
          trapCategory: 'Spekulasi',
          question:
            'Bagaimana kalau tahun depan anggaran negara dipotong, apakah beasiswa ini berhenti?',
          recommendedPivot:
            'Kami tidak berspekulasi atas skenario andai-andai. Yang sudah terverifikasi berjalan saat ini adalah:',
        },
        {
          id: 'drill-02-2',
          trapCategory: 'Menyalahkan',
          question:
            'Skema lama sering telat cair, siapa pihak birokrasi yang sebelumnya menghambat?',
          recommendedPivot:
            'Fokus kami bukan mencari kambing hitam, melainkan menuntaskan dampak layanan melalui langkah nyata ini:',
        },
        {
          id: 'drill-02-3',
          trapCategory: 'Angka Belum Pasti',
          question:
            'Berapa total anggaran tambahan jika kuota tahun depan diperluas lagi?',
          recommendedPivot:
            'Angka final menunggu verifikasi audit resmi agar publik tidak menerima data mentah. Fakta terukur kami:',
        },
        {
          id: 'drill-02-4',
          trapCategory: 'Luar Topik',
          question:
            'Bagaimana tanggapan soal polemik kenaikan uang kuliah di kampus swasta X?',
          recommendedPivot:
            'Agar publik mendapat kejelasan utuh tanpa bias, mari kembali ke substansi agenda hari ini:',
        },
      ],
    },
    {
      id: 'agenda-brf-03',
      code: 'BRF-03',
      title: 'Isu Keluhan Antrean Layanan Publik',
      context: 'Gedung Pelayanan Terpadu · Doorstop',
      status: 'DRAF',
      updatedAt: '2026-12-02T06:50:00+07:00',
      keyFacts: [
        'Dua loket tambahan dan jalur prioritas sudah beroperasi hari ini.',
        'Waktu tunggu rata-rata berhasil dipangkas di bawah 15 menit.',
        'Pendaftaran nomor antrean kini bisa diambil lewat aplikasi.',
      ],
      redLine: 'Jangan menyalahkan gangguan vendor pihak ketiga di depan media.',
      trapPatterns: DEFAULT_TRAP_PATTERNS.map((item) => ({ ...item })),
      drillQuestions: [
        {
          id: 'drill-03-1',
          trapCategory: 'Spekulasi',
          question:
            'Bagaimana kalau minggu depan pemohon membeludak dua kali lipat dan mengular lagi?',
          recommendedPivot:
            'Kami tidak berspekulasi atas skenario andai-andai. Yang sudah terverifikasi berjalan saat ini adalah:',
        },
        {
          id: 'drill-03-2',
          trapCategory: 'Menyalahkan',
          question:
            'Katanya mesin antrean sempat error karena vendor, siapa yang salah?',
          recommendedPivot:
            'Fokus kami bukan mencari kambing hitam, melainkan menuntaskan dampak layanan melalui langkah nyata ini:',
        },
        {
          id: 'drill-03-3',
          trapCategory: 'Angka Belum Pasti',
          question:
            'Berapa denda penalti yang dibebankan ke pengembang sistem antrean Anda?',
          recommendedPivot:
            'Angka final menunggu verifikasi audit resmi agar publik tidak menerima data mentah. Fakta terukur kami:',
        },
        {
          id: 'drill-03-4',
          trapCategory: 'Luar Topik',
          question:
            'Apakah kepala dinas akan dimutasi gara-gara keluhan warga viral kemarin?',
          recommendedPivot:
            'Agar publik mendapat kejelasan utuh tanpa bias, mari kembali ke substansi agenda hari ini:',
        },
      ],
    },
  ],
};
