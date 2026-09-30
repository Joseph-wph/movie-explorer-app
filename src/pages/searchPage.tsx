import { useSearchParams } from 'react-router-dom';
import { useSearchMovies } from '@/hooks/useMovies';
import { MovieGrid } from '@/components/features/movieGrid';

export default function SearchPage() {
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get('query') || '';

  const { data, isLoading } = useSearchMovies(searchQuery);

  const movies = data?.results || [];

  return (
    <div className='container mx-auto px-4 pt-32 pb-16 md:px-12'>
      <div className='space-y-6'>
        <div>
          <h1 className='text-2xl font-bold'>Search Results</h1>

          {searchQuery && (
            <p className='mt-2 text-sm text-zinc-400'>
              Hasil pencarian untuk "{searchQuery}"
            </p>
          )}
        </div>

        <MovieGrid movies={movies} isLoading={isLoading} showRank={false} />

        {!isLoading && movies.length === 0 && searchQuery && (
          <div className='flex min-h-[30vh] items-center justify-center'>
            <p className='text-sm text-zinc-400'>Film tidak ditemukan.</p>
          </div>
        )}
      </div>
    </div>
  );
}
