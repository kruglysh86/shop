import { Link, Navigate, useParams } from 'react-router-dom'
import { findProduct } from '../data/products.js'
import { useAlertStore } from '../store/useAlertStore.js'
import { useCartStore } from '../store/useCartStore.js'

const formatPrice = (value) =>
  new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value)

/**
 * Страница товара: фото, подробный текст, характеристики и кнопка в корзину.
 *
 * @returns {import('react').JSX.Element}
 */
function ProductPage() {
  const { id } = useParams()
  const product = findProduct(id)
  const addItem = useCartStore((state) => state.addItem)
  const quantity = useCartStore(
    (state) => state.items.find((item) => item.id === id)?.quantity ?? 0,
  )
  const showAlert = useAlertStore((state) => state.show)

  if (!product) {
    return <Navigate to="/" replace />
  }

  const discount =
    product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0

  const addToCart = () => {
    addItem({
      id: product.id,
      image: product.image,
      name: product.name,
      description: product.description,
      price: product.price,
      oldPrice: product.oldPrice,
    })
    showAlert({ name: product.name, detail: 'добавлен в корзину' })
  }

  return (
    <article className="product-page">
      <Link className="product-back" to="/">
        ← К товарам
      </Link>
      <div className="product-detail">
        <div className="product-image-wrapper product-detail-photo">
          <img className="product-image" src={product.image} alt={product.name} />
          {quantity > 0 ? <span className="product-badge">В корзине: {quantity}</span> : null}
        </div>
        <div className="product-detail-body">
          <h1>{product.name}</h1>
          {product.details.split('\n\n').map((paragraph) => (
            <p key={paragraph} className="product-story">
              {paragraph}
            </p>
          ))}
          <dl className="product-specs">
            {product.specs.map((spec) => (
              <div key={spec.label} className="product-spec">
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
          <div className="price-row">
            <span className="current-price">{formatPrice(product.price)}</span>
            <span className="old-price">{formatPrice(product.oldPrice)}</span>
            {discount > 0 ? <span className="discount-tag">−{discount}%</span> : null}
          </div>
          <button type="button" className="add-to-cart-btn" onClick={addToCart}>
            Добавить в корзину
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductPage
