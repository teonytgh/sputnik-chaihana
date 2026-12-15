import { img } from './site'

export type L10n = { ru: string; ky: string }

export type MenuItem = {
  id: string
  name: L10n
  description: L10n
  /** Цена в сомах. null — цена не предоставлена заказчиком, показываем «уточняйте». */
  price: number | null
  photos: { src: string; w: number; h: number }[]
}

export type MenuCategory = {
  id: string
  title: L10n
  items: MenuItem[]
}

/**
 * Позиции взяты с рекламных баннеров заказчика:
 * Форель, Плов/Аш, Табака, Шашлыки, Салаты, Ice cream, Лимонады, Куурдак, Нан басты.
 * Цены заказчик не передал — поле price оставлено пустым.
 */
export const MENU: MenuCategory[] = [
  {
    id: 'national',
    title: { ru: 'Национальная кухня', ky: 'Улуттук тамактар' },
    items: [
      {
        id: 'plov',
        name: { ru: 'Плов', ky: 'Аш' },
        description: {
          ru: 'Рис, мясо и морковь, приготовленные в казане.',
          ky: 'Казанда бышырылган күрүч, эт жана сабиз.',
        },
        price: null,
        photos: [
          { src: img('dish/ash.webp'), w: 711, h: 390 },
          { src: img('dish/plov.webp'), w: 368, h: 278 },
        ],
      },
      {
        id: 'kuurdak',
        name: { ru: 'Куурдак', ky: 'Куурдак' },
        description: {
          ru: 'Национальное блюдо из обжаренного мяса.',
          ky: 'Куурулган эттен жасалган улуттук тамак.',
        },
        price: null,
        photos: [{ src: img('dish/kuurdak.webp'), w: 339, h: 228 }],
      },
      {
        id: 'nan-basty',
        name: { ru: 'Нан басты', ky: 'Нан басты' },
        description: {
          ru: 'Национальное мясное блюдо.',
          ky: 'Улуттук эт тамагы.',
        },
        price: null,
        photos: [{ src: img('dish/nan-basty.webp'), w: 339, h: 228 }],
      },
    ],
  },
  {
    id: 'grill',
    title: { ru: 'Гриль и горячее', ky: 'Гриль жана ысык тамактар' },
    items: [
      {
        id: 'shashlik',
        name: { ru: 'Шашлыки', ky: 'Шашлыктар' },
        description: {
          ru: 'Мясо на шампурах, приготовленное на углях.',
          ky: 'Шишке тизилип, чокко бышырылган эт.',
        },
        price: null,
        photos: [{ src: img('dish/shashlik.webp'), w: 400, h: 278 }],
      },
      {
        id: 'tabaka',
        name: { ru: 'Табака', ky: 'Табака' },
        description: {
          ru: 'Жареный цыплёнок.',
          ky: 'Куурулган жөжө.',
        },
        price: null,
        photos: [{ src: img('dish/tabaka.webp'), w: 336, h: 278 }],
      },
      {
        id: 'trout',
        name: { ru: 'Форель', ky: 'Форель' },
        description: {
          ru: 'Рыбное блюдо из форели.',
          ky: 'Форелден жасалган балык тамагы.',
        },
        price: null,
        photos: [{ src: img('dish/trout.webp'), w: 390, h: 278 }],
      },
    ],
  },
  {
    id: 'salads',
    title: { ru: 'Салаты', ky: 'Салаттар' },
    items: [
      {
        id: 'salads',
        name: { ru: 'Салаты', ky: 'Салаттар' },
        description: {
          ru: 'Свежие салаты — состав уточняйте у официанта.',
          ky: 'Жаңы салаттар — курамын официанттан сураңыз.',
        },
        price: null,
        photos: [{ src: img('dish/salad.webp'), w: 380, h: 278 }],
      },
    ],
  },
  {
    id: 'sweets',
    title: { ru: 'Десерты и напитки', ky: 'Десерттер жана суусундуктар' },
    items: [
      {
        id: 'icecream',
        name: { ru: 'Мороженое', ky: 'Балмуздак' },
        description: {
          ru: 'Сладкий холодный десерт.',
          ky: 'Таттуу муздак десерт.',
        },
        price: null,
        photos: [{ src: img('dish/icecream.webp'), w: 200, h: 210 }],
      },
      {
        id: 'lemonade',
        name: { ru: 'Лимонады', ky: 'Лимонаддар' },
        description: {
          ru: 'Освежающие лимонады.',
          ky: 'Сергитүүчү лимонаддар.',
        },
        price: null,
        photos: [{ src: img('dish/lemonade.webp'), w: 208, h: 230 }],
      },
    ],
  },
]

export const ALL_ITEMS = MENU.flatMap((c) => c.items)
