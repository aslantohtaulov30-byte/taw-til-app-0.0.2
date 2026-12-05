import { ResourceItem } from '../types';

export const RESOURCES_DATA: ResourceItem[] = [
  {
    id: 'res_karachay_com',
    category: 'dictionary',
    title: 'Karachay Dictionary — karachay.com (Davud Kaplan, CC BY 4.0)',
    subtitle: {
      ru: 'Обширный лексический корпус (20 000+ слов), тематические банки слов, идиомы и грамматические заметки (CC BY 4.0)',
      tr: 'Kapsamlı Karaçayca sözlük (20.000+ sözcük), tematik kelime bankaları ve deyimler (CC BY 4.0)',
      en: 'Comprehensive Karachay lexical database (20,000+ entries), themed word banks, and idioms (CC BY 4.0)',
    },
    url: 'https://karachay.com/',
    tag: 'Словарь · CC BY 4.0',
  },
  {
    id: 'res_1',
    category: 'dictionary',
    title: 'Карачаево-балкарско-русский словарь (Эльбрусоид)',
    subtitle: {
      ru: 'Фундаментальный онлайн-словарь и библиотека классических изданий',
      tr: 'Kapsamlı çevrimiçi Karaçay-Balkarca-Rusça sözlük ve kütüphane',
      en: 'Comprehensive Karachay-Balkar-Russian dictionary and library',
    },
    url: 'https://elbrusoid.org',
    tag: 'Словарь · PDF',
  },
  {
    id: 'res_2',
    category: 'textbook',
    title: '20 уроков по карачаево-балкарскому языку (А. Хапчаев)',
    subtitle: {
      ru: 'Пошаговый учебник грамматики: сингармонизм, падежи, числительные, глагольные времена',
      tr: 'Adım adım gramer kitabı: ünlü uyumu, hal ekleri, sayılar ve fiil zamanları',
      en: 'Step-by-step grammar course covering vowel harmony, cases, and verb tenses',
    },
    url: 'https://karachai.ucoz.ru',
    tag: 'Учебник',
  },
  {
    id: 'res_3',
    category: 'textbook',
    title: 'Малые языки России — грамматика карачаево-балкарского (ИЯз РАН)',
    subtitle: {
      ru: 'Академическое описание фонетики, морфологии и диалектов',
      tr: 'Akademik ses bilgisi, morfoloji ve lehçe açıklamaları',
      en: 'Academic reference on phonology, morphology, and dialects',
    },
    url: 'https://minlang.iling-ran.ru/language/karachaevo-balkarskiy-yazyk',
    tag: 'Грамматика',
  },
  {
    id: 'res_wikivoyage',
    category: 'dictionary',
    title: 'Karachay-Balkar Phrasebook (Wikivoyage)',
    subtitle: {
      ru: 'Базовый разговорник для путешественников: фразы, числа, дни, цвета, еда',
      tr: 'Gezginler için temel konuşma kılavuzu: cümleler, sayılar, günler ve yemekler',
      en: 'Travel phrasebook with core phrases, numbers, days, colors, and food',
    },
    url: 'https://en.wikivoyage.org/wiki/Karachay-Balkar_phrasebook',
    tag: 'Разговорник',
  },
  {
    id: 'res_4',
    category: 'media',
    title: 'Эпос «Нартла» (Нарт таурухла)',
    subtitle: {
      ru: 'Сборник героических сказаний карачаевского и балкарского народов',
      tr: 'Karaçay ve Balkar halklarının Nart destanları derlemesi',
      en: 'Collection of Karachay-Balkar Nart heroic sagas',
    },
    url: 'https://elbrusoid.org/library',
    tag: 'Литература',
  },
  {
    id: 'res_5',
    category: 'music',
    title: 'Къарачай-Малкъар народные песни (Ийнарла бла Джырла)',
    subtitle: {
      ru: 'Слушайте старинные и современные песни на родном языке для тренировки слуха',
      tr: 'Kulak alışkanlığı için geleneksel ve modern Karaçay-Balkar türküleri',
      en: 'Traditional and modern songs to train listening comprehension',
    },
    url: 'https://www.youtube.com/results?search_query=%D0%BA%D1%8A%D0%B0%D1%80%D0%B0%D1%87%D0%B0%D0%B9+%D0%B4%D0%B6%D1%8B%D1%80%D0%BB%D0%B0',
    tag: 'Аудио · Видео',
  },
];
