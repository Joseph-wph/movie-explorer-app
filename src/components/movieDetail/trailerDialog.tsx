import type { Video } from '@/types/movie';
import { WatchTrailerButton } from '@/components/movieDetail/watchTrailerButton';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface TrailerDialogProps {
  trailer: Video;
}

export function TrailerDialog({ trailer }: TrailerDialogProps) {
  return (
    <Dialog>
      <DialogTrigger render={<WatchTrailerButton />} />

      <DialogContent
        className='
          max-w-5xl
          bg-black
          border-white/10
          text-white
          p-4
        '
      >
        <DialogHeader>
          <DialogTitle>{trailer.name}</DialogTitle>
        </DialogHeader>

        <div
          className='
          aspect-video
          w-full
          overflow-hidden
          rounded-lg
          bg-black
        '
        >
          <iframe
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title={trailer.name}
            className='w-full h-full'
            allow='
              accelerometer;
              autoplay;
              clipboard-write;
              encrypted-media;
              gyroscope;
              picture-in-picture;
              web-share
            '
            allowFullScreen
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
