import { Link } from "react-router-dom";
import type { MovieShort } from "../../types";
import { useFavoritesStore, useCompareStore } from "../../store";
import styles from "./MovieCard.module.css";

interface Props {
  movie: MovieShort;
  onAddFavorite?: (movie: MovieShort) => void;
}

export function MovieCard({ movie, onAddFavorite }: Props) {
  const isFavorite = useFavoritesStore((s) => s.isFavorite(movie.id));
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);
  const isInCompare = useCompareStore((s) => s.isInCompare(movie.id));
  const addToCompare = useCompareStore((s) => s.addToCompare);
  const removeFromCompare = useCompareStore((s) => s.removeFromCompare);
  const compareList = useCompareStore((s) => s.compareList);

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

  const canAddToCompare = isInCompare || compareList.length < 2;

  function handleFavClick(e: React.MouseEvent) {
    e.preventDefault();
    if (isFavorite) removeFavorite(movie.id);
    else onAddFavorite?.(movie);
  }

  function handleCompareClick(e: React.MouseEvent) {
    e.preventDefault();
    if (isInCompare) removeFromCompare(movie.id);
    else if (compareList.length < 2) addToCompare(movie);
  }

  return (
    <Link to={`/movie/${movie.id}`} className={styles.card}>
      <div className={styles.poster}>
        {movie.poster?.previewUrl ? (
          <img src={movie.poster.previewUrl} alt={title} loading="lazy" />
        ) : (
          <div className={styles.noPoster}>
            <span>
              НЕТ
              <br />
              ПОСТЕРА
            </span>
          </div>
        )}
        {rating !== undefined && (
          <div className={`${styles.rating} ${ratingClass}`}>
            {rating.toFixed(1)}
          </div>
        )}
        <div className={styles.actions}>
          <button
            className={`${styles.actionBtn} ${isFavorite ? styles.actionActive : ""}`}
            onClick={handleFavClick}
            title={isFavorite ? "Удалить из избранного" : "В избранное"}
          >
            {isFavorite ? "★" : "☆"}
          </button>
          <button
            className={`${styles.actionBtn} ${isInCompare ? styles.actionCompare : ""} ${!canAddToCompare ? styles.actionDisabled : ""}`}
            onClick={handleCompareClick}
            disabled={!canAddToCompare && !isInCompare}
            title={
              isInCompare
                ? "Убрать из сравнения"
                : compareList.length >= 2
                  ? "Максимум 2 фильма"
                  : "Сравнить"
            }
          >
            ⇄
          </button>
        </div>
      </div>
      <div className={styles.info}>
        <p className={styles.title}>{title}</p>
        <div className={styles.meta}>
          {movie.year && <span className={styles.year}>{movie.year}</span>}
          {movie.genres?.[0] && (
            <span className={styles.genre}>{movie.genres[0].name}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
