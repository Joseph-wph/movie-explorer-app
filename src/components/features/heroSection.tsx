import { Link } from 'react-router-dom';
import type { Movie } from '@/types/movie';
import playIcon from '@/assets/icons/play.svg';

interface HeroSectionProps {
  movie: Movie;
}

export function HeroSection({ movie }: HeroSectionProps) {
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : '';

  return (
    <div className='relative min-h-[85vh] lg:min-h-screen w-full overflow-hidden bg-black'>
      {/* Background Poster / Backdrop Full Screen */}
      <div className='absolute inset-0'>
        <img
          src={backdropUrl}
          alt={movie.title}
          className='h-full w-full object-cover object-center'
        />

        <div className='absolute inset-0 bg-linear-to-t from-black via-black/40 to-black/60' />
        <div className='absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent' />
      </div>

      {/* Content Container */}
      <div
        className='  w-full
            max-w-350
            mx-auto
            flex
            flex-col
            px-6
            md:px-12
            lg:px-24
            pt-55.75
            pb-3.25
            md:pt-74.5
            md:pb-61.5'
      >
        <div className='max-w-2xl space-y-4'>
          <h1 className='text-[24px] md:text-[48px] font-extrabold text-neutral-25 tracking-tight drop-shadow-lg'>
            {movie.title}
          </h1>
          <p className='text-[14px] md:text-[16px] text-neutral-400 line-clamp-3 leading-relaxed drop-shadow'>
            {movie.overview}
          </p>

          <div className='flex flex-col sm:flex-row items-center gap-4 pt-12 w-full max-w-sm sm:max-w-none'>
            {/* Tombol Watch Trailer */}
            <button className='flex items-center justify-center w-full sm:w-57.5 h-13 rounded-full bg-black/40 px-6 font-semibold text-white border text-[16px] border-zinc-700/80 hover:bg-primary-300 transition-all backdrop-blur-md text-center gap-2'>
              <p>Watch Trailer</p>
              <img
                src={playIcon}
                alt='play icon'
                className='h-6 w-auto object-contain'
              />
            </button>

            {/* Tombol See Detail */}
            <Link
              to={`/movie/${movie.id}`}
              className='flex items-center justify-center w-full sm:w-57.5 h-13 rounded-full bg-black/40 px-6 font-semibold text-white border border-zinc-700/80 hover:bg-primary-300 transition-all backdrop-blur-md text-center'
            >
              See Detail
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
