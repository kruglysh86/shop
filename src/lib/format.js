/**
 * Общие для карточки, страницы товара и корзины: формат цены и расчёт скидки.
 */

export const formatPrice = (value) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value)

export const getDiscount = (price, oldPrice) =>
  oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0
