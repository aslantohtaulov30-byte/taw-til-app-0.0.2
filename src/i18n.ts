import { UILang } from './types';

export const UI_TEXT: Record<UILang, {
  appName: string;
  tagline: string;
  freeForever: string;
  common: {
    back: string;
    close: string;
  };
  tabs: {
    learn: string;
    cinema: string;
    alphabet: string;
    culture: string;
    games: string;
    audio: string;
    dictionary: string;
    profile: string;
  };
  dialects: {
    karachay: string;
    balkar: string;
    karachayShort: string;
    balkarShort: string;
    switchHint: string;
    compareLabel: string;
    balkarCRemark: string;
  };
  home: {
    srsDueTitle: string;
    srsDueSubtitle: string;
    startReview: string;
    allCaughtUp: string;
    dailyGoal: string;
    xpToday: string;
    lessonCount: string;
    completed: string;
    startLesson: string;
    repeatLesson: string;
    grammarNote: string;
    audioBannerTitle: string;
    audioBannerDesc: string;
    freeNoHearts: string;
    continueUp: string;
    nextUp: string;
    allDone: string;
    reviewCta: string;
    reviewReady: string;
    startBubble: string;
    bonusTag: string;
    sectionLabel: string;
  };
  cinema: {
    title: string;
    subtitle: string;
    featured: string;
    all: string;
    cartoon: string;
    film: string;
    tale: string;
    song: string;
    soon: string;
    soonDesc: string;
    watchNow: string;
    openLink: string;
    noFile: string;
    watched: string;
    markWatched: string;
    guideTitle: string;
    guide1: string;
    guide2: string;
    guide3: string;
    guide4: string;
  };
  lesson: {
    exit: string;
    stepChooseMeaning: string;
    stepListenChoose: string;
    stepBuildPhrase: string;
    stepMatchPairs: string;
    stepSpeakRepeat: string;
    tapToListen: string;
    slowSpeed: string;
    check: string;
    continue: string;
    correct: string;
    incorrect: string;
    rightAnswer: string;
    clearBuild: string;
    finishTitle: string;
    finishDesc: string;
    xpEarned: string;
    accuracy: string;
    wordsMastered: string;
    backToTree: string;
    srsRequeued: string;
  };
  alphabet: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterUnique: string;
    filterVowels: string;
    quizBtn: string;
    exampleWord: string;
    articulation: string;
    dialectNote: string;
    listenSound: string;
  };
  culture: {
    title: string;
    subtitle: string;
    chaptersCompleted: string;
    proverbTitle: string;
    takeQuiz: string;
    quizPassed: string;
    readTime: string;
    nextQuestion: string;
    finishChapter: string;
  };
  games: {
    title: string;
    subtitle: string;
    bestScore: string;
    play: string;
    backToGames: string;
    wordRainTitle: string;
    wordRainDesc: string;
    wordSearchTitle: string;
    wordSearchDesc: string;
    duelTitle: string;
    duelDesc: string;
    score: string;
    lives: string;
    gameOver: string;
    playAgain: string;
    foundWords: string;
    duelYou: string;
    duelBot: string;
  };
  audio: {
    title: string;
    subtitle: string;
    playLesson: string;
    pause: string;
    nextSeg: string;
    prevSeg: string;
    speed: string;
    repeatAfter: string;
    narratorPrompt: string;
    offlineAudioInfo: string;
  };
  dict: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    wordsTab: string;
    resourcesTab: string;
    allUnits: string;
    noResults: string;
    example: string;
  };
  profile: {
    title: string;
    streakDays: string;
    freezesLeft: string;
    totalXp: string;
    wordsLearned: string;
    lessonsDone: string;
    cultureDone: string;
    settings: string;
    interfaceLang: string;
    activeDialect: string;
    dailyGoalLabel: string;
    audioSetupTitle: string;
    audioSetupDesc: string;
    exportBackup: string;
    resetProgress: string;
    resetConfirm: string;
    hubTitle: string;
    hubDesc: string;
  };
}> = {
  ru: {
    appName: 'Тау Тил',
    tagline: 'Къарачай-малкъар тил бла адет',
    freeForever: '100% бесплатно · без сердечек · офлайн',
    common: {
      back: 'Назад',
      close: 'Закрыть',
    },
    tabs: {
      learn: 'Учёба',
      cinema: 'Кино',
      alphabet: 'Алфавит',
      culture: 'Тау Адет',
      games: 'Игры',
      audio: 'Аудио',
      dictionary: 'Словарь',
      profile: 'Профиль',
    },
    dialects: {
      karachay: 'Карачаевский (ч/дж)',
      balkar: 'Балкарский (ж/ц)',
      karachayShort: 'Къарачай',
      balkarShort: 'Малкъар',
      switchHint: 'Выбор активного диалекта',
      compareLabel: 'В другом диалекте:',
      balkarCRemark: 'В ц/з говоре (Малкъар):',
    },
    home: {
      srsDueTitle: 'Интервальное повторение',
      srsDueSubtitle: 'слов готовы к закреплению, чтобы не забыть',
      startReview: 'Повторить',
      allCaughtUp: 'Все изученные слова пока закреплены!',
      dailyGoal: 'Цель дня',
      xpToday: 'XP сегодня',
      lessonCount: 'урока',
      completed: 'Пройдено',
      startLesson: 'Начать',
      repeatLesson: 'Повторить',
      grammarNote: 'Заметка по языку',
      audioBannerTitle: 'Озвучка: готово к Fish Audio / носителю',
      audioBannerDesc: 'Сейчас работает голосовой синтез-помощник. Добавьте MP3 от носителя или из Fish Audio для идеального произношения.',
      freeNoHearts: 'Безлимитные уроки без сердечек и подписок',
      continueUp: 'Продолжить',
      nextUp: 'Следующий урок',
      allDone: 'Вся тропа пройдена! Повторяйте уроки и держите серию.',
      reviewCta: 'Повторить',
      reviewReady: 'слов ждут повторения',
      startBubble: 'Старт!',
      bonusTag: 'Сокровище',
      sectionLabel: 'Раздел',
    },
    cinema: {
      title: 'Тау Кино',
      subtitle: 'Фильмы и мультики на карачаево-балкарском',
      featured: 'Смотрим сегодня',
      all: 'Всё',
      cartoon: 'Мультики',
      film: 'Фильмы',
      tale: 'Сказки',
      song: 'Песни',
      soon: 'Скоро',
      soonDesc: 'Видео ещё загружается. Загляните позже!',
      watchNow: 'Смотреть',
      openLink: 'Открыть ссылку',
      noFile: 'Файл пока не добавлен',
      watched: 'Просмотрено',
      markWatched: 'Отметить просмотренным',
      guideTitle: 'Как добавить свои фильмы и мультики',
      guide1: '1. Положите .mp4 файл в папку public/video/ проекта (например nart1.mp4).',
      guide2: '2. Откройте файл src/data/cinema.ts и добавьте новую запись: название, описание и src: «./video/nart1.mp4».',
      guide3: '3. Залейте изменения в GitHub — так же, как файлы проекта.',
      guide4: '4. Запустите «Build Android APK»: видео вошьётся в приложение и будет работать офлайн.',
    },
    lesson: {
      exit: 'Выйти',
      stepChooseMeaning: 'Выберите правильный перевод',
      stepListenChoose: 'Послушайте и выберите фразу',
      stepBuildPhrase: 'Соберите фразу по словам',
      stepMatchPairs: 'Соедините пары слов',
      stepSpeakRepeat: 'Повторите вслух',
      tapToListen: 'Слушать',
      slowSpeed: 'Медленно 0.75×',
      check: 'Проверить',
      continue: 'Дальше',
      correct: 'Бек ахшы! Верно!',
      incorrect: 'Попробуем ещё раз позже в уроке',
      rightAnswer: 'Правильный ответ:',
      clearBuild: 'Сбросить',
      finishTitle: 'Урок завершён!',
      finishDesc: 'Отличная работа! Слова добавлены в умное повторение.',
      xpEarned: 'Получено XP',
      accuracy: 'Точность',
      wordsMastered: 'Слов в уроке',
      backToTree: 'К программе',
      srsRequeued: 'Слово вернётся для закрепления',
    },
    alphabet: {
      title: 'Карачаево-балкарский алфавит',
      subtitle: '37 знаков: русская кириллица + уникальные диграфы и огублённые гласные',
      filterAll: 'Все 37',
      filterUnique: 'Особые звуки',
      filterVowels: 'Гласные (8)',
      quizBtn: 'Тест на звуки',
      exampleWord: 'Пример слова',
      articulation: 'Как произносить',
      dialectNote: 'Карачай / Малкъар',
      listenSound: 'Озвучить',
    },
    culture: {
      title: 'Тау Адет и Намыс',
      subtitle: 'Кодекс горской чести, обычаи, кухня и предания Эльбруса',
      chaptersCompleted: 'глав изучено',
      proverbTitle: 'Народная мудрость (Нарт сёз)',
      takeQuiz: 'Пройти квиз по главе',
      quizPassed: 'Глава пройдена',
      readTime: 'мин чтения',
      nextQuestion: 'Следующий вопрос',
      finishChapter: 'Завершить главу',
    },
    games: {
      title: 'Оюнла — Игры со словами',
      subtitle: 'Закрепляйте лексику и Тау Адет в офлайн-играх',
      bestScore: 'Рекорд',
      play: 'Играть',
      backToGames: 'К играм',
      wordRainTitle: 'Суу секиртме (Водопад слов)',
      wordRainDesc: 'Успейте выбрать перевод, пока карачаево-балкарское слово падает вниз.',
      wordSearchTitle: 'Сёз излеу (Поиск слов)',
      wordSearchDesc: 'Найдите скрытые слова на сетке букв — нажимая буквы по порядку.',
      duelTitle: 'Намыс Дуэль (vs Тау-Бот)',
      duelDesc: 'Быстрый поединок из 5 вопросов на знание слов и культуры Тау Адет.',
      score: 'Очки',
      lives: 'Попытки',
      gameOver: 'Игра окончена!',
      playAgain: 'Сыграть снова',
      foundWords: 'Найдено слов',
      duelYou: 'Вы',
      duelBot: 'Тау-Бот',
    },
    audio: {
      title: 'Аудиокурс (учим на слух)',
      subtitle: 'Удобно слушать и повторять вслух в дороге или на прогулке',
      playLesson: 'Запустить аудиоурок',
      pause: 'Пауза',
      nextSeg: 'Следующая фраза',
      prevSeg: 'Назад',
      speed: 'Скорость',
      repeatAfter: 'Пауза для повторения вслух',
      narratorPrompt: 'Диктор:',
      offlineAudioInfo: 'Если MP3 не загружены, работает встроенный диктор браузера/Android.',
    },
    dict: {
      title: 'Словарь и Библиотека',
      subtitle: 'Поиск по обоим диалектам и проверенные материалы',
      searchPlaceholder: 'Поиск слова на русском, карачаевском, балкарском, TR, EN...',
      wordsTab: 'Словарь',
      resourcesTab: 'Ресурсы',
      allUnits: 'Все темы',
      noResults: 'Ничего не найдено по вашему запросу',
      example: 'Пример:',
    },
    profile: {
      title: 'Профиль и Настройки',
      streakDays: 'Серия дней',
      freezesLeft: 'Заморозки',
      totalXp: 'Всего XP',
      wordsLearned: 'Слов в памяти',
      lessonsDone: 'Уроков пройдено',
      cultureDone: 'Глав Тау Адет',
      settings: 'Настройки обучения',
      interfaceLang: 'Язык интерфейса',
      activeDialect: 'Основной диалект',
      dailyGoalLabel: 'Дневная цель (XP)',
      audioSetupTitle: 'Как подключить свою озвучку (Fish Audio / носитель)',
      audioSetupDesc: 'В проекте лежит скрипт scripts/generate_audio_fish.py. Добавьте свой API-ключ Fish Audio — он создаст MP3 в public/audio/, которые вошьются прямо в APK.',
      exportBackup: 'Скачать копию прогресса (JSON)',
      resetProgress: 'Сбросить прогресс',
      resetConfirm: 'Сбросить весь прогресс обучения? Это действие нельзя отменить.',
      hubTitle: 'Разделы обучения',
      hubDesc: 'Алфавит, Тау Адет и аудиокурс живут здесь и в сундуках на тропе.',
    },
  },
  tr: {
    appName: 'Taw Til',
    tagline: 'Karaçay-Malkar dili ve Taw Adet',
    freeForever: '%100 ücretsiz · kalp sınırı yok · çevrimdışı',
    common: {
      back: 'Geri',
      close: 'Kapat',
    },
    tabs: {
      learn: 'Dersler',
      cinema: 'Sinema',
      alphabet: 'Alfabe',
      culture: 'Taw Adet',
      games: 'Oyunlar',
      audio: 'Sesli Kurs',
      dictionary: 'Sözlük',
      profile: 'Profil',
    },
    dialects: {
      karachay: 'Karaçayca (ç/c)',
      balkar: 'Balkarca (j/ts)',
      karachayShort: 'Karaçay',
      balkarShort: 'Malkar',
      switchHint: 'Aktif lehçeyi seçin',
      compareLabel: 'Diğer lehçede:',
      balkarCRemark: 'Ts/Z ağzında (Malkar):',
    },
    home: {
      srsDueTitle: 'Aralıklı Tekrar (SRS)',
      srsDueSubtitle: 'kelime unutmadan önce tekrar edilmeye hazır',
      startReview: 'Tekrar Et',
      allCaughtUp: 'Şimdilik tüm kelimeler taze!',
      dailyGoal: 'Günlük Hedef',
      xpToday: 'Bugünkü XP',
      lessonCount: 'ders',
      completed: 'Tamamlandı',
      startLesson: 'Başla',
      repeatLesson: 'Tekrarla',
      grammarNote: 'Dil Notu',
      audioBannerTitle: 'Seslendirme: Fish Audio / Anadil konuşuru hazır',
      audioBannerDesc: 'Şu an tarayıcı ses sentezi çalışıyor. Doğal telaffuz için Fish Audio veya anadil MP3 dosyaları eklenebilir.',
      freeNoHearts: 'Sınırsız ve reklamsız ücretsiz eğitim',
      continueUp: 'Devam Et',
      nextUp: 'Sonraki ders',
      allDone: 'Tüm yol bitti! Dersleri tekrar edip serini koru.',
      reviewCta: 'Tekrarla',
      reviewReady: 'kelime tekrar bekliyor',
      startBubble: 'Başla!',
      bonusTag: 'Hazine',
      sectionLabel: 'Bölüm',
    },
    cinema: {
      title: 'Taw Sinema',
      subtitle: 'Karaçay-Balkarca film ve çizgi filmler',
      featured: 'Bugün izliyoruz',
      all: 'Tümü',
      cartoon: 'Çizgi Film',
      film: 'Filmler',
      tale: 'Masallar',
      song: 'Türküler',
      soon: 'Yakında',
      soonDesc: 'Video henüz yükleniyor. Daha sonra tekrar bakın!',
      watchNow: 'İzle',
      openLink: 'Bağlantıyı aç',
      noFile: 'Dosya henüz eklenmedi',
      watched: 'İzlendi',
      markWatched: 'İzlendi olarak işaretle',
      guideTitle: 'Kendi film ve çizgi filmlerinizi nasıl eklersiniz',
      guide1: '1. .mp4 dosyasını projenin public/video/ klasörüne koyun (ör. nart1.mp4).',
      guide2: '2. src/data/cinema.ts dosyasını açıp yeni bir kayıt ekleyin: başlık, açıklama ve src: «./video/nart1.mp4».',
      guide3: '3. Değişiklikleri GitHub’a yükleyin.',
      guide4: '4. «Build Android APK» işlemini çalıştırın: video uygulamaya gömülür ve çevrimdışı çalışır.',
    },
    lesson: {
      exit: 'Çıkış',
      stepChooseMeaning: 'Doğru anlamı seçin',
      stepListenChoose: 'Dinleyin ve doğru ifadeyi seçin',
      stepBuildPhrase: 'Kelimelerle cümleyi kurun',
      stepMatchPairs: 'Kelime çiftlerini eşleştirin',
      stepSpeakRepeat: 'Sesli tekrar edin',
      tapToListen: 'Dinle',
      slowSpeed: 'Yavaş 0.75×',
      check: 'Kontrol Et',
      continue: 'Devam',
      correct: 'Bek axşı! Doğru!',
      incorrect: 'Ders içinde tekrar karşına çıkacak',
      rightAnswer: 'Doğru cevap:',
      clearBuild: 'Temizle',
      finishTitle: 'Ders Tamamlandı!',
      finishDesc: 'Harika! Kelimeler akıllı tekrar listene eklendi.',
      xpEarned: 'Kazanılan XP',
      accuracy: 'Doğruluk',
      wordsMastered: 'Dersteki kelimeler',
      backToTree: 'Programa Dön',
      srsRequeued: 'Kelime tekrar için sıraya alındı',
    },
    alphabet: {
      title: 'Karaçay-Balkar Alfabesi',
      subtitle: '37 harf ve ikili işaret: Kiril temeli + özgün gırtlak ve ince ünlüler',
      filterAll: 'Tümü 37',
      filterUnique: 'Özgün Sesler',
      filterVowels: 'Ünlüler (8)',
      quizBtn: 'Ses Testi',
      exampleWord: 'Örnek Kelime',
      articulation: 'Telaffuz',
      dialectNote: 'Karaçay / Malkar',
      listenSound: 'Dinle',
    },
    culture: {
      title: 'Taw Adet ve Namıs',
      subtitle: 'Kafkas onur kuralları, misafirperverlik, mutfak ve Elbruz kültürü',
      chaptersCompleted: 'bölüm tamamlandı',
      proverbTitle: 'Atasözü (Nart Söz)',
      takeQuiz: 'Bölüm Testini Çöz',
      quizPassed: 'Bölüm Tamamlandı',
      readTime: 'dk okuma',
      nextQuestion: 'Sonraki Soru',
      finishChapter: 'Bölümü Bitir',
    },
    games: {
      title: 'Oyunlar — Kelime Oyunları',
      subtitle: 'Kelimeleri ve Taw Adet bilgisini çevrimdışı oyunlarla pekiştir',
      bestScore: 'En Yüksek',
      play: 'Oyna',
      backToGames: 'Oyunlara Dön',
      wordRainTitle: 'Kelime Yağmuru',
      wordRainDesc: 'Kelime yere düşmeden doğru çeviriyi seç!',
      wordSearchTitle: 'Kelime Avı',
      wordSearchDesc: 'Harf tablosunda gizlenmiş Karaçay-Balkar kelimelerini bul.',
      duelTitle: 'Namıs Düellosu (vs Taw-Bot)',
      duelDesc: 'Kelime ve kültür bilgisinde 5 soruluk hızlı düello.',
      score: 'Puan',
      lives: 'Hak',
      gameOver: 'Oyun Bitti!',
      playAgain: 'Tekrar Oyna',
      foundWords: 'Bulunan Kelimeler',
      duelYou: 'Sen',
      duelBot: 'Taw-Bot',
    },
    audio: {
      title: 'Sesli Kurs (Dinle ve Konuş)',
      subtitle: 'Yolda veya yürüyüşte eller serbest dinleyip tekrar etmek için',
      playLesson: 'Dersi Başlat',
      pause: 'Duraklat',
      nextSeg: 'Sonraki',
      prevSeg: 'Önceki',
      speed: 'Hız',
      repeatAfter: 'Sesli tekrar süresi',
      narratorPrompt: 'Anlatıcı:',
      offlineAudioInfo: 'MP3 dosyaları eklenene kadar cihaz ses sentezi kullanılır.',
    },
    dict: {
      title: 'Sözlük ve Kaynaklar',
      subtitle: 'Her iki lehçede arama ve seçilmiş öğrenme kaynakları',
      searchPlaceholder: 'Rusça, Karaçayca, Balkarca, TR veya EN ara...',
      wordsTab: 'Sözlük',
      resourcesTab: 'Kaynaklar',
      allUnits: 'Tüm Konular',
      noResults: 'Sonuç bulunamadı',
      example: 'Örnek:',
    },
    profile: {
      title: 'Profil ve Ayarlar',
      streakDays: 'Gün Serisi',
      freezesLeft: 'Seri Dondurma',
      totalXp: 'Toplam XP',
      wordsLearned: 'Öğrenilen Kelime',
      lessonsDone: 'Biten Dersler',
      cultureDone: 'Taw Adet Bölümü',
      settings: 'Öğrenme Ayarları',
      interfaceLang: 'Arayüz Dili',
      activeDialect: 'Ana Lehçe',
      dailyGoalLabel: 'Günlük Hedef (XP)',
      audioSetupTitle: 'Kendi Sesini Ekle (Fish Audio / Anadil)',
      audioSetupDesc: 'scripts/generate_audio_fish.py ile Fish Audio API kullanarak tüm dersler için çevrimdışı MP3 üretebilirsiniz.',
      exportBackup: 'İlerlemeyi İndir (JSON)',
      resetProgress: 'İlerlemeyi Sıfırla',
      resetConfirm: 'Tüm öğrenme ilerlemesi sıfırlansın mı?',
      hubTitle: 'Öğrenme bölümleri',
      hubDesc: 'Alfabe, Taw Adet ve sesli kurs burada ve yoldaki sandıklarda.',
    },
  },
  en: {
    appName: 'Taw Til',
    tagline: 'Karachay-Balkar language & Taw Adet',
    freeForever: '100% free · no hearts · works offline',
    common: {
      back: 'Back',
      close: 'Close',
    },
    tabs: {
      learn: 'Learn',
      cinema: 'Cinema',
      alphabet: 'Alphabet',
      culture: 'Taw Adet',
      games: 'Games',
      audio: 'Audio',
      dictionary: 'Dictionary',
      profile: 'Profile',
    },
    dialects: {
      karachay: 'Karachay (ch/dzh)',
      balkar: 'Balkar (zh/ts)',
      karachayShort: 'Karachay',
      balkarShort: 'Malkar',
      switchHint: 'Choose active dialect',
      compareLabel: 'In other dialect:',
      balkarCRemark: 'In Ts/Z subdialect (Malkar):',
    },
    home: {
      srsDueTitle: 'Spaced Repetition (SRS)',
      srsDueSubtitle: 'words ready for review right before you forget',
      startReview: 'Review Now',
      allCaughtUp: 'All learned words are fresh!',
      dailyGoal: 'Daily Goal',
      xpToday: 'XP Today',
      lessonCount: 'lessons',
      completed: 'Done',
      startLesson: 'Start',
      repeatLesson: 'Practice',
      grammarNote: 'Language Note',
      audioBannerTitle: 'Audio: Ready for Fish Audio / Native recordings',
      audioBannerDesc: 'Currently using built-in speech fallback. Drop native or Fish Audio MP3s into public/audio/ for authentic studio voices.',
      freeNoHearts: 'Unlimited free lessons — no hearts, no paywall',
      continueUp: 'Continue',
      nextUp: 'Next lesson',
      allDone: 'Whole trail complete! Keep repeating lessons and protect your streak.',
      reviewCta: 'Review',
      reviewReady: 'words waiting for review',
      startBubble: 'Start!',
      bonusTag: 'Chest',
      sectionLabel: 'Section',
    },
    cinema: {
      title: 'Taw Cinema',
      subtitle: 'Films and cartoons in Karachay-Balkar',
      featured: 'Watching today',
      all: 'All',
      cartoon: 'Cartoons',
      film: 'Films',
      tale: 'Tales',
      song: 'Songs',
      soon: 'Soon',
      soonDesc: 'This video is still uploading. Check back later!',
      watchNow: 'Watch',
      openLink: 'Open link',
      noFile: 'No file added yet',
      watched: 'Watched',
      markWatched: 'Mark as watched',
      guideTitle: 'How to add your own films & cartoons',
      guide1: '1. Drop your .mp4 file into the project’s public/video/ folder (e.g. nart1.mp4).',
      guide2: '2. Open src/data/cinema.ts and add a new entry: title, description and src: “./video/nart1.mp4”.',
      guide3: '3. Upload the changes to GitHub.',
      guide4: '4. Run “Build Android APK”: the video gets bundled into the app and plays offline.',
    },
    lesson: {
      exit: 'Exit',
      stepChooseMeaning: 'Select the right translation',
      stepListenChoose: 'Listen and choose the phrase',
      stepBuildPhrase: 'Build the phrase word by word',
      stepMatchPairs: 'Match the word pairs',
      stepSpeakRepeat: 'Say it out loud',
      tapToListen: 'Listen',
      slowSpeed: 'Slow 0.75×',
      check: 'Check',
      continue: 'Continue',
      correct: 'Bek akhshy! Correct!',
      incorrect: 'This word will return before the lesson ends',
      rightAnswer: 'Correct answer:',
      clearBuild: 'Clear',
      finishTitle: 'Lesson Complete!',
      finishDesc: 'Great job! Words have been scheduled in your SRS memory queue.',
      xpEarned: 'XP Earned',
      accuracy: 'Accuracy',
      wordsMastered: 'Words in Lesson',
      backToTree: 'Back to Course',
      srsRequeued: 'Word queued again for review',
    },
    alphabet: {
      title: 'Karachay-Balkar Alphabet',
      subtitle: '37 letters & digraphs: Cyrillic script + unique uvular & front-rounded sounds',
      filterAll: 'All 37',
      filterUnique: 'Special Sounds',
      filterVowels: 'Vowels (8)',
      quizBtn: 'Sound Quiz',
      exampleWord: 'Example Word',
      articulation: 'Pronunciation',
      dialectNote: 'Karachay / Balkar',
      listenSound: 'Play Sound',
    },
    culture: {
      title: 'Taw Adet & Namys',
      subtitle: 'Code of mountain honor, hospitality, cuisine, and Elbrus heritage',
      chaptersCompleted: 'chapters completed',
      proverbTitle: 'Traditional Proverb',
      takeQuiz: 'Take Chapter Quiz',
      quizPassed: 'Completed',
      readTime: 'min read',
      nextQuestion: 'Next Question',
      finishChapter: 'Complete Chapter',
    },
    games: {
      title: 'Oyunla — Word Games',
      subtitle: 'Practice vocabulary and Taw Adet through offline mini-games',
      bestScore: 'Best',
      play: 'Play',
      backToGames: 'All Games',
      wordRainTitle: 'Word Rain',
      wordRainDesc: 'Pick the correct translation before the Karachay-Balkar word hits the ground.',
      wordSearchTitle: 'Word Search',
      wordSearchDesc: 'Spot hidden words in the Cyrillic grid by tapping letters in sequence.',
      duelTitle: 'Namys Duel (vs Taw-Bot)',
      duelDesc: 'Fast 5-question duel testing vocabulary and Taw Adet knowledge.',
      score: 'Score',
      lives: 'Lives',
      gameOver: 'Game Over!',
      playAgain: 'Play Again',
      foundWords: 'Words Found',
      duelYou: 'You',
      duelBot: 'Taw-Bot',
    },
    audio: {
      title: 'Audio Course (Hands-Free)',
      subtitle: 'Listen and speak out loud during your commute or walk',
      playLesson: 'Play Lesson',
      pause: 'Pause',
      nextSeg: 'Next',
      prevSeg: 'Prev',
      speed: 'Speed',
      repeatAfter: 'Pause to repeat aloud',
      narratorPrompt: 'Narrator:',
      offlineAudioInfo: 'Uses built-in device speech until offline MP3s are added.',
    },
    dict: {
      title: 'Dictionary & Library',
      subtitle: 'Search across both dialects plus curated learning resources',
      searchPlaceholder: 'Search in Karachay, Balkar, Russian, Turkish, or English...',
      wordsTab: 'Dictionary',
      resourcesTab: 'Resources',
      allUnits: 'All Units',
      noResults: 'No matching entries found',
      example: 'Example:',
    },
    profile: {
      title: 'Profile & Settings',
      streakDays: 'Day Streak',
      freezesLeft: 'Streak Freezes',
      totalXp: 'Total XP',
      wordsLearned: 'Words in SRS',
      lessonsDone: 'Lessons Done',
      cultureDone: 'Taw Adet Read',
      settings: 'Learning Preferences',
      interfaceLang: 'Interface Language',
      activeDialect: 'Primary Dialect',
      dailyGoalLabel: 'Daily Goal (XP)',
      audioSetupTitle: 'Add Custom Voiceovers (Fish Audio / Native)',
      audioSetupDesc: 'Use scripts/generate_audio_fish.py with your Fish Audio API key to generate offline MP3s in public/audio/ bundled straight into the APK.',
      exportBackup: 'Download Progress Backup (JSON)',
      resetProgress: 'Reset Progress',
      resetConfirm: 'Reset all learning progress? This cannot be undone.',
      hubTitle: 'Learning sections',
      hubDesc: 'Alphabet, Taw Adet and the audio course live here and in trail chests.',
    },
  },
};
