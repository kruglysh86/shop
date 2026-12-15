import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getProductById } from '../api/products.js'
import { formatPrice, getDiscount } from '../lib/format.js'
import { useAlertStore } from '../store/useAlertStore.js'
import { useCartStore } from '../store/useCartStore.js'

/**
 * Страница товара: данные берутся из Firestore по id.
 *
 * @returns {import('react').JSX.Element}
 */
function ProductPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [missing, setMissing] = useState(false)
  const addItem = useCartStore((state) => state.addItem)
  const quantity = useCartStore(
    (state) => state.items.find((item) => item.id === id)?.quantity ?? 0,
  )
  const showAlert = useAlertStore((state) => state.show)

  useEffect(() => {
    let cancelled = false

    getProductById(id)
      .then((item) => {
        if (cancelled) {
          return
        }

        if (!item) {
          setMissing(true)
          return
        }

        setProduct(item)
      })
      .catch(() => {
        if (!cancelled) {
          setMissing(true)
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [id])

  if (loading) {
    return <p className="cart-empty">Загрузка товара…</p>
  }

  if (missing || !product) {
    return <Navigate to="/" replace />
  }

  const discount = getDiscount(product.price, product.oldPrice)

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
          {(product.details || '')
            .split('\n\n')
            .filter(Boolean)
            .map((paragraph) => (
              <p key={paragraph} className="product-story">
                {paragraph}
              </p>
            ))}
          <dl className="product-specs">
            {(product.specs || []).map((spec) => (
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
