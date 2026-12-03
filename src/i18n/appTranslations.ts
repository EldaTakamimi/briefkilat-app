import { BriefStatus, LanguageCode, TrapCategory } from '../types/brief';

export interface AppTranslation {
  nav: {
    keyPoints: string;
    trapRouter: string;
    pocketMode: string;
  };
  header: {
    copyWa: string;
    copiedWa: string;
    cmdKTitle: string;
  };
  statusLabels: Record<BriefStatus, string>;
  keyPoints: {
    title: string;
    subtitle: string;
    savedNow: string;
    saved: string;
    factsSection: string;
    optimalHint: string;
    factPlaceholder: string;
    redLineSection: string;
    locked: string;
    unlocked: string;
    lockHint: string;
    redLinePlaceholder: string;
    newAgenda: string;
    copySummaryWa: string;
  };
  trapRouter: {
    title: string;
    subtitle: string;
    addTrap: string;
    builderHintTitle: string;
    builderHintDesc: string;
    openBtn: string;
    pivotBuilder: string;
    trapQuestionLabel: string;
    pivotPhraseLabel: string;
    selectFactsLabel: string;
    selectedCount: string;
    readyCueLabel: string;
    copyCue: string;
    copiedCue: string;
    redLineGuard: string;
    editTrap: string;
    doneBtn: string;
    categories: Record<TrapCategory, string>;
  };
  pocketMode: {
    cue5s: string;
    drill15s: string;
    glanceTag: string;
    scanTarget: string;
    obsidianLabel: string;
    daylightLabel: string;
    textNormal: string;
    textLarge: string;
    redLineTitle: string;
    drillTitle: string;
    drillSubtitle: string;
    statusReady: string;
    statusSpeaking: string;
    statusDone: string;
    doneBadge: string;
    start: string;
    pause: string;
    repeat: string;
    nextQuestion: string;
    holdToReveal: string;
    revealingFacts: string;
    recommendedPivot: string;
  };
  agendaSheet: {
    titleList: string;
    titleNew: string;
    titleEdit: string;
    newAgendaBtn: string;
    activeLabel: string;
    deleteConfirm: string;
    cancel: string;
    delete: string;
    resetSeed: string;
    resetConfirm: string;
    resetYes: string;
    fieldTitle: string;
    fieldTitlePlaceholder: string;
    fieldTitleError: string;
    fieldContext: string;
    fieldContextPlaceholder: string;
    fieldStatus: string;
    save: string;
    create: string;
  };
  commandMenu: {
    searchPlaceholder: string;
    quickActions: string;
    switchBrief: string;
    openCue5s: string;
    startDrill15s: string;
    openTrapRouter: string;
    copyWa: string;
    newAgenda: string;
    noResults: string;
    footerHint: string;
  };
  trapModal: {
    titleAdd: string;
    titleEdit: string;
    categoryLabel: string;
    titleLabel: string;
    titlePlaceholder: string;
    sampleLabel: string;
    samplePlaceholder: string;
    pivotLabel: string;
    pivotPlaceholder: string;
    factOrderLabel: string;
    validationError: string;
    cancel: string;
    save: string;
    add: string;
  };
  toasts: {
    briefActivated: string;
    briefCreated: string;
    briefUpdated: string;
    briefDeleted: string;
    seedReset: string;
    trapUpdated: string;
    trapAdded: string;
    trapDeleted: string;
    copyFailed: string;
  };
}

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string }[] = [
  { code: 'id', label: 'ID' },
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'ja', label: 'JA' },
  { code: 'zh', label: 'ZH' },
];

