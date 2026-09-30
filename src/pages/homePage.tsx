import { usePopularMovies } from '@/hooks/useMovies';

import { HeroSection } from '@/components/features/heroSection';
import { Trending } from '@/components/features/trending';
import { NewRelease } from '@/components/features/newRelease';

export default function HomePage() {
  const { data: popularData } = usePopularMovies();

  const heroMovie = popularData?.results?.[0];

  return (
    <div className='w-full space-y-8 pb-16'>
      {heroMovie && <HeroSection movie={heroMovie} />}

      <div className='container mx-auto space-y-12 px-4'>
        <Trending />
        <NewRelease />
      </div>
    </div>
  );
}
