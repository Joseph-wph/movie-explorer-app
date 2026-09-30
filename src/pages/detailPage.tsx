import { useParams, Link } from 'react-router-dom';
import { useMovieDetails } from '@/hooks/useMovies';
import { getImageUrl, formatRuntime, formatDate } from '@/lib/utils';
import { Star, ArrowLeft, Heart } from 'lucide-react';
import { useMovieStore } from '@/store/movieStore';
import type { Video, Cast } from '@/types/movie';

export default function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const movieId = Number(id);

  const { movie, credits, videos, isLoading, isError } =
    useMovieDetails(movieId);
  const { addFavorite, removeFavorite, isFavorite } = useMovieStore();

  if (isLoading) {
    return (
      <div className='flex items-center justify-center min-h-[60vh]'>
        <div className='text-muted-foreground animate-pulse text-lg'>
          Memuat detail film...
        </div>
      </div>
    );
  }

  if (isError || !movie) {
    return (
      <div className='flex flex-col items-center justify-center min-h-[60vh] gap-4'>
        <p className='text-muted-foreground'>
          Gagal memuat detail film atau film tidak ditemukan.
        </p>
        <Link to='/' className='text-primary hover:underline font-medium'>
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  // Menggunakan tipe Video yang sudah didefinisikan di movie.ts
  const trailer = videos?.results?.find(
    (v: Video) => v.type === 'Trailer' && v.site === 'YouTube'
  );

  const favoriteStatus = isFavorite(movie.id);

  return (
    <div className='space-y-8 pb-16'>
      {/* Tombol Kembali */}
      <div>
        <Link
          to='/'
          className='inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition'
        >
          <ArrowLeft className='w-4 h-4' /> Kembali ke Beranda
        </Link>
      </div>

      {/* Hero Detail Section */}
      <div className='relative w-full rounded-2xl overflow-hidden bg-muted border border-border'>
        <div className='absolute inset-0'>
          <img
            src={getImageUrl(movie.backdrop_path, 'original')}
            alt={movie.title}
            className='w-full h-full object-cover opacity-30'
          />
          <div className='absolute inset-0 bg-linear-to-t from-background via-background/60 to-transparent' />
        </div>

        <div className='relative p-6 md:p-10 flex flex-col md:flex-row gap-8 items-start md:items-end min-h-105 justify-end'>
          <img
            src={getImageUrl(movie.poster_path, 'w500')}
            alt={movie.title}
            className='w-40 md:w-52 rounded-xl shadow-lg border border-border hidden sm:block object-cover aspect-2/3'
          />

          <div className='space-y-4 flex-1'>
            <div className='flex flex-wrap gap-2'>
              {movie.genres?.map((g) => (
                <span
                  key={g.id}
                  className='bg-primary/20 text-primary border border-primary/30 text-xs px-3 py-1 rounded-full font-medium'
                >
                  {g.name}
                </span>
              ))}
            </div>

            <h1 className='text-3xl md:text-5xl font-extrabold tracking-tight text-foreground'>
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className='text-muted-foreground italic text-sm md:text-base'>
                "{movie.tagline}"
              </p>
            )}

            <div className='flex flex-wrap items-center gap-4 text-sm text-muted-foreground'>
              <span>{formatDate(movie.release_date)}</span>
              <span>•</span>
              <span>{formatRuntime(movie.runtime)}</span>
              <span>•</span>
              <div className='flex items-center gap-1 text-amber-500 font-semibold'>
                <Star className='w-4 h-4 fill-current' />
                <span>{movie.vote_average?.toFixed(1)} / 10</span>
              </div>
            </div>

            <button
              onClick={() =>
                favoriteStatus ? removeFavorite(movie.id) : addFavorite(movie)
              }
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition text-sm shadow-sm ${
                favoriteStatus
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                  : 'bg-card text-foreground hover:bg-accent border border-border'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${favoriteStatus ? 'fill-current' : ''}`}
              />
              {favoriteStatus ? 'Hapus dari Watchlist' : 'Tambah ke Watchlist'}
            </button>
          </div>
        </div>
      </div>

      {/* Konten Utama (Sinopsis & Cast) */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
        <div className='lg:col-span-2 space-y-6'>
          <div className='bg-card border border-border rounded-xl p-6 space-y-3'>
            <h2 className='text-xl font-bold'>Sinopsis</h2>
            <p className='text-muted-foreground leading-relaxed text-sm md:text-base'>
              {movie.overview}
            </p>
          </div>

          {/* Trailer YouTube */}
          {trailer && (
            <div className='bg-card border border-border rounded-xl p-6 space-y-4'>
              <h2 className='text-xl font-bold'>Official Trailer</h2>
              <div className='aspect-video w-full rounded-lg overflow-hidden bg-muted border border-border'>
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title={trailer.name}
                  className='w-full h-full'
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>

        {/* Cast / Pemeran Utama */}
        <div className='space-y-4'>
          <h2 className='text-xl font-bold'>Pemeran Utama</h2>
          <div className='bg-card border border-border rounded-xl p-4 space-y-3 max-h-137.5 overflow-y-auto'>
            {!credits?.cast || credits.cast.length === 0 ? (
              <p className='text-sm text-muted-foreground text-center py-4'>
                Data pemeran tidak tersedia.
              </p>
            ) : (
              credits.cast.slice(0, 12).map((actor: Cast) => (
                <div key={actor.id} className='flex items-center gap-3'>
                  <img
                    src={getImageUrl(actor.profile_path, 'w185')}
                    alt={actor.name}
                    className='w-11 h-11 rounded-full object-cover bg-muted border border-border'
                  />
                  <div>
                    <h4 className='text-sm font-semibold text-foreground line-clamp-1'>
                      {actor.name}
                    </h4>
                    <p className='text-xs text-muted-foreground line-clamp-1'>
                      {actor.character}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
