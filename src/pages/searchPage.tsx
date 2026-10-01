import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import iconNotFound from '@/assets/icons/notFound.png';

import { useMovieVideos, useSearchMovies } from '@/hooks/useMovies';
import { useMovieStore } from '@/store/movieStore';

import { Button } from '@/components/ui/button';
import { TrailerDialog } from '@/components/movieDetail/trailerDialog';
import { CustomToast } from '@/components/ui/customToast';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';

const getImageUrl = (
  path: string | null | undefined,
  size: string = 'w500'
) => {
  if (!path) return '';

  return `${IMAGE_BASE_URL}${size}${path}`;
};

/* =========================================================
   SEARCH MOVIE ACTIONS
========================================================= */

interface SearchMovieActionsProps {
  movieId: number;
}

function SearchMovieActions({ movieId }: SearchMovieActionsProps) {
  const { data, isLoading } = useMovieVideos(movieId);

  const trailer = data?.results?.find(
    (video) => video.site === 'YouTube' && video.type === 'Trailer'
  );

  // Film tidak memiliki trailer
  if (isLoading || !trailer) {
    return null;
  }

  return <TrailerDialog trailer={trailer} />;
}

/* =========================================================
   SEARCH PAGE
========================================================= */

export default function SearchPage() {
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get('query') || '';

  const { data, isLoading } = useSearchMovies(searchQuery);

  const movies = data?.results || [];

  /* =======================================================
     FAVORITE STORE
  ======================================================= */

  const { addFavorite, removeFavorite, isFavorite } = useMovieStore();

  /* =======================================================
     TOAST
  ======================================================= */

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleFavorite = (movie: (typeof movies)[number]) => {
    const favoriteStatus = isFavorite(movie.id);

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
    <main className='min-h-screen bg-black text-white'>
      <div
        className='
          mx-auto
          w-full
          max-w-7xl
          px-4
          pt-24
          pb-20

          sm:px-6

          md:px-10
          md:pt-32

          lg:px-12
        '
      >
        {/* =================================================
            LOADING
        ================================================== */}

        {isLoading && (
          <div className='space-y-8'>
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className='
                  flex
                  gap-4
                  md:gap-7
                  animate-pulse
                '
              >
                {/* Poster Skeleton */}
                <div
                  className='
                    shrink-0
                    w-26
                    h-39

                    md:w-45
                    md:h-67.5

                    rounded-xl
                    bg-zinc-900
                  '
                />

                {/* Content Skeleton */}
                <div
                  className='
                    flex-1
                    min-w-0
                    space-y-4
                    pt-1
                  '
                >
                  <div
                    className='
                      h-6
                      w-3/4
                      rounded
                      bg-zinc-900
                    '
                  />

                  <div
                    className='
                      h-4
                      w-24
                      rounded
                      bg-zinc-900
                    '
                  />

                  <div
                    className='
                      h-4
                      w-full
                      rounded
                      bg-zinc-900
                    '
                  />

                  <div
                    className='
                      h-4
                      w-4/5
                      rounded
                      bg-zinc-900
                    '
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* =================================================
            EMPTY STATE
        ================================================== */}

        {!isLoading && movies.length === 0 && searchQuery && (
          <div
            className='
              flex
              min-h-[calc(100vh-300px)]
              flex-col
              items-center
              justify-center
              px-4
              text-center
            '
          >
            <img
              src={iconNotFound}
              alt='Data Not Found'
              className='
                w-37.5
                h-37.5
                object-contain

                sm:w-45
                sm:h-45

                md:w-52.5
                md:h-52.5
              '
            />

            <h2
              className='
                mt-5
                text-[16px]
                font-bold
                md:text-[18px]
              '
            >
              Data Not Found
            </h2>

            <p
              className='
                mt-2
                text-sm
                text-zinc-400
                md:text-[15px]
              '
            >
              Try other keywords
            </p>
          </div>
        )}

        {/* =================================================
            SEARCH RESULTS
        ================================================== */}

        {!isLoading && movies.length > 0 && (
          <div className='space-y-10 md:space-y-12'>
            {movies.map((movie) => {
              const favoriteStatus = isFavorite(movie.id);

              return (
                <article
                  key={movie.id}
                  className='
                    relative
                    flex
                    flex-col
                    gap-4

                    md:flex-row
                    md:gap-7
                  '
                >
                  {/* =================================================
                      MOVIE MAIN ROW
                  ================================================== */}

                  <div
                    className='
                      flex
                      w-full
                      gap-4

                      md:gap-7
                    '
                  >
                    {/* =================================================
                        POSTER
                    ================================================== */}

                    <Link
                      to={`/movie/${movie.id}`}
                      className='block shrink-0'
                      aria-label={`View ${movie.title}`}
                    >
                      {movie.poster_path ? (
                        <img
                          src={getImageUrl(movie.poster_path, 'w500')}
                          alt={movie.title}
                          className='
                            w-26
                            h-39

                            sm:w-28
                            sm:h-42

                            md:w-45
                            md:h-67.5

                            object-cover
                            rounded-xl

                            border
                            border-white/10

                            shadow-lg

                            transition-transform
                            hover:scale-[1.02]
                          '
                        />
                      ) : (
                        <div
                          className='
                            flex
                            items-center
                            justify-center

                            w-26
                            h-39

                            sm:w-28
                            sm:h-42

                            md:w-45
                            md:h-67.5

                            rounded-xl
                            bg-zinc-900
                            border
                            border-white/10
                          '
                        >
                          <span className='text-xs text-zinc-500'>
                            No Image
                          </span>
                        </div>
                      )}
                    </Link>

                    {/* =================================================
                        MOVIE CONTENT
                    ================================================== */}

                    <div
                      className='
                        flex-1
                        min-w-0
                        pt-0.5

                        md:pt-1
                        md:pr-20
                      '
                    >
                      {/* TITLE */}

                      <h2
                        className='
                          text-[18px]
                          leading-tight
                          font-extrabold

                          sm:text-[20px]

                          md:text-[25px]
                          md:leading-tight
                        '
                      >
                        <Link
                          to={`/movie/${movie.id}`}
                          className='
                            transition-colors
                            hover:text-primary-300
                          '
                        >
                          {movie.title}
                        </Link>
                      </h2>

                      {/* RATING */}

                      <div
                        className='
                          mt-2
                          flex
                          items-center
                          gap-1.5
                          text-sm
                          text-white
                        '
                      >
                        <Star
                          className='
                            h-4
                            w-4
                            fill-yellow-400
                            text-yellow-400

                            md:h-5
                            md:w-5
                          '
                        />

                        <span>
                          {movie.vote_average?.toFixed(1)}
                          /10
                        </span>
                      </div>

                      {/* DESCRIPTION */}

                      <p
                        className='
                          mt-3
                          max-w-3xl

                          text-[13px]
                          leading-5

                          text-zinc-400

                          line-clamp-3

                          sm:text-sm
                          sm:leading-6

                          md:mt-4
                          md:text-[15px]
                          md:leading-6
                          md:line-clamp-3
                        '
                      >
                        {movie.overview || 'No description available.'}
                      </p>

                      {/* DESKTOP TRAILER */}

                      <div
                        className='
                          mt-6
                          hidden
                          md:block
                        '
                      >
                        <SearchMovieActions movieId={movie.id} />
                      </div>
                    </div>

                    {/* =================================================
                        DESKTOP FAVORITE
                    ================================================== */}

                    <div
                      className='
                        absolute
                        right-0
                        top-0
                        hidden
                        md:block
                      '
                    >
                      <Button
                        variant='outline'
                        size='icon'
                        onClick={() => handleFavorite(movie)}
                        aria-label={
                          favoriteStatus
                            ? 'Remove from favorites'
                            : 'Add to favorites'
                        }
                        className='
    h-12
    w-12
    rounded-full
    bg-black/70
    border
    border-white/15
    hover:bg-white/10
  '
                      >
                        <Heart
                          className={
                            favoriteStatus
                              ? 'h-5 w-5 fill-red-500 text-red-500'
                              : 'h-5 w-5 text-white'
                          }
                        />
                      </Button>
                    </div>
                  </div>

                  {/* =================================================
                      MOBILE ACTIONS
                  ================================================== */}

                  <div
                    className='
                      flex
                      w-full
                      items-center
                      gap-3

                      md:hidden
                    '
                  >
                    {/* Trailer */}

                    <div className='min-w-0 flex-1'>
                      <SearchMovieActions movieId={movie.id} />
                    </div>

                    {/* Favorite */}

                    <Button
                      variant='outline'
                      size='icon'
                      onClick={() => handleFavorite(movie)}
                      aria-label={
                        favoriteStatus
                          ? 'Remove from favorites'
                          : 'Add to favorites'
                      }
                      className='
    h-11
    w-11
    shrink-0
    rounded-full
    bg-black/70
    border
    border-white/15
    hover:bg-white/10
  '
                    >
                      <Heart
                        className={
                          favoriteStatus
                            ? 'h-5 w-5 fill-red-500 text-red-500'
                            : 'h-5 w-5 text-white'
                        }
                      />
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* =================================================
          CUSTOM TOAST
      ================================================== */}

      <CustomToast
        message={toastMessage}
        isOpen={showToast}
        onClose={() => setShowToast(false)}
      />
    </main>
  );
}
