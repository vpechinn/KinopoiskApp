import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MovieShort } from "../types";

interface FavoritesStore {
  favorites: MovieShort[];
  addFavorite: (movie: MovieShort) => void;
  removeFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
}

interface CompareStore {
  compareList: MovieShort[];
  addToCompare: (movie: MovieShort) => void;
  removeFromCompare: (id: number) => void;
  isInCompare: (id: number) => boolean;
  clearCompare: () => void;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (movie) =>
        set((state) => ({
          favorites: state.favorites.some((f) => f.id === movie.id)
            ? state.favorites
            : [movie, ...state.favorites],
        })),
      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => f.id !== id),
        })),
      isFavorite: (id) => get().favorites.some((f) => f.id === id),
    }),
    { name: "movie-favorites" },
  ),
);

export const useCompareStore = create<CompareStore>()((set, get) => ({
  compareList: [],
  addToCompare: (movie) =>
    set((state) => {
      if (state.compareList.some((m) => m.id === movie.id)) return state;
      return { compareList: [movie, ...state.compareList].slice(0, 2) };
    }),
  removeFromCompare: (id) =>
    set((state) => ({
      compareList: state.compareList.filter((m) => m.id !== id),
    })),
  isInCompare: (id) => get().compareList.some((m) => m.id === id),
  clearCompare: () => set({ compareList: [] }),
}));
