import { useTheme } from 'next-themes';
import { Toaster as Sonner, type ToasterProps } from 'sonner';
import {
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from 'lucide-react';
import CheckIcon from '@/assets/icons/check.svg';

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className='toaster group'
      position='top-center'
      icons={{
        success: (
          <div className='flex items-center justify-center w-5 h-5 rounded-full'>
            <img
              src={CheckIcon}
              alt='Success'
              className='w-3.5 h-3.5 object-contain'
            />
          </div>
        ),
        info: <InfoIcon className='size-4 text-blue-500' />,
        warning: <TriangleAlertIcon className='size-4 text-amber-500' />,
        error: <OctagonXIcon className='size-4 text-red-500' />,
        loading: <Loader2Icon className='size-4 animate-spin text-zinc-400' />,
      }}
      style={
        {
          '--normal-bg': 'rgba(24, 24, 27, 0.85)',
          '--normal-text': '#ffffff',
          '--normal-border': 'rgba(255, 255, 255, 0.1)',
          '--border-radius': '9999px',
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          // Memaksa elemen toast menjadi flex dengan isi di tengah secara mutlak
          toast:
            'cn-toast backdrop-blur-xl shadow-2xl border border-white/20 px-6 py-4 !flex !items-center !justify-center !gap-3 w-full',
          // Mematikan perilaku block bawaan sonner pada text/content container-nya
          content:
            '!flex !items-center !justify-center !gap-3 !w-auto !m-0 !p-0',
          title: 'text-white font-medium text-sm tracking-wide m-0 text-center',
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
