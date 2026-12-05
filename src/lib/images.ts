const BASE = import.meta.env.BASE_URL;

export type ImageKey =
  | 'peterKneller'
  | 'peterRussianDress'
  | 'peterHolland'
  | 'peterSaardam'
  | 'routeMap1699'
  | 'embassyStorck'
  | 'practiceFight'
  | 'deptfordMaclise'
  | 'deptfordPlan'
  | 'zaandamInterior'
  | 'wildianum'
  | 'lefort'
  | 'leopold'
  | 'amsterdamIJ'
  | 'shipyard'
  | 'londonHollar'
  | 'vienna'
  | 'konigsberg'
  | 'riga'
  | 'medalVoyage'
  | 'menshikov';

export interface ImageAsset {
  id: ImageKey;
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  author: string;
  date: string;
  license: string;
  page: string;
  note?: string;
  landscape?: boolean;
}

function asset(
  id: ImageKey,
  file: string,
  widths: number[],
  width: number,
  height: number,
  meta: Omit<ImageAsset, 'id' | 'src' | 'srcSet' | 'width' | 'height'>,
): ImageAsset {
  const srcSet = widths
    .map((w) => `${BASE}images/${file}-${w}.webp ${w}w`)
    .join(', ');
  return {
    id,
    src: `${BASE}images/${file}-${widths[widths.length - 1]}.webp`,
    srcSet,
    width,
    height,
    ...meta,
  };
}

