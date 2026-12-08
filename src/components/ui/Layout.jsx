import { Outlet } from 'react-router-dom'
import Menu from './Menu.jsx'
import { useCartStore } from '../../store/useCartStore.js'

/**
 * Шапка и содержимое текущей страницы.
 *
 * @param {object} props
 * @param {{ id: string, label: string, to: string, end?: boolean }[]} props.menuItems Пункты шапки.
 * @returns {import('react').JSX.Element}
 */
function Layout({ menuItems }) {
  const cartCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  )

  return (
    <>
      <header className="header">
        <Menu items={menuItems} cartCount={cartCount} />
      </header>
      <Outlet />
    </>
  )
}

export default Layout
