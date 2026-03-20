import { useState } from 'react'
import type { FiltersState } from '../../types'
import { GENRES, MIN_YEAR, CURRENT_YEAR } from '../../types'
import styles from './Filters.module.css'

interface Props {
  filters: FiltersState
  onApply: (f: Omit<FiltersState, 'page'>) => void
}

export function Filters({ filters, onApply }: Props) {
  const [genres, setGenres] = useState<string[]>(filters.genres)
  const [ratingFrom, setRatingFrom] = useState(filters.ratingFrom)
  const [ratingTo, setRatingTo] = useState(filters.ratingTo)
  const [yearFrom, setYearFrom] = useState(filters.yearFrom)
  const [yearTo, setYearTo] = useState(filters.yearTo)
  const [open, setOpen] = useState(false)

  function toggleGenre(g: string) {
    setGenres((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
    )
  }

  function handleApply() {
    onApply({ genres, ratingFrom, ratingTo, yearFrom, yearTo })
    setOpen(false)
  }

  function handleReset() {
    setGenres([])
    setRatingFrom(0)
    setRatingTo(10)
    setYearFrom(MIN_YEAR)
    setYearTo(CURRENT_YEAR)
    onApply({ genres: [], ratingFrom: 0, ratingTo: 10, yearFrom: MIN_YEAR, yearTo: CURRENT_YEAR })
    setOpen(false)
  }

  const activeCount =
    genres.length +
    (ratingFrom !== 0 || ratingTo !== 10 ? 1 : 0) +
    (yearFrom !== MIN_YEAR || yearTo !== CURRENT_YEAR ? 1 : 0)

  return (
    <div className={styles.wrapper}>
      <button
        className={`${styles.toggle} ${open ? styles.toggleOpen : ''}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span>Фильтры</span>
        {activeCount > 0 && <span className={styles.count}>{activeCount}</span>}
        <span className={styles.arrow}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className={styles.panel}>
          <div className={styles.section}>
            <p className={styles.label}>Жанры</p>
            <div className={styles.genreGrid}>
              {GENRES.map((g) => (
                <button
                  key={g}
                  className={`${styles.genreBtn} ${genres.includes(g) ? styles.genreActive : ''}`}
                  onClick={() => toggleGenre(g)}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <p className={styles.label}>
              Рейтинг: {ratingFrom} — {ratingTo}
            </p>
            <div className={styles.rangeRow}>
              <input
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={ratingFrom}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setRatingFrom(Math.min(v, ratingTo - 0.5))
                }}
                className={styles.range}
              />
              <input
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={ratingTo}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setRatingTo(Math.max(v, ratingFrom + 0.5))
                }}
                className={styles.range}
              />
            </div>
          </div>

          <div className={styles.section}>
            <p className={styles.label}>
              Год выпуска: {yearFrom} — {yearTo}
            </p>
            <div className={styles.rangeRow}>
              <input
                type="range"
                min={MIN_YEAR}
                max={CURRENT_YEAR}
                value={yearFrom}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setYearFrom(Math.min(v, yearTo - 1))
                }}
                className={styles.range}
              />
              <input
                type="range"
                min={MIN_YEAR}
                max={CURRENT_YEAR}
                value={yearTo}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setYearTo(Math.max(v, yearFrom + 1))
                }}
                className={styles.range}
              />
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.btnReset} onClick={handleReset}>
              Сбросить
            </button>
            <button className={styles.btnApply} onClick={handleApply}>
              Применить
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
