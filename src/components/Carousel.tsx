
import type { Movie } from '../types/types';
import MovieCard from './MovieCard';
import { useRef, useState } from 'react';

interface CarouselProps {
  title: string;
  movies: Movie[];
  mediaType?: 'movie' | 'tv';
}

export default function Carousel({ title, movies, mediaType = 'movie' }: CarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -800 : 800;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      
      setTimeout(() => {
        if (carouselRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
          setShowLeftArrow(scrollLeft > 0);
          setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
        }
      }, 300);
    }
  };

  return (
    <div style={{ marginBottom: '40px', position: 'relative' }}>
      <h2 style={{
        color: '#fff',
        fontSize: '22px',
        marginBottom: '15px',
        paddingLeft: '40px',
        fontWeight: '600'
      }}>
        {title}
      </h2>

      <div style={{ position: 'relative', padding: '0 40px' }}>
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            style={{
              position: 'absolute',
              left: '0',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              background: 'rgba(0,0,0,0.7)',
              border: 'none',
              color: '#fff',
              fontSize: '30px',
              width: '40px',
              height: '100px',
              cursor: 'pointer',
              borderRadius: '0 4px 4px 0'
            }}
          >
            ‹
          </button>
        )}

        <div
          ref={carouselRef}
          style={{
            display: 'flex',
            gap: '10px',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} mediaType={mediaType} />
          ))}
        </div>

        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            style={{
              position: 'absolute',
              right: '0',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              background: 'rgba(0,0,0,0.7)',
              border: 'none',
              color: '#fff',
              fontSize: '30px',
              width: '40px',
              height: '100px',
              cursor: 'pointer',
              borderRadius: '4px 0 0 4px'
            }}
          >
            ›
          </button>
        )}
      </div>

      <style>
        {`
          div::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
    </div>
  );
}