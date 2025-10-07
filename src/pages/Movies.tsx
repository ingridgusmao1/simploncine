import { useEffect, useState } from 'react';
import type { Movie } from '../types/types';
import { getMoviesByGenre } from '../services/api';
import Carousel from '../components/Carousel';
import Loading from '../components/Loading';

const GENRES = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comédie' },
  { id: 18, name: 'Drame' },
  { id: 27, name: 'Horreur' },
  { id: 878, name: 'Fiction Scientifique' }
];

export default function Movies() {
  const [moviesByGenre, setMoviesByGenre] = useState<{ [key: number]: Movie[] }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMoviesByGenre() {
      try {
        setLoading(true);
        const results: { [key: number]: Movie[] } = {};

        for (const genre of GENRES) {
          const movies = await getMoviesByGenre(genre.id);
          results[genre.id] = movies;
        }

        setMoviesByGenre(results);
      } catch (error) {
        console.error('Erreur', error);
      } finally {
        setLoading(false);
      }
    }

    loadMoviesByGenre();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div style={{ 
      backgroundColor: '#141414', 
      minHeight: '100vh',
      paddingTop: '100px'
    }}>
      <h1 style={{
        color: '#fff',
        fontSize: '36px',
        fontWeight: 'bold',
        margin: '0 0 40px 40px'
      }}>
        Films
      </h1>

      {GENRES.map((genre) => (
        moviesByGenre[genre.id] && moviesByGenre[genre.id].length > 0 && (
          <Carousel 
            key={genre.id}
            title={genre.name} 
            movies={moviesByGenre[genre.id]} 
            mediaType="movie"
          />
        )
      ))}
    </div>
  );
}