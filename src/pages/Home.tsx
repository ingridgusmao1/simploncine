import { useEffect, useState } from 'react';
import type { Movie } from '../types/types';
import { getPopularMovies, getTopRatedMovies, getUpcomingMovies } from '../services/api';
import Banner from '../components/Banner';
import Carousel from '../components/Carousel';
import Loading from '../components/Loading';

export default function Home() {
  const [bannerMovie, setBannerMovie] = useState<Movie | null>(null);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([]);
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMovies() {
      try {
        setLoading(true);
        
        const popular = await getPopularMovies();
        setPopularMovies(popular);
        
        const randomMovie = popular[Math.floor(Math.random() * popular.length)];
        setBannerMovie(randomMovie);
        
        const topRated = await getTopRatedMovies();
        setTopRatedMovies(topRated);
        
        const upcoming = await getUpcomingMovies();
        setUpcomingMovies(upcoming);
        
      } catch (error) {
        console.error('Erreur :', error);
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div style={{ 
      backgroundColor: '#141414', 
      minHeight: '100vh',
      paddingTop: '70px'
    }}>
      {bannerMovie && <Banner movie={bannerMovie} />}

      <div style={{ marginTop: '40px' }}>
        {popularMovies.length > 0 && (
          <Carousel title="Films populaires" movies={popularMovies} mediaType="movie" />
        )}
        
        {topRatedMovies.length > 0 && (
          <Carousel title="Mieux evalués" movies={topRatedMovies} mediaType="movie" />
        )}
        
        {upcomingMovies.length > 0 && (
          <Carousel title="Prochaines sorties" movies={upcomingMovies} mediaType="movie" />
        )}
      </div>
    </div>
  );
}