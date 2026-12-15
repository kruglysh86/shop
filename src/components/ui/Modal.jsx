/**
 * Общее модальное окно: фон, заголовок и кнопка закрытия.
 *
 * @param {object} props
 * @param {string} props.title Заголовок окна.
 * @param {() => void} props.onClose Закрытие окна.
 * @param {import('react').ReactNode} props.children Содержимое окна.
 * @returns {import('react').JSX.Element}
 */
function Modal({ title, onClose, children }) {
  return (
    <div className="dialog-layer">
      <button type="button" className="dialog-backdrop" aria-label="Закрыть" onClick={onClose} />
      <div className="dialog auth-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="auth-modal-header">
          <h2 id="modal-title">{title}</h2>
          <button type="button" className="auth-modal-close" aria-label="Закрыть" onClick={onClose}>
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
