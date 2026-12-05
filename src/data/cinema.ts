import { CinemaItem } from '../types';

/**
 * Каталог раздела «Кино».
 * КАК ДОБАВИТЬ СВОЁ ВИДЕО:
 * 1) Положите .mp4 файл в папку public/video/ (например public/video/nart1.mp4).
 * 2) Добавьте ниже новую запись с полем src: './video/nart1.mp4'.
 * 3) Пересоберите APK через GitHub Actions — видео будет работать офлайн.
 * Если файла пока нет — поставьте comingSoon: true или дайте externalUrl на YouTube.
 */
export const CINEMA_ITEMS: CinemaItem[] = [
  {
    id: 'c_nart_cartoon',
    kind: 'cartoon',
    titleK: 'Нарт Ёрюзмек',
    title: { ru: 'Нарт Ёрюзмек (мультфильм)', tr: 'Nart Örüzmek (çizgi film)', en: 'Nart Örüzmek (cartoon)' },
    desc: {
      ru: 'Легенда о старшем нарте — с простыми фразами для начинающих.',
      tr: 'Başlangıç seviyesine uygun, sade cümlelerle Nart efsanesi.',
      en: 'A Nart saga legend told with simple beginner-friendly phrases.',
    },
    duration: '6:00',
    level: 'A0',
    poster: 0,
    comingSoon: true,
  },
  {
    id: 'c_elbrus_tale',
    kind: 'tale',
    titleK: 'Минги Тауну Джашы',
    title: { ru: 'Сын Минги Тау (сказка)', tr: 'Mingi Taw’unun Oğlu (masal)', en: 'Son of Mount Elbrus (tale)' },
    desc: {
      ru: 'Горская сказка об Эльбрусе: природа, животные, добрые пожелания.',
      tr: 'Elbruz konulu dağ masalı: doğa, hayvanlar ve iyi dilekler.',
      en: 'A mountain tale about Elbrus: nature, animals and blessings.',
    },
    duration: '8:30',
    level: 'A1',
    poster: 1,
    comingSoon: true,
  },
  {
    id: 'c_konak_film',
    kind: 'film',
    titleK: 'Къонакъбайлыкъ',
    title: { ru: 'Гостеприимство (короткометражка)', tr: 'Misafirperverlik (kısa film)', en: 'Hospitality (short film)' },
    desc: {
      ru: 'Короткий фильм о къонакъ юй — доме гостя и законах Тау Адета.',
      tr: 'Konuk evi ve Taw Adet üzerine kısa film.',
      en: 'A short film about the guest house and the laws of Taw Adet.',
    },
    duration: '12:00',
    level: 'A1',
    poster: 2,
    comingSoon: true,
  },
  {
    id: 'c_songs_kui',
    kind: 'song',
    titleK: 'Тау Джырла',
    title: { ru: 'Горские песни (сборник)', tr: 'Dağ Türküleri (derleme)', en: 'Mountain Songs (collection)' },
    desc: {
      ru: 'Песни на карачаево-балкарском: слушайте и подпевайте, разбирая слова.',
      tr: 'Karaçay-Balkarca türküler: dinleyin ve sözleri çözerek eşlik edin.',
      en: 'Songs in Karachay-Balkar: listen, sing along and pick up words.',
    },
    duration: '15:00',
    level: 'A2',
    poster: 3,
    comingSoon: true,
  },
  {
    id: 'c_salam_film',
    kind: 'film',
    titleK: 'Салам, Таулу!',
    title: { ru: 'Салам, горец! (семейный фильм)', tr: 'Selam, Dağlı! (aile filmi)', en: 'Hello, Mountaineer! (family film)' },
    desc: {
      ru: 'Тёплая семейная история: приветствия, застолье и алгъыши старших.',
      tr: 'Sıcak bir aile hikâyesi: selamlaşma, sofra ve büyüklerin alkışları.',
      en: 'A warm family story: greetings, festive table and elders’ blessings.',
    },
    duration: '24:00',
    level: 'A2',
    poster: 4,
    comingSoon: true,
  },
  {
    id: 'c_namys_cartoon',
    kind: 'cartoon',
    titleK: 'Намыс Джол',
    title: { ru: 'Дорога Намыса (мультсериал)', tr: 'Namıs Yolu (çizgi dizi)', en: 'Road of Namys (series)' },
    desc: {
      ru: 'Мультсериал для детей: каждая серия — один завет горской чести.',
      tr: 'Çocuklar için çizgi dizi: her bölüm bir dağ onuru öğüdü.',
      en: 'A kids’ series: each episode teaches one rule of mountain honor.',
    },
    duration: '5 × 4:00',
    level: 'A0',
    poster: 5,
    comingSoon: true,
  },
];
