import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useFavoritesStore } from '../../store'
import { MovieCard } from '../../components/MovieCard/MovieCard'
import { Modal } from '../../components/Modal/Modal'
import type { MovieShort } from '../../types'
import styles from './Favorites.module.css'

export function Favorites() {
  const favorites = useFavoritesStore((s) => s.favorites)
  const addFavorite = useFavoritesStore((s) => s.addFavorite)
  const [pendingFav, setPendingFav] = useState<MovieShort | null>(null)

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.heading}>
            <span className={styles.headingAccent}>★</span> ИЗБРАННОЕ
          </h1>
          <p className={styles.sub}>
            {favorites.length > 0 ? `${favorites.length} фильмов` : ''}
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyIcon}>☆</p>
            <p className={styles.emptyTitle}>Список пуст</p>
            <p className={styles.emptyHint}>
              Добавляйте фильмы в избранное, нажимая ★ на карточке
            </p>
            <Link to="/" className={styles.browseLink}>
              Смотреть фильмы →
            </Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {favorites.map((movie) => (
              <MovieCard
                key={movie.kinopoiskId}
                movie={movie}
                onAddFavorite={(m) => setPendingFav(m)}
              />
            ))}
          </div>
        )}
      </div>

      {pendingFav && (
        <Modal
          title="Добавить в избранное?"
          message={`Добавить «${pendingFav.nameRu ?? pendingFav.nameEn ?? 'этот фильм'}» в список избранных?`}
          confirmLabel="Добавить"
          cancelLabel="Отмена"
          onConfirm={() => {
            addFavorite(pendingFav)
            setPendingFav(null)
          }}
          onCancel={() => setPendingFav(null)}
        />
      )}
    </main>
  )
}
