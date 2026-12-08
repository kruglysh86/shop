import { useEffect } from 'react'
import { useAlertStore } from '../../store/useAlertStore.js'

/**
 * Плашка в правом нижнем углу: название товара и что с ним произошло.
 *
 * @returns {import('react').JSX.Element | null}
 */
function Alert() {
  const message = useAlertStore((state) => state.message)
  const hide = useAlertStore((state) => state.hide)

  // Плашка сама закрывается через 2 секунды. Новый alert начинает отсчёт заново.
  useEffect(() => {
    if (!message) {
      return
    }

    const timer = setTimeout(hide, 2000)
    return () => clearTimeout(timer)
  }, [message, hide])

  if (!message) {
    return null
  }

  return (
    <div className="alert" role="alert">
      <svg className="alert-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"
        />
      </svg>
      <p className="alert-text">
        «{message.name}»
        <br />
        {message.detail}
      </p>
      <button type="button" className="alert-close" aria-label="Закрыть" onClick={hide}>
        ×
      </button>
    </div>
  )
}

export default Alert
