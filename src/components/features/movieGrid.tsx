import type { Movie } from '@/types/movie';

import { MovieCard } from './movieCard';

interface MovieGridProps {
  movies: Movie[];
  isLoading?: boolean;
  showRank?: boolean;
}

export function MovieGrid({
  movies,
  isLoading,
  showRank = true,
}: MovieGridProps) {
  if (isLoading) {
    return (
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className='aspect-2/3 bg-muted animate-pulse rounded-xl'
          />
        ))}
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className='text-center py-12 text-muted-foreground'>
        Tidak ada film ditemukan.
      </div>
    );
  }

  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          rank={showRank ? undefined : undefined}
        />
      ))}
    </div>
  );
}
