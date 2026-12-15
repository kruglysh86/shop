import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Menu from './Menu.jsx'
import Modal from './Modal.jsx'
import SignInModal from './SignInModal.jsx'
import SignUpModal from './SignUpModal.jsx'
import { useAuthStore } from '../../store/useAuthStore.js'
import { useCartStore } from '../../store/useCartStore.js'

/**
 * Шапка и содержимое текущей страницы.
 *
 * @param {object} props
 * @param {{ id: string, label: string, to: string, end?: boolean }[]} props.menuItems Пункты шапки.
 * @returns {import('react').JSX.Element}
 */
function Layout({ menuItems }) {
  const [isSignInOpen, setIsSignInOpen] = useState(false)
  const [isSignUpOpen, setIsSignUpOpen] = useState(false)
  const [isSignOutOpen, setIsSignOutOpen] = useState(false)
  const user = useAuthStore((state) => state.user)
  const signOutUser = useAuthStore((state) => state.signOutUser)
  const cartCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  )

  const handleSignOut = async () => {
    await signOutUser()
    setIsSignOutOpen(false)
  }

  return (
    <>
      <header className="header">
        <Menu items={menuItems} cartCount={cartCount} />
        <div className="header-auth">
          {user ? (
            <>
              <span className="header-auth-user">{user.displayName || user.email}</span>
              <button type="button" className="header-auth-btn" onClick={() => setIsSignOutOpen(true)}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button type="button" className="header-auth-btn" onClick={() => setIsSignInOpen(true)}>
                Sign In
              </button>
              <button
                type="button"
                className="header-auth-btn header-auth-btn-primary"
                onClick={() => setIsSignUpOpen(true)}
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </header>
      <Outlet />
      {isSignInOpen ? <SignInModal onClose={() => setIsSignInOpen(false)} /> : null}
      {isSignUpOpen ? <SignUpModal onClose={() => setIsSignUpOpen(false)} /> : null}
      {isSignOutOpen ? (
        <Modal title="Выйти из аккаунта?" onClose={() => setIsSignOutOpen(false)}>
          <p>Вы уверены, что хотите выйти?</p>
          <div className="dialog-actions">
            <button type="button" className="dialog-cancel" onClick={() => setIsSignOutOpen(false)}>
              Отмена
            </button>
            <button type="button" className="dialog-confirm" onClick={handleSignOut}>
              Выйти
            </button>
          </div>
        </Modal>
      ) : null}
    </>
  )
}

export default Layout
