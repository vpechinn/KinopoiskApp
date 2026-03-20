import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchMovieById } from "../../api/kinopoisk";
import { useFavoritesStore, useCompareStore } from "../../store";
import { Modal } from "../../components/Modal/Modal";
import { Spinner } from "../../components/Spinner/Spinner";
import type { Movie } from "../../types";
import styles from "./MovieDetail.module.css";

export function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const numId = Number(id);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showFavModal, setShowFavModal] = useState(false);

  const isFavorite = useFavoritesStore((s) => s.isFavorite(numId));
  const addFavorite = useFavoritesStore((s) => s.addFavorite);
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);
  const isInCompare = useCompareStore((s) => s.isInCompare(numId));
  const addToCompare = useCompareStore((s) => s.addToCompare);
  const removeFromCompare = useCompareStore((s) => s.removeFromCompare);
  const compareList = useCompareStore((s) => s.compareList);

  useEffect(() => {
    if (!id || isNaN(numId)) return;
    setLoading(true);
    setError(null);
    fetchMovieById(numId)
      .then(setMovie)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner center size="lg" />;
  if (error || !movie)
    return (
      <div className={styles.errorPage}>
        <p className={styles.errorText}>⚠ {error ?? "Фильм не найден"}</p>
        <Link to="/" className={styles.backLink}>
          ← Назад к списку
        </Link>
      </div>
    );

  const title = movie.name ?? movie.alternativeName ?? "Без названия";
  const rating = movie.rating?.kp ?? movie.rating?.imdb;
  const ratingClass =
    rating !== undefined
      ? rating >= 7
        ? styles.ratingGood
        : rating >= 5
          ? styles.ratingMid
          : styles.ratingBad
      : "";

  return (
    <main className={styles.page}>
      {movie.backdrop?.url && (
        <div className={styles.backdrop}>
          <img src={movie.backdrop.url} alt="" aria-hidden="true" />
          <div className={styles.backdropOverlay} />
        </div>
      )}

      <div className={styles.container}>
        <Link to="/" className={styles.backLink}>
          ← Все фильмы
        </Link>

        <div className={styles.content}>
          <div className={styles.posterCol}>
            {movie.poster?.url ? (
              <img
                src={movie.poster.url}
                alt={title}
                className={styles.poster}
              />
            ) : (
              <div className={styles.noPoster}>НЕТ ПОСТЕРА</div>
            )}
            <div className={styles.actionBtns}>
              <button
                className={`${styles.actionBtn} ${isFavorite ? styles.actionBtnActive : ""}`}
                onClick={() =>
                  isFavorite ? removeFavorite(movie.id) : setShowFavModal(true)
                }
              >
                {isFavorite ? "★ В избранном" : "☆ В избранное"}
              </button>
              <button
                className={`${styles.actionBtn} ${isInCompare ? styles.actionBtnCompare : ""} ${!isInCompare && compareList.length >= 2 ? styles.actionBtnDisabled : ""}`}
                onClick={() =>
                  isInCompare
                    ? removeFromCompare(movie.id)
                    : compareList.length < 2 && addToCompare(movie)
                }
                disabled={!isInCompare && compareList.length >= 2}
              >
                {isInCompare ? "⇄ В сравнении" : "⇄ Сравнить"}
              </button>
            </div>
          </div>

          <div className={styles.infoCol}>
            <h1 className={styles.title}>{title}</h1>
            {movie.alternativeName && movie.alternativeName !== title && (
              <p className={styles.originalTitle}>{movie.alternativeName}</p>
            )}

            <div className={styles.badges}>
              {rating !== undefined && (
                <span className={`${styles.ratingBadge} ${ratingClass}`}>
                  ★ {rating.toFixed(1)}
                </span>
              )}
              {movie.year && <span className={styles.badge}>{movie.year}</span>}
              {movie.movieLength && (
                <span className={styles.badge}>{movie.movieLength} мин</span>
              )}
              {movie.ageRating && (
                <span className={styles.badge}>{movie.ageRating}+</span>
              )}
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className={styles.genres}>
                {movie.genres.map((g) => (
                  <span key={g.name} className={styles.genreTag}>
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            {movie.countries && movie.countries.length > 0 && (
              <p className={styles.countries}>
                {movie.countries.map((c) => c.name).join(", ")}
              </p>
            )}

            {movie.description && (
              <p className={styles.description}>{movie.description}</p>
            )}

            <div className={styles.metaTable}>
              {movie.rating?.kp && (
                <div className={styles.metaRow}>
                  <span className={styles.metaKey}>Рейтинг КП</span>
                  <span className={styles.metaVal}>{movie.rating.kp}</span>
                </div>
              )}
              {movie.rating?.imdb && (
                <div className={styles.metaRow}>
                  <span className={styles.metaKey}>Рейтинг IMDb</span>
                  <span className={styles.metaVal}>{movie.rating.imdb}</span>
                </div>
              )}
              {movie.year && (
                <div className={styles.metaRow}>
                  <span className={styles.metaKey}>Год выхода</span>
                  <span className={styles.metaVal}>{movie.year}</span>
                </div>
              )}
              {movie.movieLength && (
                <div className={styles.metaRow}>
                  <span className={styles.metaKey}>Длительность</span>
                  <span className={styles.metaVal}>
                    {movie.movieLength} мин
                  </span>
                </div>
              )}
              {movie.votes?.kp && (
                <div className={styles.metaRow}>
                  <span className={styles.metaKey}>Голосов КП</span>
                  <span className={styles.metaVal}>
                    {movie.votes.kp.toLocaleString("ru")}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showFavModal && (
        <Modal
          title="Добавить в избранное?"
          message={`Добавить «${title}» в список избранных фильмов?`}
          confirmLabel="Добавить"
          cancelLabel="Отмена"
          onConfirm={() => {
            addFavorite(movie);
            setShowFavModal(false);
          }}
          onCancel={() => setShowFavModal(false)}
        />
      )}
    </main>
  );
}
