import { useNavigate } from 'react-router-dom';
import { CalendarDays, Clapperboard, Heart } from 'lucide-react';
import type { MovieDetail, Video } from '@/types/movie';
import { getImageUrl, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { MovieInfoCards } from './movieInfoCard';
import { TrailerDialog } from './trailerDialog';

interface DetailHeroProps {
  movie: MovieDetail;
  trailer?: Video;
  favoriteStatus: boolean;
  onFavorite: () => void;
}

export function DetailHero({
  movie,
  trailer,
  favoriteStatus,
  onFavorite,
}: DetailHeroProps) {
  const navigate = useNavigate();

  const handleFavoriteClick = () => {
    onFavorite();
    navigate('/favorites');
  };

  const genreName =
    movie.genres && movie.genres.length > 0 ? movie.genres[0].name : 'N/A';

  const movieWithAge = movie as MovieDetail & {
    age?: string | number;
  };

  const ageLimit = movieWithAge.age ? String(movieWithAge.age) : '13+';

  return (
    <section className='relative w-full min-h-180 overflow-hidden'>
      {/* BACKGROUND */}
      <div className='absolute inset-0'>
        <img
          src={getImageUrl(movie.backdrop_path, 'original')}
          alt={movie.title}
          className='h-full w-full object-cover object-center'
        />

        <div className='absolute inset-0 bg-black/50' />

        <div className='absolute inset-0 bg-linear-to-b from-black/70 via-black/20 to-black' />

        <div className='absolute inset-x-0 bottom-0 h-[60%] bg-linear-to-t from-black via-black/90 to-transparent' />

        <div className='absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-black/70 to-transparent' />
      </div>

      {/* CONTENT */}
      <div className='relative z-10 mx-auto max-w-6xl px-6 pt-82.5 pb-16 md:pt-90'>
        <div className='w-full'>
          {/* POSTER + MOVIE INFORMATION */}
          <div className='flex flex-row items-start gap-3 sm:gap-5'>
            {/* POSTER */}
            <div className='shrink-0'>
              {movie.poster_path ? (
                <img
                  src={getImageUrl(movie.poster_path, 'w500')}
                  alt={movie.title}
                  className='
                    h-42.75
                    w-29
                    rounded-xl
                    border
                    border-white/10
                    object-cover
                    shadow-2xl
                    md:h-96
                    md:w-65
                  '
                />
              ) : (
                <div
                  className='
                    flex
                    h-42.75
                    w-29
                    items-center
                    justify-center
                    rounded-xl
                    bg-white/10
                    md:h-96
                    md:w-65
                  '
                >
                  <Clapperboard className='h-12 w-12 text-white/30' />
                </div>
              )}
            </div>

            {/* RIGHT SIDE */}
            <div className='min-w-0 flex-1'>
              {/* TITLE + DATE */}
              <div className='pt-1'>
                <h1
                  className='
                    text-[20px]
                    font-extrabold
                    leading-tight
                    tracking-tight
                    md:text-[36px]
                    lg:text-[40px]
                  '
                >
                  {movie.title}
                </h1>

                <div
                  className='
                    mt-3
                    flex
                    items-center
                    gap-2
                    text-sm
                    text-white/90
                  '
                >
                  <CalendarDays className='h-5 w-5 shrink-0' />

                  <span>{formatDate(movie.release_date)}</span>
                </div>
              </div>

              {/* DESKTOP BUTTONS + CARDS */}
              <div className='hidden md:block'>
                {/* BUTTONS */}
                <div className='mt-6 flex items-center gap-4'>
                  {/* WATCH TRAILER */}
                  {trailer && <TrailerDialog trailer={trailer} />}

                  {/* FAVORITE */}
                  <Button
                    onClick={handleFavoriteClick}
                    variant='outline'
                    size='icon'
                    aria-label={
                      favoriteStatus
                        ? 'Remove from favorites'
                        : 'Add to favorites'
                    }
                    className='
                      h-11
                      w-11
                      rounded-full
                      border-white/20
                      bg-black/60
                      hover:bg-white/10
                      hover:text-white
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

                {/* MOVIE CARDS */}
                <div className='mt-4 w-full'>
                  <MovieInfoCards
                    rating={movie.vote_average}
                    genre={genreName}
                    age={ageLimit}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* MOBILE ACTIONS */}
          <div className='md:hidden'>
            {/* BUTTONS */}
            <div className='mt-5 flex items-center gap-3'>
              {/* WATCH TRAILER */}
              <div className='min-w-0 flex-1'>
                {trailer && <TrailerDialog trailer={trailer} />}
              </div>

              {/* FAVORITE */}
              <Button
                onClick={handleFavoriteClick}
                variant='outline'
                size='icon'
                aria-label={
                  favoriteStatus ? 'Remove from favorites' : 'Add to favorites'
                }
                className='
                  h-11
                  w-11
                  shrink-0
                  rounded-full
                  border-white/20
                  bg-black/60
                  hover:bg-white/10
                  hover:text-white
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

            {/* MOVIE CARDS */}
            <div className='mt-5 w-full'>
              <MovieInfoCards
                rating={movie.vote_average}
                genre={genreName}
                age={ageLimit}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
