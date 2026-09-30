import React, { useEffect } from 'react';
import CheckIcon from '@/assets/icons/check.svg';

interface CustomToastProps {
  message: string;
  isOpen: boolean;
  onClose: () => void;
  duration?: number;
}

export const CustomToast: React.FC<CustomToastProps> = ({
  message,
  isOpen,
  onClose,
  duration = 3000,
}) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  return (
    <div className='fixed top-28.5 left-1/2 -translate-x-1/2 z-50 hidden md:flex animate-in fade-in slide-in-from-top-4 duration-300'>
      <div className='flex items-center justify-center gap-3 px-6 w-132.75 h-13 rounded-xl bg-black/20 backdrop-blur-2xl shadow-2xl text-white'>
        {/* Lingkaran ikon */}
        <div className='flex items-center justify-center w-5 h-5 rounded-full shrink-0'>
          <img
            src={CheckIcon}
            alt='Check'
            className='w-3.5 h-3.5 object-contain'
          />
        </div>
        <span className='font-medium text-sm tracking-wide m-0 leading-none'>
          {message}
        </span>
      </div>
    </div>
  );
};
