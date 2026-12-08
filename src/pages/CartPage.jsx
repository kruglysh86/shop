import { useState } from 'react'
import Stepper from '../components/ui/Stepper.jsx'
import { useAlertStore } from '../store/useAlertStore.js'
import { useCartStore } from '../store/useCartStore.js'

const formatPrice = (value) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value)

/**
 * Страница корзины. Показывает товары, добавленные из каталога.
 *
 * @returns {import('react').JSX.Element}
 */
function CartPage() {
  const items = useCartStore((state) => state.items)
  const setQuantity = useCartStore((state) => state.setQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const showAlert = useAlertStore((state) => state.show)
  const [pendingItem, setPendingItem] = useState(null)

  const confirmRemove = () => {
    if (!pendingItem) {
      return
    }

    const name = pendingItem.name
    removeItem(pendingItem.id)
    setPendingItem(null)
    showAlert({ name, detail: 'удалён из корзины' })
  }

  return (
    <>
      <h1 className="page-title">Корзина</h1>
      {items.length === 0 ? (
        <p className="cart-empty">В корзине пока нет товаров.</p>
      ) : (
        <ul className="cart-list">
          {items.map((item) => (
            <li key={item.id} className="cart-row">
              <img src={item.image} alt="" />
              <div className="min-w-0 flex-1">
                <h2>{item.name}</h2>
                <Stepper
                  value={item.quantity}
                  onChange={(quantity) => setQuantity(item.id, quantity)}
                />
              </div>
              <p className="cart-row-price">{formatPrice(item.price * item.quantity)}</p>
              <button type="button" className="cart-remove" onClick={() => setPendingItem(item)}>
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
      {pendingItem ? (
        <div className="dialog-layer">
          <button
            type="button"
            className="dialog-backdrop"
            aria-label="Отмена"
            onClick={() => setPendingItem(null)}
          />
          <div className="dialog" role="dialog" aria-modal="true">
            <h2>Удалить товар?</h2>
            <p>«{pendingItem.name}» будет убран из корзины.</p>
            <div className="dialog-actions">
              <button type="button" className="dialog-cancel" onClick={() => setPendingItem(null)}>
                Отмена
              </button>
              <button type="button" className="dialog-confirm" onClick={confirmRemove}>
                Удалить
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

export default CartPage
