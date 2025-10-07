
import { Link } from 'react-router-dom';
import type { Movie } from '../types/types';
import { getImageUrl } from '../services/api';

interface MovieCardProps {
  movie: Movie;
  mediaType?: 'movie' | 'tv';
}

export default function MovieCard({ movie, mediaType = 'movie' }: MovieCardProps) {
  const title = movie.title || movie.name || 'Sans titre';
  const type = movie.media_type || mediaType;

  return (
    <Link 
      to={`/details/${type}/${movie.id}`}
      style={{ textDecoration: 'none' }}
    >
      <div style={{
        minWidth: '200px',
        cursor: 'pointer',
        transition: 'transform 0.3s',
        position: 'relative'
      }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        <img
          src={getImageUrl(movie.poster_path, 'w500')}
          alt={title}
          style={{
            width: '100%',
            borderRadius: '8px',
            objectFit: 'cover'
          }}
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/200x300?text=Sem+Imagem';
          }}
        />
        
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '10px',
          background: 'linear-gradient(transparent, rgba(0,0,0,0.9))',
          borderRadius: '0 0 8px 8px'
        }}>
          <h3 style={{
            color: '#fff',
            fontSize: '14px',
            margin: 0,
            fontWeight: '500',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}>
            {title}
          </h3>
          
          {movie.vote_average > 0 && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              marginTop: '5px'
            }}>
              <span style={{ color: '#ffd700', fontSize: '14px' }}>★</span>
              <span style={{ color: '#fff', fontSize: '12px' }}>
                {movie.vote_average.toFixed(1)}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}