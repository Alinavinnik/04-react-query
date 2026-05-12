import { useState } from 'react';
import fetchMovies from '../../services/movieService';
import SearchBar from '../SearchBar/SearchBar';
import type { Movie } from '../../types/movie';
import MovieGrid from '../MovieGrid/MovieGrid';
import { Toaster } from 'react-hot-toast';
import MovieModal from '../MovieModal/MovieModal';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import { useQuery } from '@tanstack/react-query';
import Pagination from '../ReactPaginate/ReactPaginate';

function App() {
  //States
  const [query, setQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [page, setPage] = useState(1);

  const hideModal = () => setSelectedMovie(null);

  const { isLoading, data, isError } = useQuery({
    queryKey: ['getMovies', query, page],
    queryFn: () => fetchMovies(query, page),
    enabled: query !== '',
  });

  const totalPages = data?.total_pages ?? 0;

  // Markup components
  return (
    <>
      <SearchBar onSubmit={value => setQuery(value)} />
      <Toaster position="top-center" />
      {data && data.results.length > 0 && (
        <MovieGrid movies={data.results} onSelect={setSelectedMovie} />
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={hideModal} />
      )}
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {totalPages > 1 && (
        <Pagination
          totalPages={totalPages}
          currentPage={page}
          onPageChange={setPage}
        />
      )}
    </>
  );
}

export default App;
