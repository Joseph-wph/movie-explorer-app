import { usePopularMovies, useMovieVideos } from '@/hooks/useMovies';

import { HeroSection } from '@/components/features/heroSection';
import { Trending } from '@/components/features/trending';
import { NewRelease } from '@/components/features/newRelease';

export default function HomePage() {
  const { data: popularData } = usePopularMovies();

  const heroMovie = popularData?.results?.[0];

  const { data: videosData } = useMovieVideos(heroMovie?.id ?? 0);

  const trailer = videosData?.results?.find(
    (video) => video.site === 'YouTube' && video.type === 'Trailer'
  );

  return (
    <div className='w-full space-y-8 pb-16'>
      {heroMovie && trailer && (
        <HeroSection movie={heroMovie} trailer={trailer} />
      )}

      <div className='container mx-auto space-y-12 px-4'>
        <Trending />
        <NewRelease />
      </div>
    </div>
  );
}
