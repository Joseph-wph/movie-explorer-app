import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import logoIcon from '@/assets/icons/logo.svg';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  // Deteksi posisi scroll halaman
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    navigate(`/search?query=${encodeURIComponent(query)}`);

    setIsOpen(false);
    setMobileSearchOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-black/60 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className='container mx-auto flex items-center justify-between px-4 py-4.5 md:px-35 md:py-4.25'>
        {/* Logo & Navigation */}
        <div className='flex items-center gap-8 md:gap-20'>
          <Link to='/' className='flex items-center'>
            <img
              src={logoIcon}
              alt='Movie Explorer Logo'
              className='h-8.75 w-30 object-contain'
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className='hidden items-center gap-12 md:flex'>
            <NavLink
              to='/'
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors hover:text-white ${
                  isActive ? 'font-semibold text-white' : 'text-zinc-300'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to='/favorites'
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors hover:text-white ${
                  isActive ? 'font-semibold text-white' : 'text-zinc-300'
                }`
              }
            >
              Favorites
            </NavLink>
          </nav>
        </div>

        {/* Desktop Search */}
        <div className='hidden items-center md:flex'>
          <form onSubmit={handleSearch} className='relative flex items-center'>
            <Search className='absolute left-3 z-10 h-4 w-4 text-zinc-400' />

            <input
              type='text'
              placeholder='Search Movie'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='h-10 w-64 rounded-xl border border-zinc-700/60 bg-black/40 pl-9 pr-4 text-sm text-white placeholder-zinc-400 backdrop-blur-md transition-all focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600'
            />
          </form>
        </div>

        {/* Mobile Buttons */}
        <div className='flex items-center gap-3 md:hidden'>
          <button
            type='button'
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className='p-1 text-zinc-300 hover:text-white focus:outline-none'
            aria-label='Toggle Search'
          >
            <Search className='h-5 w-5' />
          </button>

          <button
            type='button'
            onClick={() => setIsOpen(!isOpen)}
            className='p-1 text-zinc-300 hover:text-white focus:outline-none'
            aria-label='Toggle Menu'
          >
            {isOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      {mobileSearchOpen && (
        <div className='border-b border-white/10 bg-black/90 px-4 py-3 backdrop-blur-md md:hidden'>
          <form onSubmit={handleSearch} className='relative flex items-center'>
            <Search className='absolute left-3 h-4 w-4 text-zinc-400' />

            <input
              type='text'
              placeholder='Search Movie'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='h-10 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-9 pr-4 text-sm text-white placeholder-zinc-400 focus:border-red-600 focus:outline-none'
            />
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        <div className='border-b border-white/10 bg-black/90 px-4 pt-4 pb-6 backdrop-blur-md md:hidden'>
          <div className='flex flex-col gap-3'>
            <NavLink
              to='/'
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-300 hover:text-white'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to='/favorites'
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-300 hover:text-white'
                }`
              }
            >
              Favorites
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
