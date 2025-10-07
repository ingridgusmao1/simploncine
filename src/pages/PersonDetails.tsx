
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { PersonDetails as PersonDetailsType, Movie } from '../types/types';
import { getPersonDetails, getPersonMovies, getImageUrl } from '../services/api';
import Carousel from '../components/Carousel';
import Loading from '../components/Loading';

export default function PersonDetails() {
  const { id } = useParams<{ id: string }>();
  const [person, setPerson] = useState<PersonDetailsType | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPersonDetails() {
      if (!id) return;

      try {
        setLoading(true);
        const numId = parseInt(id);

        const personData = await getPersonDetails(numId);
        setPerson(personData);

        const moviesData = await getPersonMovies(numId);

        const sortedMovies = moviesData.sort((a, b) => b.popularity - a.popularity);
        setMovies(sortedMovies);

      } catch (error) {
        console.error('Erreur', error);
      } finally {
        setLoading(false);
      }
    }

    loadPersonDetails();
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (!person) {
    return (
      <div style={{ 
        backgroundColor: '#141414', 
        minHeight: '100vh',
        paddingTop: '100px',
        color: '#fff',
        textAlign: 'center'
      }}>
        <h2>Person pas trouvé</h2>
      </div>
    );
  }

  return (
    <div style={{ 
      backgroundColor: '#141414', 
      minHeight: '100vh',
      paddingTop: '100px'
    }}>
      <div style={{ padding: '0 40px' }}>
        <div style={{ display: 'flex', gap: '40px', marginBottom: '60px' }}>
          {/* Foto */}
          <img
            src={getImageUrl(person.profile_path, 'w500')}
            alt={person.name}
            style={{
              width: '350px',
              borderRadius: '8px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
            }}
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/350x500?text=Sem+Foto';
            }}
          />

          <div style={{ flex: 1 }}>
            <h1 style={{
              color: '#fff',
              fontSize: '48px',
              fontWeight: 'bold',
              margin: '0 0 20px 0'
            }}>
              {person.name}
            </h1>

            <div style={{ marginBottom: '30px' }}>
              {person.known_for_department && (
                <p style={{ color: '#fff', fontSize: '18px', marginBottom: '10px' }}>
                  <strong>Connu(e) pour:</strong> {person.known_for_department}
                </p>
              )}

              {person.birthday && (
                <p style={{ color: '#fff', fontSize: '16px', marginBottom: '10px' }}>
                  <strong>Né(e):</strong> {new Date(person.birthday).toLocaleDateString('pt-BR')}
                </p>
              )}

              {person.place_of_birth && (
                <p style={{ color: '#fff', fontSize: '16px', marginBottom: '10px' }}>
                  <strong>Lieux :</strong> {person.place_of_birth}
                </p>
              )}

              {person.popularity && (
                <p style={{ color: '#fff', fontSize: '16px', marginBottom: '10px' }}>
                  <strong>Popularité :</strong> {person.popularity.toFixed(1)}
                </p>
              )}
            </div>

            {person.biography && (
              <div>
                <h3 style={{ color: '#fff', fontSize: '24px', marginBottom: '15px' }}>
                  Biografie
                </h3>
                <p style={{
                  color: '#ccc',
                  fontSize: '16px',
                  lineHeight: '1.8',
                  textAlign: 'justify',
                  maxHeight: '400px',
                  overflowY: 'auto',
                  paddingRight: '10px'
                }}>
                  {person.biography}
                </p>
              </div>
            )}
          </div>
        </div>

        {movies.length > 0 && (
          <div>
            <Carousel 
              title="Filmografie" 
              movies={movies}
              mediaType="movie"
            />
          </div>
        )}
      </div>
    </div>
  );
}