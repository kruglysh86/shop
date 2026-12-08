import { NavLink, useLocation } from 'react-router-dom'

/**
 * Меню шапки. Пункты приходят массивом объектов, чтобы их можно было добавлять.
 *
 * @param {object} props
 * @param {{ id: string, label: string, to: string, end?: boolean }[]} props.items Пункты меню.
 * @param {number} props.cartCount Сколько товаров сейчас в корзине.
 * @returns {import('react').JSX.Element}
 */
function Menu({ items, cartCount }) {
  const { pathname } = useLocation()

  return (
    <nav className="nav-tabs" aria-label="Меню">
      {items.map((item) => (
        <NavLink
          key={item.id}
          to={item.to}
          end={item.end}
          className={({ isActive }) => {
            const active =
              isActive || (item.id === 'products' && pathname.startsWith('/product/'))
            return active ? 'nav-tab active' : 'nav-tab'
          }}
        >
          {item.label}
          {item.id === 'cart' && cartCount > 0 ? <span className="cart-badge">{cartCount}</span> : null}
        </NavLink>
      ))}
    </nav>
  )
}

export default Menu
