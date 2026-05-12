import axios from 'axios';
import type { Movie } from '../types/movie';

interface MovieResponse {
  results: Movie[];
  page: number;
  total_pages: number;
}

const fetchMovies = async (query: string, page: number) => {
  const { data } = await axios.get<MovieResponse>(
    'https://api.themoviedb.org/3/search/movie?include_adult=false&language=en-US&page=1',
    {
      params: { query, page },
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    }
  );
  return data;
};

export default fetchMovies;
