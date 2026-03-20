import { Link, NavLink } from 'react-router-dom'
import { useCompareStore, useFavoritesStore } from '../../store'
import styles from './Header.module.css'

export function Header() {
  const favCount = useFavoritesStore((s) => s.favorites.length)
  const compareCount = useCompareStore((s) => s.compareList.length)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoAccent}>КИНО</span>БАЗА
        </Link>
        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            Фильмы
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            Избранное
            {favCount > 0 && <span className={styles.badge}>{favCount}</span>}
          </NavLink>
          <NavLink
            to="/compare"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            Сравнение
            {compareCount > 0 && (
              <span className={`${styles.badge} ${styles.badgeAccent}`}>
                {compareCount}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
