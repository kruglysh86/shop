import ProductCard from '../components/ui/ProductCard.jsx'
import { products } from '../data/products.js'

/**
 * Страница каталога из восьми товаров.
 *
 * @returns {import('react').JSX.Element}
 */
function ProductsPage() {
  return (
    <section className="products-section">
      <h1 className="page-title">Товары</h1>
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
    </section>
  )
}

export default ProductsPage
