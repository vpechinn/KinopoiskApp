import { Link } from "react-router-dom";
import { useCompareStore } from "../../store";
import type { MovieShort } from "../../types";
import styles from "./Compare.module.css";

function val(v: string | number | undefined | null, fallback = "—") {
  return v !== undefined && v !== null && v !== "" ? String(v) : fallback;
}

interface Row {
  label: string;
  getValue: (m: MovieShort) => string;
}

const ROWS: Row[] = [
  { label: "Название", getValue: (m) => val(m.name ?? m.alternativeName) },
  { label: "Год выпуска", getValue: (m) => val(m.year) },
  { label: "Рейтинг КП", getValue: (m) => val(m.rating?.kp) },
  { label: "Рейтинг IMDb", getValue: (m) => val(m.rating?.imdb) },
  {
    label: "Жанры",
    getValue: (m) => m.genres?.map((g) => g.name).join(", ") ?? "—",
  },
  {
    label: "Длительность",
    getValue: (m) => (m.movieLength ? `${m.movieLength} мин` : "—"),
  },
  {
    label: "Страны",
    getValue: (m) => m.countries?.map((c) => c.name).join(", ") ?? "—",
  },
];

export function Compare() {
  const compareList = useCompareStore((s) => s.compareList);
  const removeFromCompare = useCompareStore((s) => s.removeFromCompare);
  const clearCompare = useCompareStore((s) => s.clearCompare);

  const [a, b] = compareList;

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.heading}>
            <span className={styles.headingAccent}>⇄</span> СРАВНЕНИЕ
          </h1>
          {compareList.length > 0 && (
            <button className={styles.clearBtn} onClick={clearCompare}>
              Очистить
            </button>
          )}
        </div>

        {compareList.length === 0 && (
          <div className={styles.empty}>
            <p className={styles.emptyIcon}>⇄</p>
            <p className={styles.emptyTitle}>Нет фильмов для сравнения</p>
            <p className={styles.emptyHint}>
              Добавляйте до 2 фильмов через кнопку ⇄ на карточке
            </p>
            <Link to="/" className={styles.browseLink}>
              Выбрать фильмы →
            </Link>
          </div>
        )}

        {compareList.length === 1 && (
          <div className={styles.oneFilm}>
            <p className={styles.oneFilmText}>
              Добавьте ещё один фильм для сравнения
            </p>
            <div className={styles.singleCard}>
              <MovieMiniCard
                movie={a}
                onRemove={() => removeFromCompare(a.id)}
              />
              <div className={styles.placeholder}>
                <span>+ ФИЛЬМ</span>
              </div>
            </div>
          </div>
        )}

        {compareList.length === 2 && (
          <div className={styles.compareLayout}>
            {/* Posters row */}
            <div className={styles.postersRow}>
              <div />
              <MovieMiniCard
                movie={a}
                onRemove={() => removeFromCompare(a.id)}
              />
              <MovieMiniCard
                movie={b}
                onRemove={() => removeFromCompare(b.id)}
              />
            </div>

            {/* Data table */}
            <div className={styles.table}>
              {ROWS.map((row) => {
                const va = row.getValue(a);
                const vb = row.getValue(b);
                return (
                  <div key={row.label} className={styles.tableRow}>
                    <div className={styles.tableLabel}>{row.label}</div>
                    <div
                      className={`${styles.tableCell} ${va === vb ? "" : styles.diff}`}
                    >
                      {va}
                    </div>
                    <div
                      className={`${styles.tableCell} ${va === vb ? "" : styles.diff}`}
                    >
                      {vb}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

function MovieMiniCard({
  movie,
  onRemove,
}: {
  movie: MovieShort;
  onRemove: () => void;
}) {
  const title = movie.name ?? movie.alternativeName ?? "Без названия";
  return (
    <div className={styles.miniCard}>
      <button className={styles.removeBtn} onClick={onRemove} title="Убрать">
        ✕
      </button>
      <Link to={`/movie/${movie.id}`}>
        {movie.poster?.previewUrl ? (
          <img
            src={movie.poster?.previewUrl}
            alt={title}
            className={styles.miniPoster}
          />
        ) : (
          <div className={styles.miniNoPoster}>НЕТ ПОСТЕРА</div>
        )}
        <p className={styles.miniTitle}>{title}</p>
      </Link>
    </div>
  );
}