export const APP_TRANSLATIONS: Record<LanguageCode, AppTranslation> = {
  id: {
    nav: {
      keyPoints: '1. Poin Kunci',
      trapRouter: '2. Anti-Jebakan',
      pocketMode: '3. Mode Saku',
    },
    header: {
      copyWa: 'Salin Brief WA',
      copiedWa: 'Tersalin',
      cmdKTitle: 'Command Menu (⌘K)',
    },
    statusLabels: {
      'SIAP TEMPUR': 'SIAP TEMPUR',
      DRAF: 'DRAF',
    },
    keyPoints: {
      title: 'Poin Kunci',
      subtitle: 'Input cepat 30 detik · Pemicu ingatan tanpa hafalan.',
      savedNow: 'Tersimpan · Baru saja',
      saved: 'Tersimpan',
      factsSection: '3 Jangkar Fakta Utama',
      optimalHint: 'Optimal < 85 karakter',
      factPlaceholder: 'Ketik pemicu fakta singkat...',
      redLineSection: '1 Pantangan Keras — JANGAN SEBUT',
      locked: 'Terkunci',
      unlocked: 'Terbuka',
      lockHint: 'Brankas terkunci agar Red Line aman dari sentuhan tak sengaja.',
      redLinePlaceholder: 'Tulis poin sensitif yang dilarang diucapkan...',
      newAgenda: '+ Agenda Baru',
      copySummaryWa: 'Salin Ringkasan WA',
    },
    trapRouter: {
      title: 'Anti-Jebakan',
      subtitle: 'Ketuk pola jebakan wartawan untuk merangkai pembelok.',
      addTrap: 'Tambah Jurus',
      builderHintTitle: 'Pivot Builder Dinamis',
      builderHintDesc: 'Gabungkan kalimat pembelok dengan satu atau beberapa fakta dari',
      openBtn: 'Buka',
      pivotBuilder: 'Pivot Builder',
      trapQuestionLabel: 'Pancingan Wartawan',
      pivotPhraseLabel: 'Kalimat Pembelok (Pivot)',
      selectFactsLabel: 'Pilih Fakta Rujukan',
      selectedCount: 'dipilih',
      readyCueLabel: 'Kalimat Siap Ucap',
      copyCue: 'Salin',
      copiedCue: 'Kalimat pembelok disalin',
      redLineGuard: 'JANGAN SEBUT',
      editTrap: 'Edit Jurus',
      doneBtn: 'Selesai',
      categories: {
        spekulasi: 'Spekulasi',
        menyalahkan: 'Menyalahkan',
        angka: 'Angka Belum Pasti',
        luar_topik: 'Luar Topik',
      },
    },
    pocketMode: {
      cue5s: 'Contekan 5 Detik',
      drill15s: 'Latihan 15 Detik',
      glanceTag: 'Mode Kilas',
      scanTarget: 'Target Baca 5.0s',
      obsidianLabel: 'Obsidian',
      daylightLabel: 'Daylight',
      textNormal: 'Normal',
      textLarge: 'Ekstra Besar',
      redLineTitle: 'JANGAN SEBUT',
      drillTitle: 'Latihan 15 Detik di Mobil',
      drillSubtitle: 'Uji refleks pembelok & ingatan di bawah tekanan.',
      statusReady: 'SIAP',
      statusSpeaking: 'BERBICARA',
      statusDone: 'WAKTU HABIS',
      doneBadge: 'Selesai · Evaluasi poin kunci Anda',
      start: 'Start',
      pause: 'Pause',
      repeat: 'Ulangi',
      nextQuestion: 'Next Question',
      holdToReveal: 'Tahan untuk Intip 3 Fakta',
      revealingFacts: 'Menampilkan 3 Fakta Kunci...',
      recommendedPivot: 'Pembelok',
    },
    agendaSheet: {
      titleList: 'Agenda Doorstop',
      titleNew: 'Agenda Baru',
      titleEdit: 'Edit',
      newAgendaBtn: '+ Agenda Baru',
      activeLabel: 'Aktif',
      deleteConfirm: 'Hapus',
      cancel: 'Batal',
      delete: 'Hapus',
      resetSeed: 'Reset Data Contoh',
      resetConfirm: 'Pulihkan BRF-01 s.d. BRF-03?',
      resetYes: 'Ya, Reset',
      fieldTitle: 'Judul Agenda Doorstop',
      fieldTitlePlaceholder: 'Contoh: Penyesuaian Layanan Cabang',
      fieldTitleError: 'Judul agenda wajib diisi.',
      fieldContext: 'Lokasi / Konteks',
      fieldContextPlaceholder: 'Contoh: Lobi Utama · Usai Rapat',
      fieldStatus: 'Status Kesiapan',
      save: 'Simpan',
      create: 'Buat Agenda',
    },
    commandMenu: {
      searchPlaceholder: 'Cari agenda BRF atau perintah cepat...',
      quickActions: 'Aksi Cepat',
      switchBrief: 'Pindah Agenda Briefing',
      openCue5s: 'Buka Contekan 5 Detik',
      startDrill15s: 'Mulai Latihan 15 Detik',
      openTrapRouter: 'Buka Jurus Anti-Jebakan',
      copyWa: 'Salin Brief WA',
      newAgenda: '+ Agenda Baru',
      noResults: 'Tidak ada hasil yang cocok.',
      footerHint: 'ESC tutup · ⌘K buka',
    },
    trapModal: {
      titleAdd: 'Tambah Jurus Anti-Jebakan',
      titleEdit: 'Edit Jurus Anti-Jebakan',
      categoryLabel: 'Kategori Jebakan',
      titleLabel: 'Nama Jurus',
      titlePlaceholder: 'Contoh: Spekulasi Kebijakan',
      sampleLabel: 'Contoh Pertanyaan Wartawan',
      samplePlaceholder: 'Contoh: Bagaimana kalau nanti gagal lagi?',
      pivotLabel: 'Kalimat Pembelok (Pivot)',
      pivotPlaceholder: 'Tulis kalimat pembelok sebelum menyambung ke fakta...',
      factOrderLabel: 'Fakta Prioritas Bawaan',
      validationError: 'Nama jurus dan kalimat pembelok wajib diisi.',
      cancel: 'Batal',
      save: 'Simpan',
      add: 'Tambahkan',
    },
    toasts: {
      briefActivated: 'aktif',
      briefCreated: 'dibuat & diaktifkan',
      briefUpdated: 'Agenda diperbarui',
      briefDeleted: 'Agenda dihapus',
      seedReset: 'Data contoh BRF-01 s.d. BRF-03 dipulihkan',
      trapUpdated: 'Jurus diperbarui',
      trapAdded: 'Jurus ditambahkan',
      trapDeleted: 'Jurus dihapus',
      copyFailed: 'Gagal menyalin ke clipboard',
    },
  },
  en: {
    nav: {
      keyPoints: '1. Key Points',
      trapRouter: '2. Trap Router',
      pocketMode: '3. Pocket Mode',
    },
    header: {
      copyWa: 'Copy WA Brief',
      copiedWa: 'Copied',
      cmdKTitle: 'Command Menu (⌘K)',
    },
    statusLabels: {
      'SIAP TEMPUR': 'BATTLE READY',
      DRAF: 'DRAFT',
    },
    keyPoints: {
      title: 'Key Points',
      subtitle: '30-second rapid input · Memory anchors without scripts.',
      savedNow: 'Saved · Just now',
      saved: 'Saved',
      factsSection: '3 Core Fact Anchors',
      optimalHint: 'Optimal < 85 chars',
      factPlaceholder: 'Type short memory anchor...',
      redLineSection: '1 Strict Red Line — DO NOT SAY',
      locked: 'Locked',
      unlocked: 'Unlocked',
      lockHint: 'Vault locked to prevent accidental Red Line edits.',
      redLinePlaceholder: 'Write sensitive point forbidden on camera...',
      newAgenda: '+ New Brief',
      copySummaryWa: 'Copy WA Summary',
    },
    trapRouter: {
      title: 'Trap Router',
      subtitle: 'Tap any journalist trap to compose a directional pivot.',
      addTrap: 'Add Pivot',
      builderHintTitle: 'Dynamic Pivot Builder',
      builderHintDesc: 'Combine your pivot phrase with one or more facts from',
      openBtn: 'Open',
      pivotBuilder: 'Pivot Builder',
      trapQuestionLabel: 'Journalist Bait Question',
      pivotPhraseLabel: 'Pivot Trigger Phrase',
      selectFactsLabel: 'Select Anchor Facts',
      selectedCount: 'selected',
      readyCueLabel: 'Ready-to-Speak Cue',
      copyCue: 'Copy',
      copiedCue: 'Pivot cue copied',
      redLineGuard: 'DO NOT SAY',
      editTrap: 'Edit Pivot',
      doneBtn: 'Done',
      categories: {
        spekulasi: 'Speculation',
        menyalahkan: 'Blame Game',
        angka: 'Unverified Figures',
        luar_topik: 'Off-Topic Bait',
      },
    },
    pocketMode: {
      cue5s: '5-Sec Cue Card',
      drill15s: '15-Sec Car Drill',
      glanceTag: 'Glance Mode',
      scanTarget: '5.0s Scan Target',
      obsidianLabel: 'Obsidian',
      daylightLabel: 'Daylight',
      textNormal: 'Normal',
      textLarge: 'Extra Large',
      redLineTitle: 'DO NOT SAY',
      drillTitle: '15-Second Car Drill',
      drillSubtitle: 'Test your pivot reflex and recall under pressure.',
      statusReady: 'READY',
      statusSpeaking: 'SPEAKING',
      statusDone: 'TIME UP',
      doneBadge: 'Finished · Review your key anchors',
      start: 'Start',
      pause: 'Pause',
      repeat: 'Repeat',
      nextQuestion: 'Next Question',
      holdToReveal: 'Hold to Peek 3 Facts',
      revealingFacts: 'Revealing 3 Key Facts...',
      recommendedPivot: 'Pivot',
    },
    agendaSheet: {
      titleList: 'Doorstop Briefs',
      titleNew: 'New Brief',
      titleEdit: 'Edit',
      newAgendaBtn: '+ New Brief',
      activeLabel: 'Active',
      deleteConfirm: 'Delete',
      cancel: 'Cancel',
      delete: 'Delete',
      resetSeed: 'Reset Demo Data',
      resetConfirm: 'Restore BRF-01 through BRF-03?',
      resetYes: 'Yes, Reset',
      fieldTitle: 'Brief Title',
      fieldTitlePlaceholder: 'e.g. Branch Service Adjustment',
      fieldTitleError: 'Brief title is required.',
      fieldContext: 'Location / Context',
      fieldContextPlaceholder: 'e.g. Main Lobby · Post Meeting',
      fieldStatus: 'Readiness Status',
      save: 'Save',
      create: 'Create Brief',
    },
    commandMenu: {
      searchPlaceholder: 'Search BRF briefs or quick actions...',
      quickActions: 'Quick Actions',
      switchBrief: 'Switch Active Brief',
      openCue5s: 'Open 5-Sec Cue Card',
      startDrill15s: 'Launch 15-Sec Drill',
      openTrapRouter: 'Open Trap Router',
      copyWa: 'Copy WA Brief',
      newAgenda: '+ New Brief',
      noResults: 'No matching briefs or commands.',
      footerHint: 'ESC close · ⌘K toggle',
    },
    trapModal: {
      titleAdd: 'Add Trap Pivot',
      titleEdit: 'Edit Trap Pivot',
      categoryLabel: 'Trap Category',
      titleLabel: 'Trap Label',
      titlePlaceholder: 'e.g. Policy Speculation',
      sampleLabel: 'Sample Bait Question',
      samplePlaceholder: 'e.g. What if the system fails again next week?',
      pivotLabel: 'Pivot Trigger Phrase',
      pivotPlaceholder: 'Write directional pivot before citing facts...',
      factOrderLabel: 'Default Anchor Fact',
      validationError: 'Label and pivot phrase are required.',
      cancel: 'Cancel',
      save: 'Save',
      add: 'Add Pivot',
    },
    toasts: {
      briefActivated: 'active',
      briefCreated: 'created & activated',
      briefUpdated: 'Brief updated',
      briefDeleted: 'Brief deleted',
      seedReset: 'Demo briefs BRF-01 to BRF-03 restored',
      trapUpdated: 'Pivot updated',
      trapAdded: 'Pivot added',
      trapDeleted: 'Pivot deleted',
      copyFailed: 'Failed to copy to clipboard',
    },
  },
  ru: {
    nav: {
      keyPoints: '1. Тезисы',
      trapRouter: '2. Ловушки',
      pocketMode: '3. Карман',
    },
    header: {
      copyWa: 'Копия WA',
      copiedWa: 'Скопировано',
      cmdKTitle: 'Команды (⌘K)',
    },
    statusLabels: {
      'SIAP TEMPUR': 'ГОТОВ',
      DRAF: 'ЧЕРНОВИК',
    },
    keyPoints: {
      title: 'Ключевые тезисы',
      subtitle: 'Ввод за 30 секунд · Опоры памяти без заучивания.',
      savedNow: 'Сохранено · Сейчас',
      saved: 'Сохранено',
      factsSection: '3 Главных Факта',
      optimalHint: 'Оптимум < 85 симв.',
      factPlaceholder: 'Краткий факт-якорь...',
      redLineSection: '1 Жёсткий Запрет — НЕ ГОВОРИТЬ',
      locked: 'Закрыто',
      unlocked: 'Открыто',
      lockHint: 'Сейф заблокирован от случайного изменения.',
      redLinePlaceholder: 'Запрещённая к озвучиванию информация...',
      newAgenda: '+ Новый бриф',
      copySummaryWa: 'Скопировать в WA',
    },
    trapRouter: {
      title: 'Анти-ловушки',
      subtitle: 'Нажмите на тип провокации, чтобы собрать переход.',
      addTrap: 'Добавить',
      builderHintTitle: 'Конструктор перехода',
      builderHintDesc: 'Объедините фразу-мост с фактами из',
      openBtn: 'Открыть',
      pivotBuilder: 'Конструктор',
      trapQuestionLabel: 'Провокационный вопрос',
      pivotPhraseLabel: 'Фраза-переход (Pivot)',
      selectFactsLabel: 'Выберите факты',
      selectedCount: 'выбрано',
      readyCueLabel: 'Готовая формулировка',
      copyCue: 'Копировать',
      copiedCue: 'Переход скопирован',
      redLineGuard: 'НЕ ГОВОРИТЬ',
      editTrap: 'Изменить',
      doneBtn: 'Готово',
      categories: {
        spekulasi: 'Спекуляция',
        menyalahkan: 'Поиск виновных',
        angka: 'Сырые цифры',
        luar_topik: 'Увод в сторону',
      },
    },
    pocketMode: {
      cue5s: 'Шпаргалка 5с',
      drill15s: 'Тренинг 15с',
      glanceTag: 'Быстрый взгляд',
      scanTarget: 'Чтение 5.0с',
      obsidianLabel: 'Obsidian',
      daylightLabel: 'Дневной',
      textNormal: 'Обычный',
      textLarge: 'Крупный',
      redLineTitle: 'НЕ ГОВОРИТЬ',
      drillTitle: 'Тренинг 15с в авто',
      drillSubtitle: 'Отработайте быстрый переход к 3 фактам.',
      statusReady: 'ГОТОВ',
      statusSpeaking: 'ОТВЕТ',
      statusDone: 'ВРЕМЯ ВЫШЛО',
      doneBadge: 'Готово · Проверьте свои тезисы',
      start: 'Старт',
      pause: 'Пауза',
      repeat: 'Повтор',
      nextQuestion: 'Следующий',
      holdToReveal: 'Удерживайте для 3 фактов',
      revealingFacts: 'Показ 3 фактов...',
      recommendedPivot: 'Переход',
    },
    agendaSheet: {
      titleList: 'Темы брифингов',
      titleNew: 'Новый бриф',
      titleEdit: 'Правка',
      newAgendaBtn: '+ Новый бриф',
      activeLabel: 'Активен',
      deleteConfirm: 'Удалить',
      cancel: 'Отмена',
      delete: 'Удалить',
      resetSeed: 'Сбросить примеры',
      resetConfirm: 'Восстановить BRF-01 – BRF-03?',
      resetYes: 'Сбросить',
      fieldTitle: 'Название темы',
      fieldTitlePlaceholder: 'Напр.: Сбой цифрового сервиса',
      fieldTitleError: 'Укажите название темы.',
      fieldContext: 'Место / Контекст',
      fieldContextPlaceholder: 'Напр.: Главный холл',
      fieldStatus: 'Статус готовности',
      save: 'Сохранить',
      create: 'Создать',
    },
    commandMenu: {
      searchPlaceholder: 'Поиск темы BRF или команды...',
      quickActions: 'Быстрые действия',
      switchBrief: 'Сменить тему',
      openCue5s: 'Открыть шпаргалку 5с',
      startDrill15s: 'Запустить тренинг 15с',
      openTrapRouter: 'Открыть анти-ловушки',
      copyWa: 'Копировать WA',
      newAgenda: '+ Новый бриф',
      noResults: 'Ничего не найдено.',
      footerHint: 'ESC закрыть · ⌘K открыть',
    },
    trapModal: {
      titleAdd: 'Добавить приём',
      titleEdit: 'Изменить приём',
      categoryLabel: 'Категория',
      titleLabel: 'Название',
      titlePlaceholder: 'Напр.: Спекуляция',
      sampleLabel: 'Пример вопроса',
      samplePlaceholder: 'Напр.: Что если это повторится?',
      pivotLabel: 'Фраза-переход',
      pivotPlaceholder: 'Фраза для возврата к фактам...',
      factOrderLabel: 'Факт по умолчанию',
      validationError: 'Заполните название и фразу перехода.',
      cancel: 'Отмена',
      save: 'Сохранить',
      add: 'Добавить',
    },
    toasts: {
      briefActivated: 'активен',
      briefCreated: 'создан и выбран',
      briefUpdated: 'Бриф обновлён',
      briefDeleted: 'Бриф удалён',
      seedReset: 'Примеры BRF-01 – BRF-03 восстановлены',
      trapUpdated: 'Приём обновлён',
      trapAdded: 'Приём добавлен',
      trapDeleted: 'Приём удалён',
      copyFailed: 'Не удалось скопировать',
    },
  },
  ja: {
    nav: {
      keyPoints: '1. 要点',
      trapRouter: '2. 誘導対策',
      pocketMode: '3. ポケット',
    },
    header: {
      copyWa: 'WAコピー',
      copiedWa: 'コピー済',
      cmdKTitle: 'コマンド (⌘K)',
    },
    statusLabels: {
      'SIAP TEMPUR': '準備完了',
      DRAF: '下書き',
    },
    keyPoints: {
      title: 'キーポイント',
      subtitle: '30秒スピード入力 · 台本暗記不要の記憶アンカー。',
      savedNow: '保存済 · たった今',
      saved: '保存済',
      factsSection: '3つの核心ファクト',
      optimalHint: '推奨 < 85文字',
      factPlaceholder: '短い記憶トリガーを入力...',
      redLineSection: '1つの厳禁事項 — 発言禁止',
      locked: 'ロック中',
      unlocked: '編集可',
      lockHint: '誤操作防止のためレッドラインは保護されています。',
      redLinePlaceholder: 'カメラ前で発言禁止の項目...',
      newAgenda: '+ 新規案件',
      copySummaryWa: 'WhatsApp用にコピー',
    },
    trapRouter: {
      title: '誘導トラップ対策',
      subtitle: '記者の罠を選び、核心ファクトへの切り替え文を作成。',
      addTrap: '追加',
      builderHintTitle: '動的ピボットビルダー',
      builderHintDesc: '切り返しフレーズと次の案件のファクトを接続:',
      openBtn: '開く',
      pivotBuilder: 'ピボット作成',
      trapQuestionLabel: '記者の誘導質問',
      pivotPhraseLabel: '切り返しフレーズ',
      selectFactsLabel: '接続するファクトを選択',
      selectedCount: '件選択',
      readyCueLabel: '発言キュー',
      copyCue: 'コピー',
      copiedCue: 'フレーズをコピーしました',
      redLineGuard: '発言禁止',
      editTrap: '編集',
      doneBtn: '完了',
      categories: {
        spekulasi: '憶測質問',
        menyalahkan: '責任追及',
        angka: '未確定数値',
        luar_topik: '論点そらし',
      },
    },
    pocketMode: {
      cue5s: '5秒カンペ',
      drill15s: '15秒車内練習',
      glanceTag: 'グランス',
      scanTarget: '5.0秒スキャン',
      obsidianLabel: 'Obsidian',
      daylightLabel: 'デイライト',
      textNormal: '標準',
      textLarge: '特大',
      redLineTitle: '発言禁止',
      drillTitle: '15秒 車内プレッシャー練習',
      drillSubtitle: '制限時間内に3つの事実へ切り返す反射神経を鍛えます。',
      statusReady: '待機',
      statusSpeaking: '回答中',
      statusDone: '時間切れ',
      doneBadge: '完了 · 発言内容を確認してください',
      start: '開始',
      pause: '一時停止',
      repeat: 'やり直す',
      nextQuestion: '次の質問',
      holdToReveal: '長押しで3事実を確認',
      revealingFacts: '3つの事実を表示中...',
      recommendedPivot: '切り返し',
    },
    agendaSheet: {
      titleList: 'ブリーフィング案件',
      titleNew: '新規案件',
      titleEdit: '編集',
      newAgendaBtn: '+ 新規案件',
      activeLabel: '選択中',
      deleteConfirm: '削除',
      cancel: 'キャンセル',
      delete: '削除',
      resetSeed: 'サンプルに戻す',
      resetConfirm: 'BRF-01〜BRF-03を復元しますか？',
      resetYes: '復元する',
      fieldTitle: '案件タイトル',
      fieldTitlePlaceholder: '例：デジタル障害の説明',
      fieldTitleError: 'タイトルを入力してください。',
      fieldContext: '場所・状況',
      fieldContextPlaceholder: '例：本社ロビー · 囲み取材',
      fieldStatus: '準備ステータス',
      save: '保存',
      create: '作成',
    },
    commandMenu: {
      searchPlaceholder: '案件コードまたはコマンドを検索...',
      quickActions: 'クイック操作',
      switchBrief: '案件を切り替え',
      openCue5s: '5秒カンペを開く',
      startDrill15s: '15秒練習を開始',
      openTrapRouter: '誘導対策を開く',
      copyWa: 'WAサマリーコピー',
      newAgenda: '+ 新規案件',
      noResults: '一致する項目がありません。',
      footerHint: 'ESC 閉じる · ⌘K 開く',
    },
    trapModal: {
      titleAdd: '誘導対策を追加',
      titleEdit: '誘導対策を編集',
      categoryLabel: 'カテゴリ',
      titleLabel: 'パターン名',
      titlePlaceholder: '例：憶測質問',
      sampleLabel: '質問例',
      samplePlaceholder: '例：来週また同じ障害が起きたら？',
      pivotLabel: '切り返しフレーズ',
      pivotPlaceholder: '事実へ誘導するフレーズ...',
      factOrderLabel: '優先ファクト',
      validationError: 'パターン名と切り返しフレーズは必須です。',
      cancel: 'キャンセル',
      save: '保存',
      add: '追加',
    },
    toasts: {
      briefActivated: 'を選択',
      briefCreated: 'を作成・選択しました',
      briefUpdated: '案件を更新しました',
      briefDeleted: '案件を削除しました',
      seedReset: 'サンプルBRF-01〜03を復元しました',
      trapUpdated: '対策を更新しました',
      trapAdded: '対策を追加しました',
      trapDeleted: '対策を削除しました',
      copyFailed: 'コピーに失敗しました',
    },
  },
  zh: {
    nav: {
      keyPoints: '1. 核心要点',
      trapRouter: '2. 反陷阱',
      pocketMode: '3. 口袋模式',
    },
    header: {
      copyWa: '复制简报',
      copiedWa: '已复制',
      cmdKTitle: '命令面板 (⌘K)',
    },
    statusLabels: {
      'SIAP TEMPUR': '已就绪',
      DRAF: '草稿',
    },
    keyPoints: {
      title: '核心要点',
      subtitle: '30秒极速录入 · 无需死记硬背的记忆锚点。',
      savedNow: '已自动保存 · 刚刚',
      saved: '已保存',
      factsSection: '3个核心事实锚点',
      optimalHint: '建议 < 85字',
      factPlaceholder: '输入简短的记忆触发词...',
      redLineSection: '1条红线禁区 — 严禁提及',
      locked: '已锁定',
      unlocked: '已解锁',
      lockHint: '保险库已锁定，防止误改红线内容。',
      redLinePlaceholder: '输入面对镜头严禁提及的敏感信息...',
      newAgenda: '+ 新建简报',
      copySummaryWa: '复制到 WhatsApp',
    },
    trapRouter: {
      title: '反陷阱话术',
      subtitle: '点击记者陷阱类型，动态生成转向核心事实的应答句。',
      addTrap: '新增话术',
      builderHintTitle: '动态转向生成器',
      builderHintDesc: '将过渡句与当前简报中的事实自由组合：',
      openBtn: '打开',
      pivotBuilder: '转向生成器',
      trapQuestionLabel: '记者诱导提问',
      pivotPhraseLabel: '转向过渡句 (Pivot)',
      selectFactsLabel: '选择引用事实',
      selectedCount: '项已选',
      readyCueLabel: '即用应答提示',
      copyCue: '复制',
      copiedCue: '转向句已复制',
      redLineGuard: '严禁提及',
      editTrap: '编辑话术',
      doneBtn: '完成',
      categories: {
        spekulasi: '猜测假设',
        menyalahkan: '追责甩锅',
        angka: '未核实数字',
        luar_topik: '偏离主题',
      },
    },
    pocketMode: {
      cue5s: '5秒速览卡',
      drill15s: '15秒车内演练',
      glanceTag: '速览模式',
      scanTarget: '5.0秒扫读',
      obsidianLabel: '深邃黑',
      daylightLabel: '日光白',
      textNormal: '标准',
      textLarge: '特大号',
      redLineTitle: '严禁提及',
      drillTitle: '15秒车内高压演练',
      drillSubtitle: '模拟记者突发追问，训练15秒内转向核心事实。',
      statusReady: '就绪',
      statusSpeaking: '作答中',
      statusDone: '时间到',
      doneBadge: '完成 · 请复盘核心要点覆盖情况',
      start: '开始',
      pause: '暂停',
      repeat: '重来',
      nextQuestion: '下一题',
      holdToReveal: '按住偷看3条事实',
      revealingFacts: '正在显示3条核心事实...',
      recommendedPivot: '转向句',
    },
    agendaSheet: {
      titleList: '简报议程',
      titleNew: '新建简报',
      titleEdit: '编辑',
      newAgendaBtn: '+ 新建简报',
      activeLabel: '当前',
      deleteConfirm: '删除',
      cancel: '取消',
      delete: '删除',
      resetSeed: '重置示例数据',
      resetConfirm: '恢复 BRF-01 至 BRF-03？',
      resetYes: '确认恢复',
      fieldTitle: '简报标题',
      fieldTitlePlaceholder: '例如：数字服务系统故障说明',
      fieldTitleError: '请输入简报标题。',
      fieldContext: '地点 / 场景',
      fieldContextPlaceholder: '例如：主大厅 · 临时采访',
      fieldStatus: '准备状态',
      save: '保存',
      create: '创建',
    },
    commandMenu: {
      searchPlaceholder: '搜索简报编号或快捷指令...',
      quickActions: '快捷指令',
      switchBrief: '切换简报议程',
      openCue5s: '打开5秒速览卡',
      startDrill15s: '启动15秒演练',
      openTrapRouter: '打开反陷阱话术',
      copyWa: '复制 WhatsApp 简报',
      newAgenda: '+ 新建简报',
      noResults: '未找到匹配项。',
      footerHint: 'ESC 关闭 · ⌘K 打开',
    },
    trapModal: {
      titleAdd: '新增反陷阱话术',
      titleEdit: '编辑反陷阱话术',
      categoryLabel: '陷阱类型',
      titleLabel: '话术名称',
      titlePlaceholder: '例如：猜测假设',
      sampleLabel: '典型追问示例',
      samplePlaceholder: '例如：如果下周再次发生故障怎么办？',
      pivotLabel: '转向过渡句',
      pivotPlaceholder: '输入引导回核心事实的过渡句...',
      factOrderLabel: '默认关联事实',
      validationError: '请填写话术名称和转向过渡句。',
      cancel: '取消',
      save: '保存',
      add: '添加',
    },
    toasts: {
      briefActivated: '已激活',
      briefCreated: '已创建并激活',
      briefUpdated: '简报已更新',
      briefDeleted: '简报已删除',
      seedReset: '已恢复 BRF-01 至 BRF-03 示例数据',
      trapUpdated: '话术已更新',
      trapAdded: '话术已添加',
      trapDeleted: '话术已删除',
      copyFailed: '复制失败',
    },
  },
};
