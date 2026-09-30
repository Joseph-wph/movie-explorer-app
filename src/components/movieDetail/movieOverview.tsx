import { Separator } from '@/components/ui/separator';

interface MovieOverviewProps {
  overview?: string;
}

export function MovieOverview({ overview }: MovieOverviewProps) {
  return (
    <>
      <section className='pt-8 md:pt-10'>
        <h2
          className='
          text-3xl
          md:text-[32px]
          font-bold
          mb-4
        '
        >
          Overview
        </h2>

        <p
          className='
          text-white/65
          leading-7
          text-sm
          md:text-base
        '
        >
          {overview || 'Tidak ada sinopsis tersedia.'}
        </p>
      </section>

      <Separator className='my-10 bg-white/10' />
    </>
  );
}
