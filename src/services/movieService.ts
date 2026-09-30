import api from '@/lib/axios';
import type {
  MovieResponse,
  MovieDetail,
  CreditsResponse,
  VideoResponse,
} from '@/types/movie';

// Service functions to fetch data from TMDB API
// Reference: https://developer.themoviedb.org/reference/intro/getting-started

export const movieService = {
  // Mengambil daftar film populer / trending
  getPopularMovies: async (): Promise<MovieResponse> => {
    const response = await api.get<MovieResponse>('/trending/movie/day');
    return response.data;
  },

  // Mengambil daftar film yang sedang tayang (Now Playing)
  getNowPlayingMovies: async (): Promise<MovieResponse> => {
    const response = await api.get<MovieResponse>('/movie/now_playing');
    return response.data;
  },

  // Mengambil detail lengkap film berdasarkan ID
  getMovieDetails: async (movieId: number): Promise<MovieDetail> => {
    const response = await api.get<MovieDetail>(`/movie/${movieId}`);
    return response.data;
  },

  // Mengambil informasi pemeran (cast & crew) suatu film
  getMovieCredits: async (movieId: number): Promise<CreditsResponse> => {
    const response = await api.get<CreditsResponse>(
      `/movie/${movieId}/credits`
    );
    return response.data;
  },

  // Mengambil video/trailer suatu film
  getMovieVideos: async (movieId: number): Promise<VideoResponse> => {
    const response = await api.get<VideoResponse>(`/movie/${movieId}/videos`);
    return response.data;
  },

  // Mencari film berdasarkan keyword
  searchMovies: async (query: string): Promise<MovieResponse> => {
    const response = await api.get<MovieResponse>('/search/movie', {
      params: { query },
    });
    return response.data;
  },
};
