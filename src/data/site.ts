/**
 * Все контактные данные взяты из материалов заказчика
 * (вывеска, баннеры, рекламные макеты). Ничего не дописывать без подтверждения.
 */
export const SITE = {
  name: 'Чайхана «Спутник»',
  phoneDisplay: '0770 24 16 00',
  phoneHref: 'tel:+996770241600',
  whatsappHref: 'https://wa.me/996770241600',
  instagramHandle: 'sputnik_chaihana',
  instagramHref: 'https://www.instagram.com/sputnik_chaihana/',
  /** Ссылка заказчика — используется для кнопки маршрута */
  mapLink: 'https://maps.app.goo.gl/r52mA5bHygdnZ4tq7',
  /** Карта строится по адресу, без выдуманных координат */
  mapEmbed:
    'https://www.google.com/maps?q=' +
    encodeURIComponent('Чайхана Спутник, улица Тарсус, Жалал-Абад, Кыргызстан') +
    '&output=embed',
  /** График работы не предоставлен — когда появится, заполните, и он появится в контактах */
  hours: null as null | { ru: string; ky: string },
} as const

export const img = (path: string) => `${import.meta.env.BASE_URL}img/${path}`
