import { Skeleton } from '@/components/ui/skeleton';

export function DetailLoading() {
  return (
    <div className='min-h-screen bg-black text-white'>
      <div className='max-w-6xl mx-auto px-6 pt-24'>
        <div className='space-y-8'>
          <Skeleton
            className='
            h-137.5
            w-full
            rounded-2xl
            bg-white/10
          '
          />

          <div className='space-y-4'>
            <Skeleton className='h-10 w-72 bg-white/10' />

            <Skeleton className='h-5 w-full bg-white/10' />

            <Skeleton className='h-5 w-4/5 bg-white/10' />
          </div>
        </div>
      </div>
    </div>
  );
}
