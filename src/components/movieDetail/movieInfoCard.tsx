import { Star } from 'lucide-react';
import genreIcon from '@/assets/icons/genre.svg';
import ageIcon from '@/assets/icons/age.png';

import { Card, CardContent } from '@/components/ui/card';

interface MovieInfoCardsProps {
  rating: number;
  genre: string;
  age: string;
}

export function MovieInfoCards({ rating, genre, age }: MovieInfoCardsProps) {
  return (
    <div
      className='
      grid
      grid-cols-3
      sm:grid-cols-3
      gap-4
      pt-10
    '
    >
      {/* RATING */}
      <Card
        className='
        bg-black
        border
        border-neutral-800
        text-white
        rounded-xl
        shadow-none
      '
      >
        <CardContent
          className='
          h-32
          p-4
          flex
          flex-col
          items-center
          justify-center
          text-center
          gap-2
        '
        >
          <Star
            className='
              w-6 h-6
              text-yellow-400
              fill-yellow-400
            '
          />

          <p className='text-sm text-white/60'>Rating</p>

          <p className='font-semibold'>{rating?.toFixed(1)} / 10</p>
        </CardContent>
      </Card>

      {/* GENRE */}
      <Card
        className='
        bg-black
        border
        border-neutral-800
        text-white
        rounded-xl
        shadow-none
      '
      >
        <CardContent
          className='
          h-32
          p-4
          flex
          flex-col
          items-center
          justify-center
          text-center
          gap-2
        '
        >
          <img src={genreIcon} alt='Genre' className='w-6 h-6 object-contain' />

          <p className='text-sm text-white/60'>Genre</p>

          <p className='font-semibold'>{genre}</p>
        </CardContent>
      </Card>

      {/* AGE */}
      <Card
        className='
        bg-black
        border
        border-neutral-800
        text-white
        rounded-xl
        shadow-none
      '
      >
        <CardContent
          className='
          h-32
          p-4
          flex
          flex-col
          items-center
          justify-center
          text-center
          gap-2
        '
        >
          <img src={ageIcon} alt='Genre' className='w-6 h-6 object-contain' />

          <p className='text-sm text-white/60'>Age Limit</p>

          <p className='font-semibold'>{age}</p>
        </CardContent>
      </Card>
    </div>
  );
}
