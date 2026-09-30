import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { useMovieVideos } from '@/hooks/useMovies';
import { useMovieStore } from '@/store/movieStore';
import { Button } from '@/components/ui/button';
import { TrailerDialog } from '@/components/movieDetail/trailerDialog';
import iconNotFound from '@/assets/icons/notFound.png';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';

const getImageUrl = (
  path: string | null | undefined,
  size: string = 'w500'
) => {
  if (!path) return '';

  return `${IMAGE_BASE_URL}${size}${path}`;
};

/* =========================================================
   FAVORITE MOVIE TRAILER
========================================================= */

interface FavoriteMovieTrailerProps {
  movieId: number;
}

function FavoriteMovieTrailer({ movieId }: FavoriteMovieTrailerProps) {
  const { data, isLoading } = useMovieVideos(movieId);

  const trailer = data?.results?.find(
    (video) => video.site === 'YouTube' && video.type === 'Trailer'
  );

  if (isLoading || !trailer) {
    return null;
  }

  return <TrailerDialog trailer={trailer} />;
}

/* =========================================================
   FAVORITE PAGE
========================================================= */

export default function FavoritePage() {
  const { favorites, removeFavorite } = useMovieStore();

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
            PAGE TITLE
        ================================================== */}

        <h1
          className='
            mb-8

            text-[24px]
            font-extrabold
            leading-tight

            sm:text-[26px]

            md:mb-10
            md:text-[36px]
          '
        >
          Favorites
        </h1>

        {/* =================================================
            EMPTY STATE
        ================================================== */}

        {favorites.length === 0 && (
          <div
            className='
              flex
              min-h-[calc(100vh-330px)]
              flex-col
              items-center
              justify-center
              px-4
              text-center

              md:min-h-[calc(100vh-390px)]
            '
          >
            <img
              src={iconNotFound}
              alt='Data Empty'
              className='
                h-42.5
                w-42.5
                object-contain

                sm:h-47.5
                sm:w-47.5

                md:h-52.5
                md:w-52.5
              '
            />

            <h2
              className='
                mt-5
                text-[16px]
                font-bold

                md:text-[17px]
              '
            >
              Data Empty
            </h2>

            <p
              className='
                mt-3
                text-sm
                text-zinc-400

                md:text-[15px]
              '
            >
              You don't have a favorite movie yet
            </p>

            <Link
              to='/search'
              className='
                mt-7
                flex
                h-11
                w-50
                items-center
                justify-center
                rounded-full

                bg-primary-300
                px-6

                text-sm
                font-semibold
                text-white

                transition-all
                hover:bg-red-700

                md:mt-8
                md:h-13
                md:w-75
                md:text-[15px]
              '
            >
              Explore Movie
            </Link>
          </div>
        )}

        {/* =================================================
            FAVORITE MOVIES
        ================================================== */}

        {favorites.length > 0 && (
          <div
            className='
              space-y-8

              md:space-y-0
            '
          >
            {favorites.map((movie) => (
              <article
                key={movie.id}
                className='
                  relative

                  border-b
                  border-white/10
                  pb-8

                  md:flex
                  md:gap-4
                  md:py-8

                  first:pt-0
                  last:border-b-0
                '
              >
                {/* =================================================
                    MOVIE ROW
                ================================================== */}

                <div
                  className='
                    flex
                    w-full
                    gap-4

                    md:gap-4
                  '
                >
                  {/* =================================================
                      POSTER
                  ================================================== */}

                  <Link
                    to={`/movie/${movie.id}`}
                    className='
                      block
                      shrink-0
                    '
                    aria-label={`View ${movie.title}`}
                  >
                    {movie.poster_path ? (
                      <img
                        src={getImageUrl(movie.poster_path, 'w500')}
                        alt={movie.title}
                        className='
                          h-39
                          w-26

                          rounded-xl
                          border
                          border-white/10

                          object-cover
                          shadow-lg

                          transition-transform
                          hover:scale-[1.02]

                          sm:h-42
                          sm:w-28

                          md:h-46.5
                          md:w-31.5
                        '
                      />
                    ) : (
                      <div
                        className='
                          flex
                          h-39
                          w-26
                          shrink-0
                          items-center
                          justify-center

                          rounded-xl
                          border
                          border-white/10
                          bg-zinc-900

                          sm:h-42
                          sm:w-28

                          md:h-46.5
                          md:w-31.5
                        '
                      >
                        <span
                          className='
                            text-xs
                            text-zinc-500
                          '
                        >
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
                      min-w-0
                      flex-1

                      md:pr-20
                    '
                  >
                    {/* TITLE */}

                    <h2
                      className='
                        text-[17px]
                        font-extrabold
                        leading-[1.35]

                        sm:text-[19px]

                        md:text-[20px]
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

                        md:mt-3
                        md:text-[13px]
                        md:leading-5
                        md:line-clamp-2
                      '
                    >
                      {movie.overview || 'No description available.'}
                    </p>

                    {/* =================================================
                        DESKTOP TRAILER
                    ================================================== */}

                    <div
                      className='
                        mt-5
                        hidden

                        md:block
                      '
                    >
                      <FavoriteMovieTrailer movieId={movie.id} />
                    </div>
                  </div>

                  {/* =================================================
                      DESKTOP FAVORITE
                  ================================================== */}

                  <div
                    className='
                      absolute
                      right-0
                      top-8

                      hidden
                      md:block
                    '
                  >
                    <Button
                      variant='outline'
                      size='icon'
                      onClick={() => removeFavorite(movie.id)}
                      className='
                        h-11
                        w-11
                        rounded-full

                        border
                        border-white/10

                        bg-black/70

                        hover:bg-white/10
                      '
                      aria-label={`Remove ${movie.title} from favorites`}
                    >
                      <Heart
                        className='
                          h-5
                          w-5

                          fill-red-600
                          text-red-600
                        '
                      />
                    </Button>
                  </div>
                </div>

                {/* =================================================
                    MOBILE ACTIONS
                ================================================== */}

                <div
                  className='
                    mt-4
                    flex
                    w-full
                    items-center
                    gap-3

                    md:hidden
                  '
                >
                  {/* WATCH TRAILER */}

                  <div
                    className='
                      min-w-0
                      flex-1
                    '
                  >
                    <FavoriteMovieTrailer movieId={movie.id} />
                  </div>

                  {/* FAVORITE */}

                  <Button
                    variant='outline'
                    size='icon'
                    onClick={() => removeFavorite(movie.id)}
                    className='
                      h-11
                      w-11
                      shrink-0
                      rounded-full

                      border
                      border-white/10

                      bg-black/70

                      hover:bg-white/10
                    '
                    aria-label={`Remove ${movie.title} from favorites`}
                  >
                    <Heart
                      className='
                        h-5
                        w-5

                        fill-red-600
                        text-red-600
                      '
                    />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
