import { BriefKilatStore } from '../types';

export const SEED_DATA: BriefKilatStore = {
  activeSessionId: 'session-gangguan-digital',
  preferences: {
    pocketTheme: 'light',
    pocketFontSize: 'normal',
  },
  sessions: [
    {
      id: 'session-gangguan-digital',
      title: 'Klarifikasi Gangguan Sistem Layanan Digital',
      context: 'Lobi Kantor Pusat · Doorstop Darurat',
      status: 'Siap Tayang',
      updatedAt: '2026-12-02T09:15:00+07:00',
      umbrellaMessage:
        'Layanan inti kini kembali normal dan seluruh data serta saldo pengguna dipastikan aman tanpa ada kebocoran.',
      pillars: [
        'Pemulihan bertahap tuntas dalam 94 menit sejak pukul 08.15 WIB dengan tingkat keberhasilan transaksi kembali di atas 99,4%.',
        'Audit teknis bersama tim keamanan siber mengonfirmasi kendala dipicu lonjakan trafik pembaruan jaringan, bukan serangan siber.',
        'Kompensasi bebas biaya transaksi berlaku otomatis selama 7 hari bagi pengguna terdampak tanpa perlu pengajuan manual.',
      ],
      redLines: [
        'Jangan menyebut nama vendor cloud atau penyedia infrastruktur pihak ketiga yang sedang diaudit.',
        'Dilarang memperkirakan angka kerugian finansial internal sebelum laporan resmi kuartal dirilis.',
        'Hindari kata "kebocoran", "peretasan", atau "kelalaian tim" dalam kutipan langsung.',
      ],
      qaCards: [
        {
          id: 'qa-digital-1',
          trapQuestion:
            'Apakah gangguan pagi ini bukti sistem keamanan Anda bobol dan data nasabah bocor?',
          bridgePhrase: 'Yang paling penting untuk dipahami publik adalah...',
          safeAnswer:
            'Yang paling penting untuk dipahami publik adalah seluruh data serta saldo pengguna tetap aman dan terlindungi penuh. Tim keamanan siber kami memastikan kendala pagi tadi murni lonjakan trafik pembaruan jaringan, bukan peretasan. Saat ini seluruh layanan inti sudah kembali normal.',
        },
        {
          id: 'qa-digital-2',
          trapQuestion:
            'Berapa total kerugian perusahaan dan kenapa kompensasi tidak diberikan dalam bentuk uang tunai?',
          bridgePhrase: 'Fokus utama kami saat ini adalah...',
          safeAnswer:
            'Fokus utama kami saat ini adalah memastikan seluruh pengguna dapat bertransaksi lancar dan langsung merasakan pemulihan layanan. Karena itu, kami otomatis membebaskan biaya transaksi selama tujuh hari penuh tanpa pengajuan manual. Evaluasi finansial masih berjalan sesuai tata kelola.',
        },
        {
          id: 'qa-digital-3',
          trapQuestion:
            'Kenapa baru memberi keterangan setelah antrean layanan sempat ramai di media sosial?',
          bridgePhrase: 'Data resmi menunjukkan bahwa...',
          safeAnswer:
            'Data resmi menunjukkan bahwa tim teknis langsung melakukan pemulihan dalam sembilan puluh empat menit dan pemberitahuan awal sudah tayang di kanal resmi sejak menit kelima belas. Kami memprioritaskan stabilitas sistem dulu agar informasi yang disampaikan benar-benar akurat.',
        },
      ],
      interviewLogs: [
        {
          id: 'log-digital-1',
          timestamp: '2026-12-02T09:40:00+07:00',
          mediaOutlets: 'Kompas TV, Tempo, Bisnis Indonesia',
          quotedPoints:
            'Pesan payung pemulihan 94 menit dan jaminan saldo aman terucap utuh; pertanyaan soal nama vendor berhasil diarahkan ke audit internal.',
        },
      ],
    },
    {
      id: 'session-beasiswa-kampus',
      title: 'Peluncuran Program Beasiswa Riset Kampus',
      context: 'Selasar Auditorium · Usai Penandatanganan MoU',
      status: 'Draf',
      updatedAt: '2026-12-02T08:00:00+07:00',
      umbrellaMessage:
        'Program beasiswa riset ini membuka akses pendanaan penuh bagi mahasiswa daerah agar inovasi kampus langsung menjawab kebutuhan industri nasional.',
      pillars: [
        'Total kuota 450 penerima tahun perdana dengan alokasi minimal 40% untuk perguruan tinggi di luar Pulau Jawa.',
        'Dana riset mencakup biaya kuliah penuh, tunjangan penelitian Rp25 juta per proyek, serta pendampingan mentor industri selama 12 bulan.',
        'Seleksi dilakukan transparan melalui panel akademisi independen berbasis portofolio masalah riil daerah.',
      ],
      redLines: [
        'Jangan menjanjikan penambahan kuota tahun depan sebelum evaluasi serapan anggaran semester pertama selesai.',
        'Dilarang menyebut rincian nominal kontribusi masing-masing mitra korporasi secara terpisah.',
      ],
      qaCards: [
        {
          id: 'qa-beasiswa-1',
          trapQuestion:
            'Apakah program ini hanya menyasar kampus besar di Jawa dan sekadar pencitraan tahun ajaran baru?',
          bridgePhrase: 'Data resmi menunjukkan bahwa...',
          safeAnswer:
            'Data resmi menunjukkan bahwa minimal empat puluh persen dari total empat ratus lima puluh kuota beasiswa riset dialokasikan khusus bagi kampus di luar Jawa. Setiap penerima diseleksi panel independen agar riset mereka langsung menjawab kebutuhan nyata industri serta masyarakat daerah.',
        },
        {
          id: 'qa-beasiswa-2',
          trapQuestion:
            'Bagaimana menjamin dana riset Rp25 juta per proyek tidak menguap menjadi laporan administratif belaka?',
          bridgePhrase: 'Yang paling penting untuk dipahami publik adalah...',
          safeAnswer:
            'Yang paling penting untuk dipahami publik adalah pencairan dana riset dilakukan bertahap berbasis luaran prototipe dan uji lapangan bersama mentor industri selama dua belas bulan penuh.',
        },
      ],
      interviewLogs: [],
    },
  ],
};
