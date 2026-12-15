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

type Span = GalleryPhoto['span']

const cabinData: { w: number; h: number; caption: L10n; span?: Span }[] = [
  { w: 1400, h: 1867, caption: { ru: 'Кабина с низким столом и курпачами', ky: 'Жапыз стол жана көрпөчөлөр менен кабина' }, span: 'tall' },
  { w: 1280, h: 720, caption: { ru: 'Уютная кабина', ky: 'Жайлуу кабина' }, span: 'wide' },
  { w: 1080, h: 608, caption: { ru: 'Кабина с национальными коврами', ky: 'Улуттук килемдер менен кабина' }, span: 'wide' },
  { w: 1280, h: 720, caption: { ru: 'Кабина с большим круглым столом', ky: 'Чоң тегерек столу бар кабина' }, span: 'wide' },
]

const cabin = (n: number): GalleryPhoto => ({
  id: `cabin-${n}`,
  src: img(`cabins/${n}.webp`),
  thumb: img(`cabins/${n}-sm.webp`),
  w: cabinData[n - 1].w,
  h: cabinData[n - 1].h,
  tag: 'cabins',
  caption: cabinData[n - 1].caption,
  span: cabinData[n - 1].span,
})

const detail = (id: string, w: number, h: number, caption: L10n, span?: Span): GalleryPhoto => ({
  id: `detail-${id}`,
  src: img(`detail-${id}.webp`),
  thumb: img(`detail-${id}.webp`),
  w,
  h,
  tag: 'details',
  caption,
  span,
})

/** Только оригинальные фото заказчика и их кадрирование. */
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
  dish('tashkent', 590, 790, { ru: 'Ташкентский плов', ky: 'Ташкент ашы' }),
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
  cabin(1),
  { ...dish('kuurdak', 900, 1200, { ru: 'Куурдак', ky: 'Куурдак' }), span: 'tall' },
  dish('dollar', 900, 1200, { ru: 'Салат «Доллар»', ky: '«Доллар» салаты' }),
  dish('mastava', 664, 1000, { ru: 'Мастава', ky: 'Мастава' }),
  cabin(2),
  detail('peacock', 320, 660, { ru: 'Резная панель с павлином', ky: 'Павлин түшүрүлгөн оймо панель' }, 'tall'),
  { ...dish('nan-basty', 900, 506, { ru: 'Нан басты', ky: 'Нан басты' }), span: 'wide' },
  dish('ozgon', 900, 1200, { ru: 'Узгенский плов', ky: 'Өзгөн ашы' }),
  dish('shorpo', 900, 1029, { ru: 'Шорпо', ky: 'Шорпо' }),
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
  cabin(3),
  detail('boards', 900, 225, { ru: 'Деревянные доски с всадниками', ky: 'Атчандар түшүрүлгөн жыгач тактайлар' }, 'wide'),
  dish('chicken-salad', 900, 1200, { ru: 'Куриный салат', ky: 'Тоок салаты' }),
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
  cabin(4),
  detail('sofa', 520, 580, { ru: 'Диван с национальным орнаментом', ky: 'Улуттук оюу-чиймелүү диван' }),
  detail('hats', 340, 210, { ru: 'Предметы в национальном стиле', ky: 'Улуттук стилдеги буюмдар' }),
]

export const CABINS = [1, 2, 3, 4].map(cabin)
