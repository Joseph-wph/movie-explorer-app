import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMovieDetails } from '@/hooks/useMovies';
import { useMovieStore } from '@/store/movieStore';
import { DetailHero } from '@/components/movieDetail/detailHero';
import { MovieOverview } from '@/components/movieDetail/movieOverview';
import { CastCrew } from '@/components/movieDetail/castCrew';
import { DetailLoading } from '@/components/movieDetail/detailLoading';
import { DetailError } from '@/components/movieDetail/detailError';
import { CustomToast } from '@/components/ui/customToast';
import type { Video } from '@/types/movie';

export default function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const movieId = Number(id);

  // State untuk mengontrol Custom Toast
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const { movie, credits, videos, isLoading, isError } =
    useMovieDetails(movieId);

  const { addFavorite, removeFavorite, isFavorite } = useMovieStore();

  if (isLoading) {
    return <DetailLoading />;
  }

  if (isError || !movie) {
    return <DetailError />;
  }

  const trailer = videos?.results?.find(
    (video: Video) => video.type === 'Trailer' && video.site === 'YouTube'
  );

  const favoriteStatus = isFavorite(movie.id);

  const handleFavorite = () => {
    if (favoriteStatus) {
      removeFavorite(movie.id);
      setToastMessage('Delete From Favorites');
      setShowToast(true);
      return;
    }

    addFavorite(movie);
    setToastMessage('Success Add to Favorites');
    setShowToast(true);
  };

  return (
    <div className='min-h-screen bg-black pb-20 text-white'>
      <DetailHero
        movie={movie}
        trailer={trailer}
        favoriteStatus={favoriteStatus}
        onFavorite={handleFavorite}
      />

      <main className='mx-auto max-w-6xl px-6'>
        <MovieOverview overview={movie.overview} />
        <CastCrew cast={credits?.cast} />
      </main>

      {/* Panggil Custom Toast */}
      <CustomToast
        message={toastMessage}
        isOpen={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}
