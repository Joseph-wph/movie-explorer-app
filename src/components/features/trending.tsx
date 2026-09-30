import { useRef } from 'react';
import { usePopularMovies } from '@/hooks/useMovies';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { getImageUrl } from '@/lib/utils';
import { Link } from 'react-router-dom';

export function Trending() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const { data, isLoading, isError } = usePopularMovies();

  const movies = data?.results?.slice(0, 10) || [];

  const scroll = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;

    const isMobile = window.innerWidth < 768;
    const visibleCards = isMobile ? 2 : 5;

    const cardWidth = sliderRef.current.clientWidth / visibleCards;

    sliderRef.current.scrollBy({
      left: direction === 'right' ? cardWidth : -cardWidth,
      behavior: 'smooth',
    });
  };

  if (isLoading) {
    return (
      <section className='space-y-6'>
        <h2 className='text-xl font-bold'>Trending Now</h2>

        <div className='grid grid-cols-5 gap-6'>
          {[...Array(5)].map((_, index) => (
            <div key={index} className='animate-pulse'>
              <div className='aspect-2/3 rounded-xl bg-zinc-800' />
              <div className='mt-3 h-4 rounded bg-zinc-800' />
              <div className='mt-2 h-3 w-20 rounded bg-zinc-800' />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className='space-y-6'>
        <h2 className='text-xl font-bold'>Trending Now</h2>

        <p className='text-sm text-zinc-400'>Gagal memuat film trending.</p>
      </section>
    );
  }

  return (
    <section className='px-4 py-5 md:px-35 md:py-15 space-y-10'>
      <h2 className='text-[24px] lg:text-[36px] font-bold'>Trending Now</h2>

      <div className='relative'>
        {/* Left Arrow */}
        <button
          type='button'
          onClick={() => scroll('left')}
          aria-label='Previous movies'
          className='absolute -left-5 md:-left-10 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-white transition hover:bg-black'
        >
          <ChevronLeft className='h-6 w-6' />
        </button>

        {/* Movie Slider */}
        <div
          ref={sliderRef}
          className='flex gap-6 overflow-x-hidden overflow-y-hidden scroll-smooth'
        >
          {movies.map((movie, index) => (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              className='relative w-[calc((100%-24px)/2)] md:w-[calc((100%-96px)/5)] shrink-0 transition-transform duration-300 hover:scale-105 cursor-pointer'
            >
              <div className='absolute top-2 left-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-xs font-bold text-white'>
                {index + 1}
              </div>

              <img
                src={getImageUrl(movie.poster_path, 'w500')}
                alt={movie.title}
                className='w-full aspect-2/3 object-cover rounded-xl'
              />

              <p className='mt-2 text-sm font-semibold truncate'>
                {movie.title}
              </p>

              <div className='flex items-center gap-1 text-xs text-zinc-400'>
                <Star className='h-3.5 w-3.5 fill-yellow-400 text-yellow-400' />
                <span>{movie.vote_average?.toFixed(1)} / 10</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          type='button'
          onClick={() => scroll('right')}
          aria-label='Next movies'
          className='absolute -right-5 md:-right-10 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-white transition hover:bg-black'
        >
          <ChevronRight className='h-6 w-6' />
        </button>
      </div>
    </section>
  );
}
