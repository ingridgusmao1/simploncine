import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`header ${scrolled ? 'header-scrolled' : ''}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '20px 40px',
        display: 'flex',
        alignItems: 'center',
        gap: '40px',
        transition: 'background-color 0.3s',
        backgroundColor: scrolled ? '#141414' : 'transparent',
      }}
    >
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1 style={{ 
          color: '#e50914', 
          fontSize: '28px', 
          fontWeight: 'bold',
          margin: 0
        }}>
          SIMPLO'CINÉ
        </h1>
      </Link>

      <nav style={{ display: 'flex', gap: '20px' }}>
        <Link 
          to="/" 
          style={{ 
            color: '#fff', 
            textDecoration: 'none',
            fontSize: '14px',
            transition: 'color 0.3s'
          }}
          onMouseOver={(e) => e.currentTarget.style.color = '#b3b3b3'}
          onMouseOut={(e) => e.currentTarget.style.color = '#fff'}
        >
          Home
        </Link>
        
        <Link 
          to="/movies" 
          style={{ 
            color: '#fff', 
            textDecoration: 'none',
            fontSize: '14px',
            transition: 'color 0.3s'
          }}
          onMouseOver={(e) => e.currentTarget.style.color = '#b3b3b3'}
          onMouseOut={(e) => e.currentTarget.style.color = '#fff'}
        >
          Films
        </Link>
        
        <Link 
          to="/series" 
          style={{ 
            color: '#fff', 
            textDecoration: 'none',
            fontSize: '14px',
            transition: 'color 0.3s'
          }}
          onMouseOver={(e) => e.currentTarget.style.color = '#b3b3b3'}
          onMouseOut={(e) => e.currentTarget.style.color = '#fff'}
        >
          Séries
        </Link>
      </nav>
    </header>
  );
}