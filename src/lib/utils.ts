import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Utility function for image URLs
 * TMDB returns relative paths, we need to construct full image URLs
 * Reference: https://developer.themoviedb.org/docs/image-basics
 */
export function getImageUrl(
  path: string | null,
  size: string = 'w500'
): string {
  if (!path) return '';
  if (path.startsWith('http')) return path;

  const imageBaseUrl =
    import.meta.env.VITE_TMDB_IMAGE_URL || 'https://image.tmdb.org/t/p/';

  const finalUrl = `${imageBaseUrl}${size}${path}`;
  console.log('Generated Image URL:', finalUrl); // <-- Cek ini di console browser

  return finalUrl;
}

export function formatDate(dateString: string): string {
  if (!dateString) return '-';
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return new Date(dateString).toLocaleDateString('id-ID', options);
}

export function formatRuntime(minutes: number): string {
  if (!minutes) return '-';
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return hours > 0 ? `${hours}h ${remainingMinutes}m` : `${remainingMinutes}m`;
}
