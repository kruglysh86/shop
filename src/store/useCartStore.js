import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Корзина.
 * items — товары, которые пользователь добавил.
 * Список сохраняется в localStorage и восстанавливается после перезагрузки страницы.
 * addItem — добавляет товар. Если он уже лежит в корзине, увеличивает количество.
 */
export const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((item) => item.id === product.id)

          // Такой товар уже есть — не создаём вторую строку, а увеличиваем количество.
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
              ),
            }
          }

          // Нового товара в корзине ещё не было.
          return {
            items: [...state.items, { ...product, quantity: 1 }],
          }
        }),

      // Меняет количество уже добавленного товара. Значение приходит из Stepper.
      setQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((item) => (item.id === id ? { ...item, quantity } : item)),
        })),

      // Убирает товар из корзины целиком, вместе с его количеством.
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
    }),
    {
      // Ключ, под которым список товаров лежит в localStorage.
      name: 'basket-template-cart',
    },
  ),
)
