import { useQuery } from '@tanstack/react-query';
import { movieService } from '@/services/movieService';

// Custom hooks using React Query
// Reference: https://tanstack.com/query/latest/docs/framework/react/overview

// Hook to fetch popular movies
export const usePopularMovies = () => {
  return useQuery({
    queryKey: ['movies', 'popular'],
    queryFn: movieService.getPopularMovies,
  });
};

// Hook untuk mengambil film now playing (new release)
export const useNowPlayingMovies = () => {
  return useQuery({
    queryKey: ['movies', 'nowPlaying'],
    queryFn: movieService.getNowPlayingMovies,
  });
};

// Hook untuk mengambil detail film beserta credits dan videos berdasarkan ID
export const useMovieDetails = (movieId: number) => {
  const movieQuery = useQuery({
    queryKey: ['movieDetail', movieId],
    queryFn: () => movieService.getMovieDetails(movieId),
    enabled: !!movieId,
  });

  const creditsQuery = useQuery({
    queryKey: ['movieCredits', movieId],
    queryFn: () => movieService.getMovieCredits(movieId),
    enabled: !!movieId,
  });

  const videosQuery = useQuery({
    queryKey: ['movieVideos', movieId],
    queryFn: () => movieService.getMovieVideos(movieId),
    enabled: !!movieId,
  });

  return {
    movie: movieQuery.data,
    credits: creditsQuery.data,
    videos: videosQuery.data,
    isLoading:
      movieQuery.isLoading || creditsQuery.isLoading || videosQuery.isLoading,
    isError: movieQuery.isError || creditsQuery.isError || videosQuery.isError,
  };
};

// Hook untuk fitur pencarian film
export const useSearchMovies = (query: string) => {
  return useQuery({
    queryKey: ['movies', 'search', query],
    queryFn: () => movieService.searchMovies(query),
    enabled: !!query && query.trim().length > 0,
  });
};

export const useMovieVideos = (movieId: number) => {
  return useQuery({
    queryKey: ['movieVideos', movieId],
    queryFn: () => movieService.getMovieVideos(movieId),
    enabled: !!movieId,
  });
};
