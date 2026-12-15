import { useEffect, useState } from 'react'
import { getProducts } from '../api/products.js'
import ProductCard from '../components/ui/ProductCard.jsx'

/**
 * Страница каталога. Список товаров приходит из Firestore.
 *
 * @returns {import('react').JSX.Element}
 */
function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    getProducts()
      .then((items) => {
        if (!cancelled) {
          setProducts(items)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Не удалось загрузить товары.')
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
  }, [])

  return (
    <>
      <h1 className="page-title">Товары</h1>
      {loading ? <p className="cart-empty">Загрузка товаров…</p> : null}
      {error ? <p className="cart-empty">{error}</p> : null}
      {!loading && !error ? (
        <ul className="products-grid">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard
                id={product.id}
                image={product.image}
                name={product.name}
                description={product.description}
                price={product.price}
                oldPrice={product.oldPrice}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </>
  )
}

export default ProductsPage
