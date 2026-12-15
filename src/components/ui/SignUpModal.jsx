import { useState } from 'react'
import { useAuthStore } from '../../store/useAuthStore.js'
import Modal from './Modal.jsx'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Проверяет поля формы регистрации.
 *
 * @param {{ email: string, password: string, confirmPassword: string }} values
 * @returns {{ email?: string, password?: string, confirmPassword?: string }}
 */
function validateSignUp(values) {
  const errors = {}
  const email = values.email.trim()
  const password = values.password
  const confirmPassword = values.confirmPassword

  if (!email) {
    errors.email = 'Введите email.'
  } else if (!emailPattern.test(email)) {
    errors.email = 'Введите корректный email.'
  }

  if (!password) {
    errors.password = 'Введите пароль.'
  } else if (password.length < 6) {
    errors.password = 'Пароль должен быть не короче 6 символов.'
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Повторите пароль.'
  } else if (confirmPassword !== password) {
    errors.confirmPassword = 'Пароли не совпадают.'
  }

  return errors
}

/**
 * Модалка регистрации через Firebase Auth.
 *
 * @param {object} props
 * @param {() => void} props.onClose Закрытие окна.
 * @returns {import('react').JSX.Element}
 */
function SignUpModal({ onClose }) {
  const signUp = useAuthStore((state) => state.signUp)
  const [values, setValues] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const updateField = (field) => (event) => {
    const value = event.target.value
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) {
        return current
      }

      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = validateSignUp(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setSubmitting(true)

    try {
      await signUp(values.email.trim(), values.password)
      onClose()
    } catch (authError) {
      setErrors((current) => ({ ...current, form: authError.message }))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal title="Sign Up" onClose={onClose}>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <label className={`auth-field${errors.email ? ' auth-field-error' : ''}`}>
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={updateField('email')}
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? <span className="auth-error">{errors.email}</span> : null}
        </label>
        <label className={`auth-field${errors.password ? ' auth-field-error' : ''}`}>
          <span>Password</span>
          <input
            type="password"
            name="password"
            value={values.password}
            onChange={updateField('password')}
            autoComplete="new-password"
            required
            aria-invalid={Boolean(errors.password)}
          />
          {errors.password ? <span className="auth-error">{errors.password}</span> : null}
        </label>
        <label className={`auth-field${errors.confirmPassword ? ' auth-field-error' : ''}`}>
          <span>Confirm password</span>
          <input
            type="password"
            name="confirmPassword"
            value={values.confirmPassword}
            onChange={updateField('confirmPassword')}
            autoComplete="new-password"
            required
            aria-invalid={Boolean(errors.confirmPassword)}
          />
          {errors.confirmPassword ? <span className="auth-error">{errors.confirmPassword}</span> : null}
        </label>
        {errors.form ? <span className="auth-error">{errors.form}</span> : null}
        <div className="auth-form-actions">
          <button type="button" className="dialog-cancel" onClick={onClose}>
            Отмена
          </button>
          <button type="submit" className="add-to-cart-btn auth-submit" disabled={submitting}>
            Sign Up
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default SignUpModal
