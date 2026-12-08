import { create } from 'zustand'

/**
 * Уведомление в углу страницы.
 * message — текст, который сейчас показан. null, если плашка скрыта.
 */
export const useAlertStore = create((set) => ({
  message: null,
  show: (message) => set({ message }),
  hide: () => set({ message: null }),
}))
