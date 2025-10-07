import { Link } from 'react-router-dom';
import type { Movie } from '../types/types';
import { getImageUrl } from '../services/api';

interface BannerProps {
  movie: Movie;
}

export default function Banner({ movie }: BannerProps) {
  const title = movie.title || movie.name || 'Sem título';

  return (
    <div style={{
      position: 'relative',
      height: '80vh',
      backgroundImage: `url(${getImageUrl(movie.backdrop_path, 'original')})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      marginBottom: '20px'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 70%, #141414 100%)'
      }} />

      <div style={{
        position: 'absolute',
        bottom: '100px',
        left: '40px',
        maxWidth: '600px',
        zIndex: 2
      }}>
        <h1 style={{
          color: '#fff',
          fontSize: '48px',
          fontWeight: 'bold',
          margin: '0 0 20px 0',
          textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
        }}>
          {title}
        </h1>

        {movie.overview && (
          <p style={{
            color: '#fff',
            fontSize: '16px',
            lineHeight: '1.6',
            margin: '0 0 30px 0',
            textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {movie.overview}
          </p>
        )}

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Link
            to={`/details/${movie.media_type || 'movie'}/${movie.id}`}
            style={{ textDecoration: 'none' }}
          >
            <button style={{
              background: '#fff',
              color: '#000',
              border: 'none',
              padding: '12px 30px',
              fontSize: '16px',
              fontWeight: 'bold',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              ▶ Plus d'Info
            </button>
          </Link>

          {movie.vote_average > 0 && (
            <div style={{
              background: 'rgba(0,0,0,0.6)',
              padding: '8px 15px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}>
              <span style={{ color: '#ffd700', fontSize: '18px' }}>★</span>
              <span style={{ color: '#fff', fontSize: '16px', fontWeight: 'bold' }}>
                {movie.vote_average.toFixed(1)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}