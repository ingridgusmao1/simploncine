
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { MovieDetails, CastMember, Movie } from '../types/types';
import { 
  getMovieDetails, 
  getSeriesDetails, 
  getMovieCredits, 
  getSeriesCredits,
  getMovieRecommendations,
  getSeriesRecommendations,
  getImageUrl 
} from '../services/api';
import Carousel from '../components/Carousel';
import Loading from '../components/Loading';

export default function Details() {
  const { type, id } = useParams<{ type: string; id: string }>();
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [cast, setCast] = useState<CastMember[]>([]);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDetails() {
      if (!id || !type) return;

      try {
        setLoading(true);
        const numId = parseInt(id);

        const detailsData = type === 'movie' 
          ? await getMovieDetails(numId)
          : await getSeriesDetails(numId);
        setDetails(detailsData);

        const castData = type === 'movie'
          ? await getMovieCredits(numId)
          : await getSeriesCredits(numId);
        setCast(castData);

        const recsData = type === 'movie'
          ? await getMovieRecommendations(numId)
          : await getSeriesRecommendations(numId);
        setRecommendations(recsData);

      } catch (error) {
        console.error('Erreur pour télécharger details', error);
      } finally {
        setLoading(false);
      }
    }

    loadDetails();
  }, [id, type]);

  if (loading) {
    return <Loading />;
  }

  if (!details) {
    return (
      <div style={{ 
        backgroundColor: '#141414', 
        minHeight: '100vh',
        paddingTop: '100px',
        color: '#fff',
        textAlign: 'center'
      }}>
        <h2>Pas trouvé</h2>
      </div>
    );
  }

  const title = details.title || details.name || 'Sem título';

  return (
    <div style={{ backgroundColor: '#141414', minHeight: '100vh' }}>
      <div style={{
        position: 'relative',
        height: '70vh',
        backgroundImage: `url(${getImageUrl(details.backdrop_path, 'original')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, #141414 100%)'
        }} />
      </div>

      <div style={{ padding: '0 40px', marginTop: '-200px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', gap: '40px', marginBottom: '40px' }}>
          <img
            src={getImageUrl(details.poster_path, 'w500')}
            alt={title}
            style={{
              width: '300px',
              borderRadius: '8px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
            }}
          />

          <div style={{ flex: 1 }}>
            <h1 style={{
              color: '#fff',
              fontSize: '48px',
              fontWeight: 'bold',
              margin: '0 0 10px 0'
            }}>
              {title}
            </h1>

            {details.tagline && (
              <p style={{
                color: '#999',
                fontSize: '18px',
                fontStyle: 'italic',
                margin: '0 0 20px 0'
              }}>
                "{details.tagline}"
              </p>
            )}

            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', alignItems: 'center' }}>
              {details.vote_average > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ color: '#ffd700', fontSize: '24px' }}>★</span>
                  <span style={{ color: '#fff', fontSize: '20px', fontWeight: 'bold' }}>
                    {details.vote_average.toFixed(1)}
                  </span>
                  <span style={{ color: '#999', fontSize: '14px' }}>
                    ({details.vote_count} votes)
                  </span>
                </div>
              )}

              {details.runtime && (
                <span style={{ color: '#fff', fontSize: '16px' }}>
                  {Math.floor(details.runtime / 60)}h {details.runtime % 60}min
                </span>
              )}

              {details.number_of_seasons && (
                <span style={{ color: '#fff', fontSize: '16px' }}>
                  {details.number_of_seasons} saison(s)
                </span>
              )}

              {(details.release_date || details.first_air_date) && (
                <span style={{ color: '#fff', fontSize: '16px' }}>
                  {new Date(details.release_date || details.first_air_date || '').getFullYear()}
                </span>
              )}
            </div>

            {details.genres && details.genres.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                {details.genres.map((genre) => (
                  <span
                    key={genre.id}
                    style={{
                      display: 'inline-block',
                      background: '#333',
                      color: '#fff',
                      padding: '5px 15px',
                      borderRadius: '20px',
                      marginRight: '10px',
                      fontSize: '14px'
                    }}
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <div style={{ marginBottom: '30px' }}>
              <h3 style={{ color: '#fff', fontSize: '22px', marginBottom: '10px' }}>
                Sinopse
              </h3>
              <p style={{ color: '#ccc', fontSize: '16px', lineHeight: '1.6' }}>
                {details.overview || 'Sem sinopse disponível.'}
              </p>
            </div>

            {details.status && (
              <p style={{ color: '#999', fontSize: '14px' }}>
                <strong>Status :</strong> {details.status}
              </p>
            )}
          </div>
        </div>

        {cast.length > 0 && (
          <div style={{ marginBottom: '40px' }}>
            <h2 style={{ color: '#fff', fontSize: '28px', marginBottom: '20px' }}>
              Casting
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
              gap: '20px'
            }}>
              {cast.map((member) => (
                <Link
                  key={member.id}
                  to={`/person/${member.id}`}
                  style={{ textDecoration: 'none' }}
                >
                  <div style={{
                    cursor: 'pointer',
                    transition: 'transform 0.3s'
                  }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <img
                      src={getImageUrl(member.profile_path, 'w185')}
                      alt={member.name}
                      style={{
                        width: '100%',
                        borderRadius: '8px',
                        marginBottom: '10px'
                      }}
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/150x225?text=Sem+Foto';
                      }}
                    />
                    <h4 style={{
                      color: '#fff',
                      fontSize: '14px',
                      margin: '0 0 5px 0',
                      fontWeight: '500'
                    }}>
                      {member.name}
                    </h4>
                    <p style={{
                      color: '#999',
                      fontSize: '12px',
                      margin: 0
                    }}>
                      {member.character}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {recommendations.length > 0 && (
          <Carousel 
            title="Vous pouvez aussi aimer :" 
            movies={recommendations}
            mediaType={type as 'movie' | 'tv'}
          />
        )}
      </div>
    </div>
  );
}