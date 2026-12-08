import { Link } from 'react-router-dom'
import { useAlertStore } from '../../store/useAlertStore.js'
import { useCartStore } from '../../store/useCartStore.js'

const formatPrice = (value) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value)

/**
 * Карточка товара: изображение, название, описание, текущая и предыдущая цена
 * и кнопка добавления.
 *
 * @param {object} props
 * @param {string} props.id Идентификатор товара.
 * @param {string} props.image Путь к изображению товара.
 * @param {string} props.name Название товара.
 * @param {string} props.description Краткое описание товара.
 * @param {number} props.price Текущая цена в рублях.
 * @param {number} props.oldPrice Предыдущая цена в рублях.
 * @returns {import('react').JSX.Element}
 */
function ProductCard({ id, image, name, description, price, oldPrice }) {
  const addItem = useCartStore((state) => state.addItem)
  const showAlert = useAlertStore((state) => state.show)
  const discount = oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0

  return (
    <article className="product-card">
      <Link className="product-link" to={`/product/${id}`}>
        <div className="product-image-wrapper">
          <img className="product-image" src={image} alt="" />
        </div>
        <div className="product-info">
          <h2 className="product-title">{name}</h2>
          <p className="product-desc">{description}</p>
          <div className="price-row">
            <span className="current-price">{formatPrice(price)}</span>
            <span className="old-price">{formatPrice(oldPrice)}</span>
            {discount > 0 ? <span className="discount-tag">−{discount}%</span> : null}
          </div>
        </div>
      </Link>
      <div className="product-actions">
        <button
          type="button"
          className="add-to-cart-btn"
          onClick={() => {
            addItem({ id, image, name, description, price, oldPrice })
            showAlert({ name, detail: 'добавлен в корзину' })
          }}
        >
          Добавить в корзину
        </button>
      </div>
    </article>
  )
}

export default ProductCard
