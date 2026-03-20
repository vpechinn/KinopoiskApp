import { useState, useEffect, useCallback, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchMovies } from "../api/kinopoisk";
import type { MovieShort, FiltersState } from "../types";
import { MIN_YEAR, CURRENT_YEAR } from "../types";

function parseFiltersFromParams(params: URLSearchParams): FiltersState {
  return {
    genres: params.getAll("genre"),
    ratingFrom: Number(params.get("ratingFrom") ?? 0),
    ratingTo: Number(params.get("ratingTo") ?? 10),
    yearFrom: Number(params.get("yearFrom") ?? MIN_YEAR),
    yearTo: Number(params.get("yearTo") ?? CURRENT_YEAR),
    page: 1,
  };
}

export function useMovies() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState<MovieShort[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const pageRef = useRef(1);
  const loadingRef = useRef(false); // sync guard against overlapping calls

  const filters = parseFiltersFromParams(searchParams);

  const loadMovies = useCallback(async (f: FiltersState, reset: boolean) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMovies(f);
      setMovies((prev) => (reset ? data.items : [...prev, ...data.items]));
      setHasMore(f.page < data.totalPages);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Ошибка загрузки";
      setError(msg);
      setHasMore(false);
    } finally {
      setLoading(false);
      loadingRef.current = false;
      if (reset) setInitialLoading(false);
    }
  }, []);

  // Reset when filters change
  useEffect(() => {
    pageRef.current = 1;
    loadingRef.current = false;
    setInitialLoading(true);
    setMovies([]);
    setHasMore(true);
    loadMovies({ ...filters, page: 1 }, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()]);

  const loadMore = useCallback(() => {
    if (loadingRef.current || !hasMore) return;
    pageRef.current += 1;
    loadMovies({ ...filters, page: pageRef.current }, false);
  }, [hasMore, filters, loadMovies]);

  const updateFilters = useCallback(
    (newFilters: Omit<FiltersState, "page">) => {
      const params = new URLSearchParams();
      newFilters.genres.forEach((g) => params.append("genre", g));
      if (newFilters.ratingFrom !== 0)
        params.set("ratingFrom", String(newFilters.ratingFrom));
      if (newFilters.ratingTo !== 10)
        params.set("ratingTo", String(newFilters.ratingTo));
      if (newFilters.yearFrom !== MIN_YEAR)
        params.set("yearFrom", String(newFilters.yearFrom));
      if (newFilters.yearTo !== CURRENT_YEAR)
        params.set("yearTo", String(newFilters.yearTo));
      setSearchParams(params);
    },
    [setSearchParams],
  );

  return {
    movies,
    loading,
    initialLoading,
    error,
    hasMore,
    filters,
    loadMore,
    updateFilters,
  };
}
