import { img } from './site'

export type L10n = { ru: string; ky: string }

export type MenuItem = {
  id: string
  name: L10n
  description: L10n
  /** Вес / порции, как в меню заказчика */
  portion?: L10n
  /** Цена в сомах. null — цена не предоставлена, показываем «уточняйте». */
  price: number | null
  photos: { src: string; w: number; h: number }[]
}

export type MenuCategory = {
  id: string
  title: L10n
  items: MenuItem[]
}

const p = (file: string, w: number, h: number) => [{ src: img(`dish/${file}.webp`), w, h }]

/**
 * Меню по переписке с владельцем (декабрь 2026) и PDF-меню чайханы.
 * Цены — только те, что назвал владелец. Где цены нет — price: null.
 */
export const MENU: MenuCategory[] = [
  {
    id: 'first',
    title: { ru: 'Первые блюда', ky: 'Биринчи тамактар' },
    items: [
      {
        id: 'mastava',
        name: { ru: 'Мастава', ky: 'Мастава' },
        description: {
          ru: 'Густой суп с рисом, мясом и овощами.',
          ky: 'Күрүч, эт жана жашылча кошулган коюу шорпо.',
        },
        portion: { ru: '1 кг · 10 порций', ky: '1 кг · 10 порция' },
        price: 2100,
        photos: p('mastava', 664, 1000),
      },
      {
        id: 'shorpo',
        name: { ru: 'Шорпо', ky: 'Шорпо' },
        description: {
          ru: 'Наваристый мясной бульон с овощами.',
          ky: 'Жашылча кошулган коюу эт сорпосу.',
        },
        portion: { ru: '1 кг · 8 порций', ky: '1 кг · 8 порция' },
        price: 2000,
        photos: p('shorpo', 900, 1029),
      },
    ],
  },
  {
    id: 'second',
    title: { ru: 'Вторые блюда', ky: 'Экинчи тамактар' },
    items: [
      {
        id: 'tashkent',
        name: { ru: 'Ташкентский плов', ky: 'Ташкент ашы' },
        description: {
          ru: 'Плов с мясом, нутом, изюмом и яйцом.',
          ky: 'Эт, нокот, мейиз жана жумуртка кошулган аш.',
        },
        price: 2900,
        photos: p('tashkent', 590, 790),
      },
      {
        id: 'ozgon',
        name: { ru: 'Узгенский плов', ky: 'Өзгөн ашы' },
        description: {
          ru: 'Плов из узгенского риса с мясом.',
          ky: 'Өзгөн күрүчүнөн жасалган эттүү аш.',
        },
        price: null,
        photos: p('ozgon', 900, 1200),
      },
      {
        id: 'kuurdak',
        name: { ru: 'Куурдак', ky: 'Куурдак' },
        description: {
          ru: 'Жареное мясо с картофелем и луком.',
          ky: 'Картошка жана пияз менен куурулган эт.',
        },
        price: 2000,
        photos: p('kuurdak', 900, 1200),
      },
      {
        id: 'nan-basty',
        name: { ru: 'Нан басты', ky: 'Нан басты' },
        description: {
          ru: 'Мясо с запечёнными лепёшками и луком.',
          ky: 'Бышырылган нан жана пияз менен эт.',
        },
        price: 2000,
        photos: p('nan-basty', 900, 506),
      },
    ],
  },
  {
    id: 'salads',
    title: { ru: 'Салаты', ky: 'Салаттар' },
    items: [
      {
        id: 'dollar',
        name: { ru: 'Салат «Доллар»', ky: '«Доллар» салаты' },
        description: {
          ru: 'Тёплый салат с мясом, огурцом, перцем и кунжутом.',
          ky: 'Эт, бадыраң, калемпир жана кунжут кошулган жылуу салат.',
        },
        price: 320,
        photos: p('dollar', 900, 1200),
      },
      {
        id: 'chicken-salad',
        name: { ru: 'Куриный салат', ky: 'Тоок салаты' },
        description: {
          ru: 'Курица, огурец, кукуруза, яйцо и картофель пай.',
          ky: 'Тоок эти, бадыраң, жүгөрү, жумуртка жана кытырак картошка.',
        },
        price: 320,
        photos: p('chicken-salad', 900, 1200),
      },
      {
        id: 'svezhiy',
        name: { ru: 'Свежий', ky: 'Свежий' },
        description: {
          ru: 'Помидоры, огурцы, лук и зелень.',
          ky: 'Помидор, бадыраң, пияз жана жашыл чөп.',
        },
        portion: { ru: '140 г', ky: '140 г' },
        price: 120,
        photos: p('svezhiy', 690, 466),
      },
      {
        id: 'shakarap',
        name: { ru: 'Шакарап', ky: 'Шакарап' },
        description: {
          ru: 'Помидоры с луком и острым перцем.',
          ky: 'Пияз жана ачуу калемпир кошулган помидор.',
        },
        portion: { ru: '140 г', ky: '140 г' },
        price: 100,
        photos: p('shakarap', 656, 436),
      },
      {
        id: 'suzmo',
        name: { ru: 'Сузьма', ky: 'Сүзмө' },
        description: {
          ru: 'Густая кисломолочная закуска.',
          ky: 'Ачытылган сүттөн жасалган коюу закуска.',
        },
        portion: { ru: '140 г', ky: '140 г' },
        price: 100,
        photos: p('suzmo', 750, 304),
      },
    ],
  },
  {
    id: 'bread',
    title: { ru: 'Хлеб и выпечка', ky: 'Нан азыктары' },
    items: [
      {
        id: 'nan',
        name: { ru: 'Лепёшка', ky: 'Навайчынын наны' },
        description: {
          ru: 'Свежая лепёшка от навайчы.',
          ky: 'Навайчы бышырган жаңы нан.',
        },
        price: 35,
        photos: p('nan', 484, 322),
      },
      {
        id: 'boorsok-1',
        name: { ru: 'Боорсок', ky: 'Боорсок' },
        description: { ru: 'Жареные кусочки теста.', ky: 'Майга бышырылган камыр.' },
        portion: { ru: '1 кг', ky: '1 кг' },
        price: 350,
        photos: [],
      },
      {
        id: 'boorsok-05',
        name: { ru: 'Боорсок', ky: 'Боорсок' },
        description: { ru: 'Жареные кусочки теста.', ky: 'Майга бышырылган камыр.' },
        portion: { ru: '0,5 кг', ky: '0,5 кг' },
        price: 200,
        photos: [],
      },
    ],
  },
]

export const ALL_ITEMS = MENU.flatMap((c) => c.items)
