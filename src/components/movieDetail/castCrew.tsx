import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

import { getImageUrl } from '@/lib/utils';

import type { Cast } from '@/types/movie';

interface CastCrewProps {
  cast?: Cast[];
}

export function CastCrew({ cast }: CastCrewProps) {
  return (
    <section className='pb-10'>
      <h2
        className='
        text-3xl
        md:text-[32px]
        font-bold
        mb-7
      '
      >
        Cast & Crew
      </h2>

      {!cast || cast.length === 0 ? (
        <p className='text-white/50'>Data pemeran tidak tersedia.</p>
      ) : (
        <div
          className='
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-x-16
          gap-y-8
        '
        >
          {cast.slice(0, 6).map((actor) => (
            <div key={actor.id} className='flex items-center gap-4'>
              <Avatar
                className='
    w-13.75
    h-21
    rounded-lg
    shrink-0
    md:w-17.25
    md:h-26
  '
              >
                <AvatarImage
                  src={getImageUrl(actor.profile_path, 'w185')}
                  alt={actor.name}
                  className='w-full h-full object-cover rounded-lg'
                />

                <AvatarFallback
                  className='
      w-full
      h-full
      rounded-lg
      bg-zinc-800
      text-white
    '
                >
                  {actor.name?.charAt(0)?.toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className='min-w-0'>
                <p
                  className='
                  text-[15px]
                  font-semibold
                  text-white
                  line-clamp-1
                '
                >
                  {actor.name}
                </p>

                <p
                  className='
                  text-[15px]
                  text-white/50
                  line-clamp-2
                  mt-1
                '
                >
                  {actor.character}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
