import { useState } from 'react';

import { useNowPlayingMovies } from '@/hooks/useMovies';

import { MovieGrid } from '@/components/features/movieGrid';

export function NewRelease() {
  const [visibleMovies, setVisibleMovies] = useState(10);

  const { data, isLoading } = useNowPlayingMovies();

  const allMovies = data?.results || [];

  const movies = allMovies.slice(0, visibleMovies);

  const handleLoadMore = () => {
    setVisibleMovies((prev) => prev + 5);
  };

  const hasMoreMovies = visibleMovies < allMovies.length;

  return (
    <section className='relative w-full py-12'>
      <div className='w-full max-w-350 mx-auto px-6 md:px-12 lg:px-24'>
        <div className='space-y-6'>
          <h2 className='text-xl font-bold'>New Release</h2>

          <MovieGrid movies={movies} isLoading={isLoading} showRank={false} />

          {/* Load More */}
          {hasMoreMovies && (
            <div className='relative flex justify-center pt-12'>
              {/* Gradient */}
              <div className='pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-black via-black/70 to-transparent' />

              <button
                type='button'
                onClick={handleLoadMore}
                className='relative z-10 rounded-full border border-zinc-700 bg-black/80 px-8 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-black'
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
