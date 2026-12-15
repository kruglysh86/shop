import {
  GithubAuthProvider,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { create } from 'zustand'
import { auth } from '../firebase.js'

// Коды ошибок Firebase Auth → понятный текст на русском.
const errorMessages = {
  'auth/email-already-in-use': 'Этот email уже зарегистрирован.',
  'auth/invalid-email': 'Введите корректный email.',
  'auth/weak-password': 'Пароль слишком простой.',
  'auth/invalid-credential': 'Неверный email или пароль.',
  'auth/wrong-password': 'Неверный email или пароль.',
  'auth/user-not-found': 'Неверный email или пароль.',
  'auth/too-many-requests': 'Слишком много попыток. Попробуйте позже.',
  'auth/operation-not-allowed': 'Вход по email и паролю отключён в Firebase.',
  'auth/popup-closed-by-user': 'Окно входа было закрыто.',
  'auth/popup-blocked': 'Браузер заблокировал всплывающее окно. Разрешите его и попробуйте снова.',
  'auth/account-exists-with-different-credential': 'Этот email уже используется с другим способом входа.',
  'auth/unauthorized-domain': 'Домен сайта не разрешён для входа. Добавьте его в Firebase → Authentication → Settings → Authorized domains.',
}

const describeError = (error) =>
  errorMessages[error?.code] ?? 'Не удалось выполнить действие. Попробуйте позже.'

const googleProvider = new GoogleAuthProvider()
const githubProvider = new GithubAuthProvider()

/**
 * Пользователь и работа с Firebase Auth.
 * user — текущий пользователь или null, пока никто не вошёл.
 */
export const useAuthStore = create((set) => ({
  user: null,

  // Подписка на смену сессии. Возвращает функцию отписки.
  listen: () => onAuthStateChanged(auth, (user) => set({ user })),

  // Регистрация. При ошибке бросает Error с текстом на русском.
  signUp: async (email, password) => {
    try {
      await createUserWithEmailAndPassword(auth, email, password)
    } catch (error) {
      throw new Error(describeError(error))
    }
  },

  // Вход. При ошибке бросает Error с текстом на русском.
  signIn: async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (error) {
      throw new Error(describeError(error))
    }
  },

  // Вход через Google. При первом входе аккаунт создаётся автоматически.
  signInWithGoogle: async () => {
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (error) {
      throw new Error(describeError(error))
    }
  },

  // Вход через GitHub. При первом входе аккаунт создаётся автоматически.
  signInWithGitHub: async () => {
    try {
      await signInWithPopup(auth, githubProvider)
    } catch (error) {
      throw new Error(describeError(error))
    }
  },

  // Выход из аккаунта.
  signOutUser: () => signOut(auth),
}))
