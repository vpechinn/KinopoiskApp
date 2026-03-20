import axios from "axios";
import type { MoviesResponse, Movie, FiltersState } from "../types";

const BASE_URL = "/api/v1.4";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "X-API-KEY": import.meta.env.VITE_KINOPOISK_API_KEY ?? "",
  },
});

export async function fetchMovies(
  filters: FiltersState,
): Promise<MoviesResponse> {
  const params: Record<string, string | number | string[]> = {
    page: filters.page,
    limit: 60,
    "rating.kp": `${filters.ratingFrom}-${filters.ratingTo}`,
    year: `${filters.yearFrom}-${filters.yearTo}`,
    sortField: "rating.kp",
    sortType: "-1",
    type: "movie",
  };

  if (filters.genres.length > 0) {
    params["genres.name"] = filters.genres;
  }

  const response = await api.get<any>("/movie", { params });
  const raw = response.data;

  // kinopoisk.dev v1.4 возвращает поле "docs", а не "items"
  return {
    total: raw.total ?? 0,
    totalPages: raw.pages ?? raw.totalPages ?? 1,
    items: raw.docs ?? raw.items ?? [],
  };
}

export async function fetchMovieById(id: number): Promise<Movie> {
  const response = await api.get<Movie>(`/movie/${id}`);
  return response.data;
}

export default api;
