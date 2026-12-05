import { CultureChapter } from '../types';

export const CULTURE_CHAPTERS: CultureChapter[] = [
  {
    id: 'cult_1_taw_adet',
    order: 1,
    codeName: 'Тау Адет',
    title: {
      ru: 'Тау Адет — кодекс горской чести',
      tr: 'Taw Adet — Dağlı Onur Yasası',
      en: 'Taw Adet — The Mountain Code of Honor',
    },
    subtitle: {
      ru: '«Знаешь обычай — поступай по обычаю; не знаешь — поступай по совести»',
      tr: '«Adeti biliyorsan adete göre, bilmiyorsan vicdana göre davran»',
      en: '“If you know the custom, follow it; if not, follow your conscience”',
    },
    motif: 'shield',
    readMinutes: 3,
    paragraphs: [
      {
        ru: 'Тау Адет (буквально «горный обычай») — это многовековая система неписаных нравственных законов карачаевцев и балкарцев. В неё входят Адеб (воспитание и почтительность), Адет/Намыс (нормы поведения в обществе) и Ёзден Адет (кодекс достоинства и верности слову).',
        tr: 'Taw Adet (kelime anlamıyla "Dağ Adeti"), Karaçay ve Balkar halkının yüzyıllardır yaşattığı yazısız ahlak ve görgü sistemidir. Edep (terbiye ve saygı), Namıs (toplumsal onur) ve Özden Adet (sözüne sadakat ve yiğitlik) bu bütünün temel direkleridir.',
        en: 'Taw Adet ("Mountain Custom") is the centuries-old unwritten ethical code of the Karachay and Balkar peoples. It encompasses Adeb (upbringing and respect), Namys (social honor), and Özden Adet (integrity and keeping one’s word).',
      },
      {
        ru: 'Сердцем Тау Адет является понятие Намыс — внутреннее достоинство, которое не зависит от богатства. Горцы верили: потерявший имущество может нажить его вновь, но потерявший намыс теряет лицо перед всем родом.',
        tr: 'Taw Adet’in kalbinde Namıs kavramı yer alır: zenginliğe değil, kişiliğe bağlı içsel onur. Atalarımız malın yeniden kazanılabileceğini, ancak namıs ve şerefin korunması gereken en büyük miras olduğunu söylerdi.',
        en: 'At the heart of Taw Adet lies Namys — inner dignity independent of wealth. Lost property can be rebuilt, elders taught, but honor and one’s good name must be guarded above all.',
      },
    ],
    proverb: {
      karachay: 'Адет билсенг — адетге кёре, билмесенг — бетге кёре.',
      balkar: 'Адет билсенг — адетге кёре, билмесенг — бетге кёре.',
      meaning: {
        ru: 'Знаешь обычай — поступай по обычаю, не знаешь — поступай по совести.',
        tr: 'Adeti biliyorsan adete göre, bilmiyorsan vicdana (yüze) göre davran.',
        en: 'If you know the custom, act by custom; if you don’t, act by conscience.',
      },
    },
    quiz: [
      {
        id: 'c1_q1',
        question: {
          ru: 'Как переводится выражение «Тау Адет»?',
          tr: '«Taw Adet» ifadesi ne anlama gelir?',
          en: 'What does "Taw Adet" literally mean?',
        },
        options: [
          { ru: 'Горский обычай / закон гор', tr: 'Dağ adeti / dağ töresi', en: 'Mountain custom' },
          { ru: 'Свадебный танец', tr: 'Düğün dansı', en: 'Wedding dance' },
          { ru: 'Зимнее пастбище', tr: 'Kışlak otlak', en: 'Winter pasture' },
        ],
        correctIndex: 0,
        explanation: {
          ru: '«Тау» — гора, «адет» — обычай, норма поведения.',
          tr: '«Тау» dağ, «адет» ise töre/gelenek demektir.',
          en: '«Тау» means mountain and «адет» means custom.',
        },
      },
      {
        id: 'c1_q2',
        question: {
          ru: 'Что советует поговорка, если человек не знает конкретного обычая?',
          tr: 'Atasözüne göre kişi bir adeti bilmiyorsa nasıl davranmalıdır?',
          en: 'According to the proverb, what should you follow if you do not know a specific custom?',
        },
        options: [
          { ru: 'Промолчать и уйти', tr: 'Susup gitmeli', en: 'Leave silently' },
          { ru: 'Поступить по совести и чести', tr: 'Vicdan ve edebe göre davranmalı', en: 'Act according to conscience' },
          { ru: 'Спросить плату за совет', tr: 'Ücret istemeli', en: 'Demand payment' },
        ],
        correctIndex: 1,
        explanation: {
          ru: '«Бетге кёре» означает «по совести, не теряя лица».',
          tr: '«Бетге кёре» vicdana ve onura yakışır şekilde demektir.',
          en: '«Бетге кёре» means acting by conscience and dignity.',
        },
      },
    ],
  },
  {
    id: 'cult_2_qonaq',
    order: 2,
    codeName: 'Къонакъбайлыкъ',
    title: {
      ru: 'Къонакъбайлыкъ — священный закон гостеприимства',
      tr: 'Konakbaylık — Kutsal Misafirperverlik',
      en: 'Qonaqbaylyq — Sacred Hospitality',
    },
    subtitle: {
      ru: 'Гость в доме — посланник благодати и неприкосновенная честь хозяина',
      tr: 'Misafir evin bereketi ve ev sahibinin namusudur',
      en: 'A guest is a blessing and the host’s sacred trust',
    },
    motif: 'hearth',
    readMinutes: 3,
    paragraphs: [
      {
        ru: 'У карачаевцев и балкарцев для гостей издавна отводилась лучшая комната или отдельный гостевой домик — «къонакъ юй» (кунацкая). Встречая путника, хозяин не спрашивал сразу, кто он и зачем едет: сначала гостя нужно было согреть, накормить лучшей пищей и дать отдохнуть.',
        tr: 'Karaçay ve Balkarlarda misafirler için evin en güzel odası ya da ayrı bir «къонакъ юй» (misafir evi) ayrılırdı. Gelen yolcuya hemen kim olduğu veya nereye gittiği sorulmaz; önce ağırlanır, en iyi yemekler ikram edilirdi.',
        en: 'Karachays and Balkars traditionally kept their finest room or a separate guest house («къонакъ юй») ready for visitors. A traveler was never questioned immediately upon arrival — first came warmth, food, and rest.',
      },
      {
        ru: 'Особой формой дружбы было куначество — побратимство с гостем из другого рода или даже другого народа. Попробовав угощение из одной чаши и дав слово верности, кунаки становились как родные братья и защищали друг друга в любую трудную минуту.',
        tr: 'Dostluğun en derin biçimi «kunaklık» (kardeşlik bağı) idi. Aynı kaseden içip söz veren dostlar öz kardeş gibi olur, zor günde birbirini korurdu.',
        en: 'Close guest-friends became lifelong sworn brothers (kunaq), bound to protect and support one another across clans and communities.',
      },
    ],
    proverb: {
      karachay: 'Къонакъ келсе — къут келир.',
      balkar: 'Къонакъ келсе — къут келир.',
      meaning: {
        ru: 'Придёт гость — придёт благодать (счастье и достаток).',
        tr: 'Misafir gelirse eve bereket ve kut gelir.',
        en: 'When a guest arrives, blessing arrives with them.',
      },
    },
    quiz: [
      {
        id: 'c2_q1',
        question: {
          ru: 'Как назывался отдельный гостевой дом или лучшая комната для гостя?',
          tr: 'Misafirler için ayrılan özel oda veya eve ne ad verilirdi?',
          en: 'What was the traditional guest house or room called?',
        },
        options: [
          { ru: 'Къонакъ юй', tr: 'Къонакъ юй', en: 'Qonaq üy' },
          { ru: 'Тау башы', tr: 'Тау башы', en: 'Taw bashy' },
          { ru: 'Сабан той', tr: 'Сабан той', en: 'Saban toy' },
        ],
        correctIndex: 0,
        explanation: {
          ru: 'Къонакъ (гость) + юй (дом) = «къонакъ юй» (кунацкая).',
          tr: 'Къонакъ (misafir) + юй (ev) = къонакъ юй.',
          en: 'Qonaq (guest) + üy (house) = qonaq üy.',
        },
      },
      {
        id: 'c2_q2',
        question: {
          ru: 'Что хозяин должен был сделать для гостя в первую очередь?',
          tr: 'Ev sahibi misafir geldiğinde ilk olarak ne yapardı?',
          en: 'What did the host do first when a guest arrived?',
        },
        options: [
          { ru: 'Расспросить о целях визита', tr: 'Neden geldiğini sorgulamak', en: 'Question their purpose' },
          { ru: 'Усадить, угостить и дать отдохнуть без лишних расспросов', tr: 'Sorgusuz sualsiz ağırlamak ve ikramda bulunmak', en: 'Seat, feed, and let them rest without questioning' },
          { ru: 'Проверить документы', tr: 'Belgelerini istemek', en: 'Check papers' },
        ],
        correctIndex: 1,
        explanation: {
          ru: 'По этикету задавать гостю личные вопросы до угощения считалось невежливым.',
          tr: 'Adete göre misafir dinlenip yemek yemeden soru sormak ayıp sayılırdı.',
          en: 'Etiquette forbade questioning a guest before offering food and rest.',
        },
      },
    ],
  },
  {
    id: 'cult_3_elders',
    order: 3,
    codeName: 'Уллулагъа сый',
    title: {
      ru: 'Уллулагъа сый — почтение к старшим',
      tr: 'Ullulağa Sıy — Büyüklere Saygı',
      en: 'Ullulagha Syy — Respect for Elders',
    },
    subtitle: {
      ru: 'Возраст и мудрость выше звания и богатства',
      tr: 'Yaş ve bilgelik her türlü makamdan üstündür',
      en: 'Age and wisdom stand above rank and wealth',
    },
    motif: 'sun',
    readMinutes: 2,
    paragraphs: [
      {
        ru: 'Когда в комнату входил старший по возрасту человек — мужчина или женщина — все присутствующие младшие вставали в знак почтения. Младший никогда не садился, не перебивал, не повышал голос и не переходил дорогу старшему.',
        tr: 'Odaya yaşça büyük biri girdiğinde herkes saygıyla ayağa kalkardı. Küçükler büyüklerin sözünü kesmez, yüksek sesle konuşmaz ve büyüklerin yolunu kesmezdi.',
        en: 'Whenever an elder entered a room, younger people rose out of respect. Younger speakers did not interrupt, raise their voices, or cross an elder’s path.',
      },
      {
        ru: 'Даже прощаясь или благодаря старшего, в карачаево-балкарском языке обязательно используют форму на «Вы» (-гъыз / -сыз): «Сау болугъуз!», «Сау къалыгъыз!». Благословение старших — «уллуну алгъышы» — считалось величайшей поддержкой в жизни.',
        tr: 'Büyüklere hitapta daima saygı eki (-гъыз / -сыз) kullanılır: «Сау болугъуз!». Büyüklerin hayır duası («уллуну алгъышы») en büyük destek sayılırdı.',
        en: 'Respectful plural endings (-гъыз / -сыз) are always used with elders, and receiving an elder’s blessing («уллуну алгъышы») is treasured above gold.',
      },
    ],
    proverb: {
      karachay: 'Уллугъа сый берсенг — кесинг да сый кёрюрсе.',
      balkar: 'Уллугъа сый берсенг — кесинг да сый кёрюрсе.',
      meaning: {
        ru: 'Окажешь почёт старшему — и сам будешь в почёте.',
        tr: 'Büyüğe saygı gösterirsen kendin de saygı görürsün.',
        en: 'Honor your elders, and you too shall be honored.',
      },
    },
    quiz: [
      {
        id: 'c3_q1',
        question: {
          ru: 'Как следует сказать «Спасибо» человеку старшего возраста?',
          tr: 'Bir büyüğe "Teşekkür ederim" nasıl denir?',
          en: 'How should you thank an elder?',
        },
        options: [
          { ru: 'Сау бол!', tr: 'Сау бол!', en: 'Saw bol!' },
          { ru: 'Сау болугъуз!', tr: 'Сау болугъуз!', en: 'Saw boluğuz!' },
          { ru: 'Огъай!', tr: 'Огъай!', en: 'Oğay!' },
        ],
        correctIndex: 1,
        explanation: {
          ru: 'Аффикс -угъуз делает благодарность уважительной.',
          tr: '-угъуз eki saygılı "Siz" hitabını verir.',
          en: 'The suffix -угъуз marks polite respect.',
        },
      },
    ],
  },
  {
    id: 'cult_4_family',
    order: 4,
    codeName: 'Тукъум бла юйюр',
    title: {
      ru: 'Тукъум бла юйюр — род и семья',
      tr: 'Tukum ve Üyür — Soy ve Aile',
      en: 'Tuqum & Üyür — Clan and Family',
    },
    subtitle: {
      ru: 'Знание семи колен предков и взаимовыручка рода',
      tr: 'Yedi kuşak atasını bilmek ve akraba dayanışması',
      en: 'Knowing seven generations and clan solidarity',
    },
    motif: 'scroll',
    readMinutes: 3,
    paragraphs: [
      {
        ru: 'Род (тукъум) для карачаевцев и балкарцев — это опора человека. С детства ребёнка учили знать имена своих предков до седьмого колена («джети ата» / «жети ата»), уважать старших братьев и защищать честь сестёр и матери.',
        tr: 'Karaçay ve Balkarlarda soy («тукъум») insanın dayanağıdır. Çocuklara küçük yaştan itibaren yedi atası («джети/жети ата») öğretilir, kardeşlik ve aile bağları kutsal tutulurdu.',
        en: 'The clan («тукъум») is a person’s anchor. Children learned their ancestors back seven generations («джети/жети ата») and upheld family solidarity.',
      },
      {
        ru: 'В языке ярко отражена разница в диалектах даже в самых близких словах: в Карачае брат — «къарнаш», а в Балкарии чаще «къарындаш»; в Карачае отец — «эта» или «ата», в Балкарии — «ата». Но смысл един: родство — свято.',
        tr: 'Akrabalık sözlerinde tatlı lehçe farkları vardır: Karaçayca «къарнаш», Balkarca «къарындаш» (kardeş). Ama anlam aynıdır: aile bağı kutsaldır.',
        en: 'Close family words show gentle dialect color: Karachay «къарнаш» vs. Balkar «къарындаш» (brother), united by one shared bond.',
      },
    ],
    proverb: {
      karachay: 'Бирлик бар джерде — тирлик барды.',
      balkar: 'Бирлик бар жерде — тирлик барды.',
      meaning: {
        ru: 'Где есть единство — там есть жизнь и достаток.',
        tr: 'Birlik olan yerde dirlik (bereket) vardır.',
        en: 'Where there is unity, there is life and prosperity.',
      },
    },
    quiz: [
      {
        id: 'c4_q1',
        question: {
          ru: 'Что означает слово «тукъум»?',
          tr: '«Тукъум» kelimesi ne anlama gelir?',
          en: 'What does «тукъум» mean?',
        },
        options: [
          { ru: 'Род, фамилия', tr: 'Soy, sülale', en: 'Clan, family lineage' },
          { ru: 'Высокий перевал', tr: 'Yüksek geçit', en: 'High mountain pass' },
          { ru: 'Медный кувшин', tr: 'Bakır testi', en: 'Copper pitcher' },
        ],
        correctIndex: 0,
        explanation: {
          ru: 'Тукъум — род, фамильная ветвь.',
          tr: 'Тукъум, soy ve aile kökünü ifade eder.',
          en: 'Tuqum means clan or lineage.',
        },
      },
    ],
  },
  {
    id: 'cult_5_cuisine',
    order: 5,
    codeName: 'Хычин бла айран',
    title: {
      ru: 'Кухня гор: хычины, айран и тузлукъ',
      tr: 'Dağ Mutfağı: Hıçin, Ayran ve Tuzluk',
      en: 'Mountain Kitchen: Khychin & Ayran',
    },
    subtitle: {
      ru: 'Круглое солнце на сковороде и напиток долгожителей',
      tr: 'Tavada güneş gibi hıçin ve uzun ömür içeceği ayran',
      en: 'Sun-shaped flatbreads and the drink of longevity',
    },
    motif: 'kettle',
    readMinutes: 3,
    paragraphs: [
      {
        ru: 'Хычин — визитная карточка карачаево-балкарского стола. В Балкарии его пекут из тончайшего пресного теста на сухой сковороде и обильно смазывают сливочным маслом; в Карачае любят и пышные дрожжевые хычины с мясом или сыром и картофелем.',
        tr: 'Hıçin, Karaçay-Balkar sofrasının baş tacıdır. Balkar hıçini incecik açılıp yağsız sacda pişirilir ve tereyağıyla yağlanır; Karaçayda ise etli veya patates-peynirli kabarık hıçinler de meşhurdur.',
        en: 'Khychin is the crown jewel of the table: paper-thin dry-griddled flatbreads brushed with butter in Balkaria, and lush pan-fried or oven-baked pies in Karachay.',
      },
      {
        ru: 'Обязательный спутник трапезы — густой горный айран (в разбавленном виде для утоления жажды — «суусаб») и острый соус «тузлукъ». Перед едой желают «Аш татлы болсун!», а после благодарят «Сау болугъуз!», слыша в ответ «Халал болсун!».',
        tr: 'Sofranın ayrılmaz parçası koyu yayla ayranı (su ile inceltilmişi «суусаб») ve sarımsaklı «тузлукъ» sosudur. Yemek öncesi «Аш татлы болсун!» denir.',
        en: 'Served alongside thick mountain ayran (or refreshing «суусаб») and garlic «тузлукъ» sauce, meals begin with «Аш татлы болсун!» and end with «Халал болсун!».',
      },
    ],
    proverb: {
      karachay: 'Аш бергеннге — алгъыш.',
      balkar: 'Аш бергеннге — алгъыш.',
      meaning: {
        ru: 'Угостившему хлебом-солью — благодарность и благословение.',
        tr: 'Aş verene hayır dua (alkış) edilir.',
        en: 'To the one who shares food goes gratitude and blessing.',
      },
    },
    quiz: [
      {
        id: 'c5_q1',
        question: {
          ru: 'Как называется освежающий напиток из айрана с водой?',
          tr: 'Su ile inceltilen ferahlatıcı ayran içeceğine ne denir?',
          en: 'What is the refreshing water-diluted ayran drink called?',
        },
        options: [
          { ru: 'Суусаб', tr: 'Suusab (Суусаб)', en: 'Suusab' },
          { ru: 'Намыс', tr: 'Namıs', en: 'Namys' },
          { ru: 'Къобуз', tr: 'Kobuz', en: 'Qobuz' },
        ],
        correctIndex: 0,
        explanation: {
          ru: '«Суусаб» (суу — вода) прекрасно утоляет жажду в горах.',
          tr: '«Суусаб» dağlarda susuzluğu gideren en güzel içecektir.',
          en: '«Суусаб» quenches thirst on mountain trails.',
        },
      },
    ],
  },
  {
    id: 'cult_6_mingi_taw',
    order: 6,
    codeName: 'Минги Тау',
    title: {
      ru: 'Минги Тау — Вечная Гора (Эльбрус)',
      tr: 'Mingi Taw — Ebedî Dağ (Elbruz)',
      en: 'Mingi Taw — The Eternal Mountain (Elbrus)',
    },
    subtitle: {
      ru: 'Двуглавый символ карачаевцев и балкарцев',
      tr: 'Karaçay ve Balkar halkının iki zirveli simgesi',
      en: 'The twin-peaked symbol of Karachay & Balkaria',
    },
    motif: 'peaks',
    readMinutes: 2,
    paragraphs: [
      {
        ru: 'Эльбрус — высочайшая вершина Европы и Кавказа (5642 м) — расположен прямо в сердце исторической земли карачаевцев и балкарцев. Народное название горы — Минги Тау («Вечная гора» или «Тысячелетие/неугасимая гора»).',
        tr: 'Avrupa ve Kafkasya’nın en yüksek zirvesi olan Elbruz (5642 m), Karaçay-Balkar yurdunun tam kalbindedir. Halk dilindeki adı «Минги Тау»dur (Ebedî Dağ).',
        en: 'Mount Elbrus (5,642 m), Europe’s highest peak, stands at the heart of the Karachay-Balkar homeland and is known natively as Mingi Taw — "The Eternal Mountain."',
      },
      {
        ru: 'К вершине относились с благоговением: в песнях и алгъышах часто желают, чтобы слава и достоинство человека стояли так же твёрдо и высоко, как Минги Тау.',
        tr: 'Türkü ve alkışlarda insanın onurunun da Mingi Taw gibi yüce ve sarsılmaz olması dilenir.',
        en: 'Songs and blessings wish for a person’s dignity to stand as tall and steadfast as Mingi Taw.',
      },
    ],
    proverb: {
      karachay: 'Минги Тау кибик бийик бол!',
      balkar: 'Минги Тау кибик бийик бол!',
      meaning: {
        ru: 'Будь высок духом, как Минги Тау!',
        tr: 'Mingi Taw (Elbruz) gibi yüce ol!',
        en: 'Stand as noble and tall as Mingi Taw!',
      },
    },
    quiz: [
      {
        id: 'c6_q1',
        question: {
          ru: 'Что означает название «Минги Тау»?',
          tr: '«Минги Тау» ismi ne anlama gelir?',
          en: 'What does "Mingi Taw" mean?',
        },
        options: [
          { ru: 'Вечная гора (Эльбрус)', tr: 'Ebedî Dağ (Elbruz)', en: 'Eternal Mountain (Elbrus)' },
          { ru: 'Тёплое море', tr: 'Sıcak deniz', en: 'Warm sea' },
          { ru: 'Быстрый ручей', tr: 'Hızlı dere', en: 'Swift stream' },
        ],
        correctIndex: 0,
        explanation: {
          ru: 'Минги Тау — традиционное карачаево-балкарское имя Эльбруса.',
          tr: 'Минги Тау, Elbruz Dağı’nın öz Karaçay-Balkar adıdır.',
          en: 'Mingi Taw is the native name of Mount Elbrus.',
        },
      },
    ],
  },
  {
    id: 'cult_7_narts',
    order: 7,
    codeName: 'Нартла',
    title: {
      ru: 'Нарт таурухла — богатырский эпос',
      tr: 'Nart Destanları — Kahramanlık Öyküleri',
      en: 'Nart Sagas — Heroic Legends',
    },
    subtitle: {
      ru: 'Ёрюзмек, Сатанай, Сосурук и мудрость древних сказителей',
      tr: 'Örüzmek, Satanay, Sosuruk ve kadim ozanların bilgeliği',
      en: 'Örüzmek, Satanay, Sosuruq, and ancient epic wisdom',
    },
    motif: 'bridle',
    readMinutes: 3,
    paragraphs: [
      {
        ru: 'Нартский эпос — величайшее устное наследие народов Кавказа. В карачаево-балкарских нартских сказаниях («Нарт таурухла») центральное место занимают мудрый предводитель Ёрюзмек, прозорливая и благородная Сатанай-бийче, кузнец Дебет и отважный Сосурук.',
        tr: 'Nart Destanları Kafkasya’nın ortak büyük mirasıdır. Karaçay-Balkar «Нарт таурухла» anlatılarında bilge önder Örüzmek, sağduyulu Satanay Biyçe, demirci Debet ve yiğit Sosuruk öne çıkar.',
        en: 'The Nart sagas («Нарт таурухла») celebrate heroic figures like wise leader Örüzmek, insightful Lady Satanay, blacksmith Debet, and valiant Sosuruq.',
      },
      {
        ru: 'Сила нарта в этих сказаниях — не только в мече и быстром скакуне, но прежде всего в верности слову, защите слабых и уважении к матери и народу.',
        tr: 'Destanlarda bir Nart’ın gücü sadece kılıcında değil; sözünde durmasında, zayıfı korumasında ve halkına bağlılığındadır.',
        en: 'A Nart hero’s true strength lies in keeping promises, defending the vulnerable, and serving the community.',
      },
    ],
    proverb: {
      karachay: 'Эр сёзюнде, къуш къанатында.',
      balkar: 'Эр сёзюнде, къуш къанатында.',
      meaning: {
        ru: 'Достоинство человека — в его слове, сила орла — в его крыле.',
        tr: 'Yiğit sözünde, kartal kanadında belli olur.',
        en: 'A person’s worth is in their word, just as an eagle’s strength is in its wings.',
      },
    },
    quiz: [
      {
        id: 'c7_q1',
        question: {
          ru: 'Кто из перечисленных является мудрой героиней карачаево-балкарского нартского эпоса?',
          tr: 'Karaçay-Balkar Nart destanlarının bilge kadın kahramanı kimdir?',
          en: 'Who is the wise heroine of the Karachay-Balkar Nart sagas?',
        },
        options: [
          { ru: 'Сатанай-бийче', tr: 'Satanay Biyçe', en: 'Satanay-Biyche' },
          { ru: 'Афродита', tr: 'Afrodit', en: 'Aphrodite' },
          { ru: 'Валькирия', tr: 'Valkyrie', en: 'Valkyrie' },
        ],
        correctIndex: 0,
        explanation: {
          ru: 'Сатанай-бийче — хранительница мудрости нартского народа.',
          tr: 'Satanay Biyçe, Nartların bilgelik ve akıl danışılan ana figürüdür.',
          en: 'Satanay-Biyche embodies wisdom and counsel in the Nart sagas.',
        },
      },
    ],
  },
  {
    id: 'cult_8_music',
    order: 8,
    codeName: 'Джыр бла тепсеу',
    title: {
      ru: 'Джыр бла тепсеу — песни, той и танец',
      tr: 'Cır ve Tepsew — Türküler, Düğün ve Dans',
      en: 'Dzhir & Tepsew — Songs, Toy & Dance',
    },
    subtitle: {
      ru: 'Къобуз, сыбызгъы и благородная пластика «Тюз тепсеу»',
      tr: 'Kobuz, sıbızğı ve asil «Tüz Tepsew» dansı',
      en: 'Qobuz, sybyzghy flute, and the noble Tüz Tepsew dance',
    },
    motif: 'harp',
    readMinutes: 2,
    paragraphs: [
      {
        ru: 'Праздник (той) у карачаевцев и балкарцев немыслим без танцевального круга, где строго соблюдается тау адет: движения сдержанные, гордые, без грубости. Главный парный танец — «Тюз тепсеу» (плавный танец достоинства), а также энергичная «Абезех» и круговой «Тёгерек».',
        tr: 'Düğün ve şenliklerde («той») dans halkası da Taw Adet ile yönetilir: zarif, vakur ve saygılı. En bilinen danslar ağırbaşlı «Тюз тепсеу» ve neşeli «Тёгерек»tir.',
        en: 'Celebrations («той») center around a respectful dance circle: the poised, dignified «Тюз тепсеу» and lively circle dances.',
      },
      {
        ru: 'Среди старинных инструментов особо ценятся гармоника «къобуз», свирель «сыбызгъы» и струнный «къыл къобуз». Старинные исторические песни («ийнарла» и «джырла» / «жырла») хранят память народа.',
        tr: 'Geleneksel çalgılar arasında «къобуз» (mızıka/akordeon), nefesli «сыбызгъы» ve yaylı «къыл къобуз» öne çıkar.',
        en: 'Beloved instruments include the accordion «къобуз», pastoral flute «сыбызгъы», and bowed «къыл къобуз».',
      },
    ],
    proverb: {
      karachay: 'Джыр билмеген — джюрек билмез.',
      balkar: 'Жыр билмеген — жюрек билмез.',
      meaning: {
        ru: 'Кто не чувствует песни — не поймёт и сердца.',
        tr: 'Türkü bilmeyen gönülden anlamaz.',
        en: 'One who knows no song cannot know the heart.',
      },
    },
    quiz: [
      {
        id: 'c8_q1',
        question: {
          ru: 'Как называется традиционный плавный парный танец достоинства?',
          tr: 'Geleneksel vakur ve zarif çift dansının adı nedir?',
          en: 'What is the traditional dignified couple dance called?',
        },
        options: [
          { ru: 'Тюз тепсеу', tr: 'Тюз тепсеу (Tüz tepsew)', en: 'Tüz tepsew' },
          { ru: 'Къонакъ юй', tr: 'Къонакъ юй', en: 'Qonaq üy' },
          { ru: 'Суусаб', tr: 'Суусаб', en: 'Suusab' },
        ],
        correctIndex: 0,
        explanation: {
          ru: '«Тюз тепсеу» — классический плавный танец карачаевцев и балкарцев.',
          tr: '«Тюз тепсеу» Karaçay ve Balkarların klasik zarif dansıdır.',
          en: '«Тюз тепсеу» is the classic graceful dance of honor.',
        },
      },
    ],
  },
];
