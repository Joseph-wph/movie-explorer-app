import { Link } from 'react-router-dom';
import type { Movie } from '@/types/movie';
import { getImageUrl } from '@/lib/utils';
import { Star } from 'lucide-react';

interface MovieCardProps {
  movie: Movie;
  rank?: number;
}

export function MovieCard({ movie, rank }: MovieCardProps) {
  return (
    <Link
      to={`/movie/${movie.id}`}
      className='group relative flex flex-col gap-2'
    >
      <div className='relative aspect-2/3 w-full overflow-hidden rounded-xl bg-muted border border-border shadow-sm transition group-hover:scale-[1.02]'>
        {rank && (
          <span className='absolute top-2.5 left-2.5 z-10 w-8 h-8 rounded-full bg-secondary text-secondary-foreground font-bold flex items-center justify-center text-xs shadow border border-border'>
            {rank}
          </span>
        )}
        <img
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          className='h-full w-full object-cover transition duration-300 group-hover:opacity-90'
        />
        <div className='absolute inset-0 bg-linear-to-t from-background/80 via-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-3'>
          <div className='flex items-center gap-1 text-amber-400 text-xs font-semibold'>
            <Star className='w-3.5 h-3.5 fill-current' />
            <span>{movie.vote_average?.toFixed(1)}</span>
          </div>
        </div>
      </div>
      <div>
        <h3 className='text-sm font-semibold text-foreground line-clamp-1 group-hover:text-primary transition'>
          {movie.title}
        </h3>
        <p className='text-xs text-muted-foreground'>
          {movie.release_date?.split('-')[0]}
        </p>
      </div>
    </Link>
  );
}
