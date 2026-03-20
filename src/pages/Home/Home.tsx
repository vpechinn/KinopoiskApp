import { useState } from "react";
import { useMovies } from "../../hooks/useMovies";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import { useFavoritesStore } from "../../store";
import { MovieCard } from "../../components/MovieCard/MovieCard";
import { Filters } from "../../components/Filters/Filters";
import { Modal } from "../../components/Modal/Modal";
import { Spinner } from "../../components/Spinner/Spinner";
import type { MovieShort } from "../../types";
import styles from "./Home.module.css";

export function Home() {
  const {
    movies,
    loading,
    initialLoading,
    error,
    hasMore,
    filters,
    loadMore,
    updateFilters,
  } = useMovies();
  const addFavorite = useFavoritesStore((s) => s.addFavorite);

  console.log("Movies", movies);

  const [pendingFav, setPendingFav] = useState<MovieShort | null>(null);

  const sentinelRef = useIntersectionObserver(loadMore, hasMore && !loading);

  function handleAddFavorite(movie: MovieShort) {
    setPendingFav(movie);
  }

  function handleConfirmFav() {
    if (pendingFav) {
      addFavorite(pendingFav);
      setPendingFav(null);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.heading}>
            <span className={styles.headingAccent}>ВСЕ</span> ФИЛЬМЫ
          </h1>
          <p className={styles.sub}>Kinopoisk API</p>
        </div>

        <Filters filters={filters} onApply={updateFilters} />

        {error && (
          <div className={styles.error}>
            <p>⚠ {error}</p>
            <p className={styles.errorHint}>Проверьте API-ключ в файле .env</p>
          </div>
        )}

        {initialLoading ? (
          <div className={styles.skeletonGrid}>
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className={styles.skeletonCard}>
                <div className={`skeleton ${styles.skeletonPoster}`} />
                <div className={styles.skeletonInfo}>
                  <div className={`skeleton ${styles.skeletonLine}`} />
                  <div className={`skeleton ${styles.skeletonLineShort}`} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {movies.length === 0 && !loading && (
              <div className={styles.empty}>
                <p className={styles.emptyIcon}>🎬</p>
                <p>Фильмы не найдены</p>
                <p className={styles.emptyHint}>Попробуйте изменить фильтры</p>
              </div>
            )}

            <div className={styles.grid}>
              {movies.map((movie, i) => (
                <MovieCard
                  key={`${movie.id}-${i}`}
                  movie={movie}
                  onAddFavorite={handleAddFavorite}
                />
              ))}
            </div>

            {loading && <Spinner center />}

            <div ref={sentinelRef} className={styles.sentinel} />

            {!hasMore && movies.length > 0 && (
              <p className={styles.end}>— Все фильмы загружены —</p>
            )}
          </>
        )}
      </div>

      {pendingFav && (
        <Modal
          title="Добавить в избранное?"
          message={`Добавить «${pendingFav.name ?? pendingFav.alternativeName ?? "этот фильм"}» в список избранных?`}
          confirmLabel="Добавить"
          cancelLabel="Отмена"
          onConfirm={handleConfirmFav}
          onCancel={() => setPendingFav(null)}
        />
      )}
    </main>
  );
}
