// import './index.css';

// function App() {
//   // TODO: Setup routing dengan React Router
//   // TODO: Implement layout structure
//   // TODO: Add navigation between pages

//   return (
//     <div className="min-h-screen bg-background">
//       <header className="border-b">
//         <div className="container mx-auto px-4 py-4">
//           <h1 className="text-2xl font-bold">Movie Explorer</h1>
//           {/* TODO: Add navigation menu */}
//         </div>
//       </header>

//       <main className="container mx-auto px-4 py-8">
//         <div className="text-center space-y-4">
//           <h2 className="text-4xl font-bold">Challenge 8 - Movie App</h2>
//           <p className="text-muted-foreground">
//             Mulai dengan membaca README.md untuk instruksi lengkap!
//           </p>

//           <div className="mt-8 p-6 border rounded-lg bg-card">
//             <h3 className="text-xl font-semibold mb-2">Langkah Pertama:</h3>
//             <ol className="text-left space-y-2 max-w-2xl mx-auto">
//               <li>1. Copy file .env.example menjadi .env</li>
//               <li>2. Daftar di TheMovieDB dan dapatkan API key</li>
//               <li>3. Isi VITE_TMDB_API_KEY di file .env</li>
//               <li>4. Jalankan npm install untuk menginstall dependencies</li>
//               <li>5. Mulai develop dengan npm run dev</li>
//             </ol>
//           </div>
//         </div>

//         {/* TODO: Replace this with your actual application routes and components */}
//       </main>
//     </div>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import HomePage from '@/pages/homePage';
import DetailPage from '@/pages/detailPage';
import './index.css';
import SearchPage from '@/pages/searchPage';

function FavoritesPage() {
  return (
    <div className='container mx-auto px-4 space-y-4 py-8'>
      <h2 className='text-3xl font-bold tracking-tight'>My Favorite Movies</h2>
      <p className='text-muted-foreground'>
        Film favorit yang Anda simpan akan muncul di sini.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className='min-h-screen bg-black text-white flex flex-col'>
        <Navbar />

        <main className='flex-1'>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/favorites' element={<FavoritesPage />} />
            <Route path='/movie/:id' element={<DetailPage />} />
            <Route path='/search' element={<SearchPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
