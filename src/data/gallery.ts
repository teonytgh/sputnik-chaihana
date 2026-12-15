import { img } from './site'
import type { L10n } from './menu'

export type GalleryTag = 'interior' | 'exterior' | 'dishes' | 'drinks' | 'details' | 'cabins'

export type GalleryPhoto = {
  id: string
  src: string
  thumb: string
  w: number
  h: number
  tag: GalleryTag
  caption: L10n
  /** Размер плитки в редакционной сетке */
  span?: 'tall' | 'wide' | 'big'
}

const dish = (id: string, w: number, h: number, caption: L10n): GalleryPhoto => ({
  id: `dish-${id}`,
  src: img(`dish/${id}.webp`),
  thumb: img(`dish/${id}.webp`),
  w,
  h,
  tag: 'dishes',
  caption,
})

const cabin = (n: number): GalleryPhoto => ({
  id: `cabin-${n}`,
  src: img(`cabins/${n}.webp`),
  thumb: img(`cabins/${n}.webp`),
  w: 189,
  h: 219,
  tag: 'cabins',
  caption: { ru: 'Кабина для компании', ky: 'Достор үчүн кабина' },
})

const detail = (id: string, w: number, h: number, caption: L10n, span?: GalleryPhoto['span']): GalleryPhoto => ({
  id: `detail-${id}`,
  src: img(`detail-${id}.webp`),
  thumb: img(`detail-${id}.webp`),
  w,
  h,
  tag: 'details',
  caption,
  span,
})

/** Только оригинальные фото заказчика и их кадрирование. Мелкие фото кабин показаны в блоке «О нас». */
export const GALLERY: GalleryPhoto[] = [
  {
    id: 'interior-2',
    src: img('interior-2.webp'),
    thumb: img('interior-2-sm.webp'),
    w: 1600,
    h: 2133,
    tag: 'interior',
    caption: { ru: 'Зал с резными панелями и павлинами', ky: 'Павлиндер түшүрүлгөн оймо панелдүү зал' },
    span: 'big',
  },
  dish('ash', 711, 390, { ru: 'Плов', ky: 'Аш' }),
  detail('lamp', 580, 360, { ru: 'Абажур с кисточками', ky: 'Чачыктуу абажур' }),
  {
    id: 'exterior',
    src: img('exterior.webp'),
    thumb: img('exterior-sm.webp'),
    w: 960,
    h: 540,
    tag: 'exterior',
    caption: { ru: 'Фасад чайханы вечером', ky: 'Чайхананын кечки көрүнүшү' },
    span: 'wide',
  },
  detail('peacock', 320, 660, { ru: 'Резная панель с павлином', ky: 'Павлин түшүрүлгөн оймо панель' }, 'tall'),
  dish('shashlik', 400, 278, { ru: 'Шашлыки', ky: 'Шашлыктар' }),
  {
    id: 'interior-1',
    src: img('interior-1.webp'),
    thumb: img('interior-1-sm.webp'),
    w: 1600,
    h: 2133,
    tag: 'interior',
    caption: { ru: 'Абажуры с узором икат', ky: 'Икат оюу-чиймелүү абажурлар' },
    span: 'tall',
  },
  dish('tabaka', 336, 278, { ru: 'Табака', ky: 'Табака' }),
  detail('boards', 900, 225, { ru: 'Деревянные доски с всадниками', ky: 'Атчандар түшүрүлгөн жыгач тактайлар' }, 'wide'),
  dish('trout', 390, 278, { ru: 'Форель', ky: 'Форель' }),
  detail('chess', 425, 190, { ru: 'Шахматная доска', ky: 'Шахмат тактасы' }),
  {
    id: 'shelf',
    src: img('shelf.webp'),
    thumb: img('shelf-sm.webp'),
    w: 1600,
    h: 1200,
    tag: 'drinks',
    caption: { ru: 'Витрина с напитками и дипломами', ky: 'Суусундуктар жана дипломдор коюлган витрина' },
    span: 'wide',
  },
  dish('salad', 380, 278, { ru: 'Салаты', ky: 'Салаттар' }),
  detail('sofa', 520, 580, { ru: 'Диван с национальным орнаментом', ky: 'Улуттук оюу-чиймелүү диван' }),
  detail('hats', 340, 210, { ru: 'Предметы в национальном стиле', ky: 'Улуттук стилдеги буюмдар' }),
  { ...dish('lemonade', 208, 230, { ru: 'Лимонады', ky: 'Лимонаддар' }), tag: 'drinks' },
]

export const CABINS = [1, 2, 3, 4, 5, 6].map(cabin)
