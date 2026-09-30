import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Movie } from '@/types/movie';

// Define your store state interface
interface MovieStore {
  favorites: Movie[];
  addFavorite: (movie: Movie) => void;
  removeFavorite: (movieId: number) => void;
  isFavorite: (movieId: number) => boolean;
}

// Create Zustand store with persist middleware
// Reference: https://zustand.docs.pmnd.rs/getting-started/introduction

export const useMovieStore = create<MovieStore>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (movie) => {
        const { favorites } = get();
        if (!favorites.some((fav) => fav.id === movie.id)) {
          set({ favorites: [...favorites, movie] });
        }
      },

      removeFavorite: (movieId) => {
        set({
          favorites: get().favorites.filter((movie) => movie.id !== movieId),
        });
      },

      isFavorite: (movieId) => {
        return get().favorites.some((movie) => movie.id === movieId);
      },
    }),
    {
      name: 'movie-watchlist-storage',
    }
  )
);
