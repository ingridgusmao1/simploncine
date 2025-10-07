import type { APIResponse, Movie, MovieDetails, CastMember, PersonDetails } from '../types/types';

const API_KEY = '2561d55aa0103c5aa8fe0b2ed07d7690';
const BASE_URL = 'https://api.themoviedb.org/3';
const LANGUAGE = 'pt-BR';

async function fetchFromAPI<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}&api_key=${API_KEY}&language=${LANGUAGE}`);
  
  if (!response.ok) {
    throw new Error(`Erro na API: ${response.status}`);
  }
  
  return response.json();
}


export async function getPopularMovies(): Promise<Movie[]> {
  const data = await fetchFromAPI<APIResponse<Movie>>('/movie/popular?');
  return data.results;
}

export async function getTopRatedMovies(): Promise<Movie[]> {
  const data = await fetchFromAPI<APIResponse<Movie>>('/movie/top_rated?');
  return data.results;
}

export async function getUpcomingMovies(): Promise<Movie[]> {
  const data = await fetchFromAPI<APIResponse<Movie>>('/movie/upcoming?');
  return data.results;
}

export async function getMoviesByGenre(genreId: number): Promise<Movie[]> {
  const data = await fetchFromAPI<APIResponse<Movie>>(`/discover/movie?with_genres=${genreId}`);
  return data.results;
}


export async function getPopularSeries(): Promise<Movie[]> {
  const data = await fetchFromAPI<APIResponse<Movie>>('/tv/popular?');
  return data.results;
}

export async function getTopRatedSeries(): Promise<Movie[]> {
  const data = await fetchFromAPI<APIResponse<Movie>>('/tv/top_rated?');
  return data.results;
}

export async function getSeriesByGenre(genreId: number): Promise<Movie[]> {
  const data = await fetchFromAPI<APIResponse<Movie>>(`/discover/tv?with_genres=${genreId}`);
  return data.results;
}


export async function getMovieDetails(id: number): Promise<MovieDetails> {
  return fetchFromAPI<MovieDetails>(`/movie/${id}?`);
}

export async function getSeriesDetails(id: number): Promise<MovieDetails> {
  return fetchFromAPI<MovieDetails>(`/tv/${id}?`);
}

export async function getMovieCredits(id: number): Promise<CastMember[]> {
  const data = await fetchFromAPI<{ cast: CastMember[] }>(`/movie/${id}/credits?`);
  return data.cast.slice(0, 10); 
}

export async function getSeriesCredits(id: number): Promise<CastMember[]> {
  const data = await fetchFromAPI<{ cast: CastMember[] }>(`/tv/${id}/credits?`);
  return data.cast.slice(0, 10);
}

export async function getMovieRecommendations(id: number): Promise<Movie[]> {
  const data = await fetchFromAPI<APIResponse<Movie>>(`/movie/${id}/recommendations?`);
  return data.results;
}

export async function getSeriesRecommendations(id: number): Promise<Movie[]> {
  const data = await fetchFromAPI<APIResponse<Movie>>(`/tv/${id}/recommendations?`);
  return data.results;
}


export async function getPersonDetails(id: number): Promise<PersonDetails> {
  return fetchFromAPI<PersonDetails>(`/person/${id}?`);
}

export async function getPersonMovies(id: number): Promise<Movie[]> {
  const data = await fetchFromAPI<{ cast: Movie[] }>(`/person/${id}/movie_credits?`);
  return data.cast;
}


export function getImageUrl(path: string | null, size: string = 'original'): string {
  if (!path) return '/placeholder.jpg';
  return `https://image.tmdb.org/t/p/${size}${path}`;
}