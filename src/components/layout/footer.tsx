import logoIcon from '@/assets/icons/logo.svg';

export function Footer() {
  return (
    <footer className='w-full bg-black py-6 mt-auto border border-t-2 border-neutral-800'>
      <div className='w-full max-w-350 mx-auto px-6 md:px-12 lg:px-24 flex flex-col sm:flex-row items-start justify-between gap-4'>
        {/* Logo */}
        <div className='flex items-center gap-3'>
          <img
            src={logoIcon}
            alt='Movie Logo'
            className='h-8.75 w-30 object-contain'
          />
        </div>

        {/* Copyright */}
        <p className='text-[12px] lg:text-[16px] font-medium text-neutral-600'>
          Copyright &copy; 2025 Movie Explorer
        </p>
      </div>
    </footer>
  );
}
