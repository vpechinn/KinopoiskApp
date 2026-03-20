export interface Movie {
  id: number;
  name?: string;
  alternativeName?: string;
  type?: string;
  isSeries?: boolean;
  year?: number;
  description?: string;
  movieLength?: number;
  ageRating?: number;
  poster?: { url?: string; previewUrl?: string };
  backdrop?: { url?: string; previewUrl?: string };
  rating?: { kp?: number; imdb?: number };
  votes?: { kp?: number; imdb?: number };
  genres?: { name: string }[];
  countries?: { name: string }[];
  names?: { name: string; language?: string }[];
  ticketsOnSale?: boolean;
}

export type MovieShort = Movie;

export interface MoviesResponse {
  total: number;
  totalPages: number;
  items: MovieShort[];
}

export interface FiltersState {
  genres: string[];
  ratingFrom: number;
  ratingTo: number;
  yearFrom: number;
  yearTo: number;
  page: number;
}

export const GENRES = [
  "аниме",
  "биография",
  "боевик",
  "вестерн",
  "документальный",
  "драма",
  "история",
  "комедия",
  "короткометражка",
  "криминал",
  "мелодрама",
  "мультфильм",
  "мюзикл",
  "приключения",
  "семейный",
  "спорт",
  "триллер",
  "ужасы",
  "фантастика",
  "фэнтези",
];

export const CURRENT_YEAR = new Date().getFullYear();
export const MIN_YEAR = 1990;