export const IMAGES: Record<ImageKey, ImageAsset> = {
  peterKneller: asset(
    'peterKneller',
    'peter-kneller',
    [700, 1100],
    1100,
    1833,
    {
      alt: 'Портрет Петра I в доспехах кисти Годфри Кнеллера, 1698 год',
      title: 'Портрет Петра I',
      author: 'Годфри Кнеллер',
      date: '1698',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Peter_I_by_Kneller.jpg',
      note: 'Написан в Лондоне во время Великого посольства. Пётр подарил портрет королю Вильгельму III. Королевская коллекция, Великобритания.',
    },
  ),
  peterRussianDress: asset(
    'peterRussianDress',
    'peter-russian-dress',
    [700, 1000],
    1000,
    1469,
    {
      alt: 'Пётр I в русском платье во время Великого посольства',
      title: 'Пётр I в русском платье',
      author: 'Неизвестный художник',
      date: 'конец XVII — начало XVIII в.',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Peter_I_in_russian_dress_during_Grand_Embassy.jpg',
      note: 'Австрийская национальная библиотека, Вена. Парадный облик царя, который он сохранял на официальных приёмах.',
    },
  ),
  peterHolland: asset(
    'peterHolland',
    'peter-holland',
    [700],
    700,
    503,
    {
      alt: 'Пётр I в Голландии, живопись конца XVII века',
      title: 'Пётр I в Голландии',
      author: 'Неизвестный художник',
      date: 'конец XVII в.',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Peter_I_in_Holland.jpg',
      landscape: true,
      note: 'Иконография царя-работника, сложившаяся ещё при его жизни. Не документальная зарисовка с натуры.',
    },
  ),
  peterSaardam: asset(
    'peterSaardam',
    'peter-saardam',
    [600, 846],
    846,
    999,
    {
      alt: 'Пётр I в Заандаме, гравюра неизвестного художника',
      title: 'Пётр I в Заандаме',
      author: 'Неизвестный художник',
      date: 'XVIII–XIX вв.',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Peter_I_in_Saardam.jpg',
      note: 'Поздняя гравюра, отражающая устойчивую легенду о царе-плотнике. Исторический документ, но не прижизненный портрет.',
    },
  ),
  routeMap1699: asset(
    'routeMap1699',
    'route-map-1699',
    [1010],
    1010,
    466,
    {
      alt: 'Историческая схема маршрутов Петра I по Европе в 1697–1698 годах',
      title: 'Маршруты Петра I по Европе',
      author: 'Маркус (гравёр)',
      date: 'около 1699',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Peter_I_in_1697-98.jpg',
      landscape: true,
      note: 'Старинная схема с водными путями. Используется как историческая иллюстрация, а не как точная карта.',
    },
  ),
  embassyStorck: asset(
    'embassyStorck',
    'embassy-storck',
    [1000, 1600, 2200],
    2200,
    1675,
    {
      alt: 'Прибытие русского посольства в Амстердам 29 августа 1697 года, картина Абрахама Сторка',
      title: 'Прибытие русского посольства в Амстердам',
      author: 'Абрахам Сторк',
      date: 'между 1697 и 1708',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Abraham_Storck_-_Bezoek_van_het_Moskovisch_gezantschap_aan_Amsterdam,_1697.jpg',
      landscape: true,
      note: 'Праздничная встреча на Амстеле 29 августа 1697 года. Рейксмузеум, Амстердам.',
    },
  ),
  practiceFight: asset(
    'practiceFight',
    'practice-fight',
    [900, 1400, 1600],
    1600,
    1195,
    {
      alt: 'Учебный бой голландского флота в честь Петра I 1 сентября 1697 года',
      title: 'Учебный бой флота в честь Петра I',
      author: 'Абрахам Сторк',
      date: 'около 1700',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Practice_fight_of_the_Dutch_Fleet_in_the_honour_of_Tzar_Peter_the_Great,_1_Sept_1697_by_Abrakham_Storck_(fragment_1).JPG',
      landscape: true,
      note: 'Манёвры на Эй, устроенные в честь русского царя. Морской музей, Амстердам.',
    },
  ),
  deptfordMaclise: asset(
    'deptfordMaclise',
    'deptford-maclise',
    [900, 1400, 2000],
    2000,
    1248,
    {
      alt: 'Пётр I на Дептфордской королевской верфи, картина Дэниела Маклайза, 1857 год',
      title: 'Пётр I на Дептфордской верфи',
      author: 'Дэниел Маклайз',
      date: '1857',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Peter_the_Great_at_Deptford_Dockyard.png',
      landscape: true,
      note: 'Картина XIX века. Передаёт распространённый образ царя-плотника, но не является документальным свидетельством.',
    },
  ),
  deptfordPlan: asset(
    'deptfordPlan',
    'deptford-plan',
    [900, 1400],
    1400,
    1045,
    {
      alt: 'Геометрический план королевской верфи в Дептфорде',
      title: 'План Дептфордской верфи',
      author: 'Пьер-Шарль Кано',
      date: '1755',
      license: 'CC0',
      page: 'https://commons.wikimedia.org/wiki/File:Pierre-Charles_Canot_-_Geometrical_Plan_of_his_Majesty%27s_Dockyard,_Deptford_-_B1978.43.277_-_Yale_Center_for_British_Art.jpg',
      landscape: true,
      note: 'План составлен позже пребывания Петра, но показывает устройство верфи, где он работал.',
    },
  ),
  zaandamInterior: asset(
    'zaandamInterior',
    'zaandam-interior',
    [900, 1400],
    1400,
    911,
    {
      alt: 'Интерьер домика Петра I в Заандаме на гравюре XIX века',
      title: 'Домик Петра I в Заандаме',
      author: 'Неизвестный гравёр',
      date: 'XIX в.',
      license: 'CC0',
      page: 'https://commons.wikimedia.org/wiki/File:Interieur_van_het_huis_van_Peter_I_de_Grote,_tsaar_van_Rusland,_te_Zaandam,_RP-P-1905-4086.jpg',
      landscape: true,
      note: 'Гравюра XIX века. Сам домик сохранился и является музеем.',
    },
  ),
  wildianum: asset(
    'wildianum',
    'wildianum',
    [1000, 1600, 2200],
    2200,
    1415,
    {
      alt: 'Пётр I посещает собрание Якоба де Вильде в Амстердаме',
      title: 'Пётр I в музее Якоба де Вильде',
      author: 'Мария де Вильде (по рисунку)',
      date: 'около 1698',
      license: 'CC0',
      page: 'https://commons.wikimedia.org/wiki/File:Tsaar_Peter_de_Grote_bezoekt_het_Museum_Wildianum_Museum_Wildianum_(titel_op_object),_RP-P-1938-1300.jpg',
      landscape: true,
      note: 'Гравюра из собрания Рейксмузеума. Встреча царя с коллекционером и его дочерью Марией, которая запечатлела этот визит.',
    },
  ),
  lefort: asset(
    'lefort',
    'lefort',
    [700, 1000],
    1000,
    1231,
    {
      alt: 'Портрет Франца Лефорта кисти Михила ван Мюссера, 1698 год',
      title: 'Франц Лефорт',
      author: 'Михил ван Мюссер',
      date: '1698',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Lefort_Musscher_1698.jpg',
      note: 'Написан в Голландии во время Великого посольства. Лефорт — первый полномочный посол и генерал-адмирал.',
    },
  ),
  leopold: asset(
    'leopold',
    'leopold-i',
    [700, 1100],
    1100,
    1313,
    {
      alt: 'Конный портрет императора Леопольда I',
      title: 'Император Леопольд I',
      author: 'Неизвестный художник XVII в.; фотография — Wilfredo Rodríguez',
      date: 'XVII в.; фото 2024',
      license: 'CC0',
      page: 'https://commons.wikimedia.org/wiki/File:Portrait_paintings_of_Leopold_I,_Holy_Roman_Emperor,_Ambras_Castle.jpg',
      note: 'Парадный портрет из замка Амбрас. Леопольд I принял Петра в Вене в июне 1698 года.',
    },
  ),
  amsterdamIJ: asset(
    'amsterdamIJ',
    'amsterdam-ij',
    [900, 1400],
    1400,
    1689,
    {
      alt: 'Вид на Амстердам и корабли на Эй, картина Людольфа Бакхёйзена',
      title: 'Амстердам. Вид на Эй',
      author: 'Людольф Бакхёйзен',
      date: '1673',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:The_Y_at_Amsterdam_viewed_from_Mussel_Pier.jpg',
      note: 'Город и порт за несколько десятилетий до приезда посольства. Рейксмузеум, Амстердам.',
    },
  ),
  shipyard: asset(
    'shipyard',
    'shipyard',
    [1000, 1600, 2200],
    2200,
    1207,
    {
      alt: 'Адмиралтейская верфь в Амстердаме, картина Людольфа Бакхёйзена',
      title: 'Адмиралтейская верфь в Амстердаме',
      author: 'Людольф Бакхёйзен',
      date: '1655–1660',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Admiraliteits_Scheepswerf_Amsterdam.jpg',
      landscape: true,
      note: 'Одна из крупнейших верфей Европы. Пётр работал на верфи Ост-Индской компании, а не на этой адмиралтейской, но изображение передаёт масштаб голландского судостроения.',
    },
  ),
  londonHollar: asset(
    'londonHollar',
    'london-hollar',
    [1000, 1600, 2200],
    2200,
    1753,
    {
      alt: 'Карта Лондона XVII века Венцеслава Голлара',
      title: 'Лондон. Карта XVII века',
      author: 'Венцеслав Голлар и др.',
      date: 'после 1688',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:17th_century_map_of_London_(W.Hollar).jpg',
      landscape: true,
      note: 'План Лондона. Позволяет представить город, в котором Пётр жил в 1698 году.',
    },
  ),
  vienna: asset(
    'vienna',
    'vienna',
    [1000, 1600, 2200],
    2200,
    939,
    {
      alt: 'Панорама Вены начала XVII века',
      title: 'Вена. Панорама',
      author: 'Якоб Хёфнагель / Клас Янсзон Висхер II',
      date: '1609 / 1640',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Vienna_austriae_detail.jpg',
      landscape: true,
      note: 'Вид Вены до 1698 года. Гравюра показывает городские стены и Дунай.',
    },
  ),
  konigsberg: asset(
    'konigsberg',
    'konigsberg',
    [900, 1400],
    1400,
    1196,
    {
      alt: 'Карта трёх городов Кёнигсберга 1626 года',
      title: 'Кёнигсберг в 1626 году',
      author: 'Неизвестный картограф; скан — Hergeberge08',
      date: '1626; скан 2020',
      license: 'CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:St%C3%A4dte_K%C3%B6nigsbergs_(1626).jpg',
      note: 'Историческая карта. В 1697 году посольство торжественно въехало в Кёнигсберг 18 мая.',
    },
  ),
  riga: asset(
    'riga',
    'riga',
    [900, 1400],
    1400,
    1169,
    {
      alt: 'Вид Риги в XVII веке, гравюра Маттеуса Мериана',
      title: 'Рига в XVII веке',
      author: 'Маттеус Мериан',
      date: 'XVII в.',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Riga_-_btv1b53235809g_(1_of_2).jpg',
      note: 'Рига была шведской крепостью. Губернатор Эрик Дальберг не разрешил Петру осмотреть укрепления.',
    },
  ),
  medalVoyage: asset(
    'medalVoyage',
    'medal-voyage',
    [700, 1100],
    1100,
    1135,
    {
      alt: 'Медаль в память первого путешествия Петра I, 1697 год',
      title: 'Медаль в память путешествия',
      author: 'Кристиан Вермут',
      date: '1697',
      license: 'CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Medal_-_Peter_I%27s_first_voyage,_1697.jpg',
      note: 'Медальерное свидетельство европейского интереса к поездке. Фотография медали, не рисунок.',
    },
  ),
  menshikov: asset(
    'menshikov',
    'menshikov',
    [700, 1000],
    1000,
    1526,
    {
      alt: 'Портрет Александра Меншикова 1698 года',
      title: 'Александр Меншиков',
      author: 'Неизвестный художник',
      date: '1698',
      license: 'Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:Aleksander_Danilovich_Menshikov_(1698)_01.jpg',
      note: 'Меншиков входил в число волонтёров, сопровождавших царя. Портрет относится ко времени посольства.',
    },
  ),
};

export const IMAGE_LIST = Object.values(IMAGES);
