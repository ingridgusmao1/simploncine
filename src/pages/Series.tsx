
import { useEffect, useState } from 'react';
import type { Movie } from '../types/types';
import { getSeriesByGenre } from '../services/api';
import Carousel from '../components/Carousel';
import Loading from '../components/Loading';

const GENRES = [
  { id: 10759, name: 'Action & Adventure' },
  { id: 35, name: 'Comédie' },
  { id: 18, name: 'Drame' },
  { id: 10765, name: 'Fiction et Fantasy' },
  { id: 80, name: 'Crime' }
];

export default function Series() {
  const [seriesByGenre, setSeriesByGenre] = useState<{ [key: number]: Movie[] }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSeriesByGenre() {
      try {
        setLoading(true);
        const results: { [key: number]: Movie[] } = {};

        for (const genre of GENRES) {
          const series = await getSeriesByGenre(genre.id);
          results[genre.id] = series;
        }

        setSeriesByGenre(results);
      } catch (error) {
        console.error('Erreur', error);
      } finally {
        setLoading(false);
      }
    }

    loadSeriesByGenre();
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
        Séries
      </h1>

      {GENRES.map((genre) => (
        seriesByGenre[genre.id] && seriesByGenre[genre.id].length > 0 && (
          <Carousel 
            key={genre.id}
            title={genre.name} 
            movies={seriesByGenre[genre.id]} 
            mediaType="tv"
          />
        )
      ))}
    </div>
  );
}