import { Button } from '@/components/ui/button';

import playIcon from '@/assets/icons/play.svg';

interface WatchTrailerButtonProps {
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const sizeStyles = {
  sm: `
    h-11
    text-[14px]
  `,

  md: `
    h-13
    text-[16px]
  `,

  lg: `
    h-14
    text-[16px]
  `,
};

export function WatchTrailerButton({
  size = 'md',
  onClick,
  disabled = false,
  className = '',
}: WatchTrailerButtonProps) {
  return (
    <Button
      type='button'
      onClick={onClick}
      disabled={disabled}
      className={`
        flex
        items-center
        justify-center

        w-full
        sm:w-57.5

        rounded-full

        bg-black/40
        px-6

        font-semibold
        text-white

        border
        border-zinc-700/80

        hover:bg-primary-300

        transition-all

        backdrop-blur-md

        text-center
        gap-2

        ${sizeStyles[size]}

        ${className}
      `}
    >
      <p>Watch Trailer</p>

      <img
        src={playIcon}
        alt='play icon'
        className='
          h-6
          w-auto
          object-contain
        '
      />
    </Button>
  );
}
