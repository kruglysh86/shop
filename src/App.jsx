import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Alert from './components/ui/Alert.jsx'
import Layout from './components/ui/Layout.jsx'
import CartPage from './pages/CartPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import { useAuthStore } from './store/useAuthStore.js'

const menuItems = [
  { id: 'products', label: 'Товары', to: '/', end: true },
  { id: 'cart', label: 'Корзина', to: '/cart' },
]

/**
 * Корневой компонент. Каталог и корзина открываются своими адресами.
 *
 * @returns {import('react').JSX.Element}
 */
function App() {
  const listen = useAuthStore((state) => state.listen)

  // Следим за сессией Firebase один раз при старте приложения.
  useEffect(() => {
    const unsubscribe = listen()
    return unsubscribe
  }, [listen])

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout menuItems={menuItems} />}>
          <Route index element={<ProductsPage />} />
          <Route path="product/:id" element={<ProductPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <Alert />
    </BrowserRouter>
  )
}

export default App
