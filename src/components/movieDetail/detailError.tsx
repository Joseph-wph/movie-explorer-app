import { Clapperboard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';

export function DetailError() {
  const navigate = useNavigate();

  return (
    <div
      className='
      min-h-screen
      bg-black
      text-white
      flex
      items-center
      justify-center
      px-6
    '
    >
      <div className='text-center space-y-5'>
        <Clapperboard
          className='
            w-14
            h-14
            mx-auto
            text-white/30
          '
        />

        <div>
          <h2 className='text-xl font-semibold'>Film tidak ditemukan</h2>

          <p className='text-white/50 mt-2 text-sm'>
            Gagal memuat detail film.
          </p>
        </div>

        <Button variant='outline' onClick={() => navigate(-1)}>
          Kembali
        </Button>
      </div>
    </div>
  );
}
