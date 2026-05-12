import { useEffect, useState } from 'react';
import fetchMovies from '../../services/movieService';
import SearchBar from '../SearchBar/SearchBar';
import type { Movie } from '../../types/movie';
import MovieGrid from '../MovieGrid/MovieGrid';
import toast, { Toaster } from 'react-hot-toast';
import MovieModal from '../MovieModal/MovieModal';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import ReactPagination from '../ReactPaginate/ReactPagination';

function App() {
  //States
  const [query, setQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [page, setPage] = useState(1);

  const hideModal = () => setSelectedMovie(null);

  const { isLoading, data, isError, isSuccess } = useQuery({
    queryKey: ['getMovies', query, page],
    queryFn: () => fetchMovies(query, page),
    enabled: query !== '',
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.total_pages ?? 0;

  useEffect(() => {
    if (!isLoading && data && data.results.length === 0) {
      toast.error('No movies found for your request.');
    }
  }, [data, isLoading]);

  // Markup components
  return (
    <>
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      <SearchBar
        onSubmit={value => {
          setQuery(value);
          setPage(1);
        }}
      />
      <Toaster position="top-center" />
      {data && data.results.length > 0 && (
        <MovieGrid movies={data.results} onSelect={setSelectedMovie} />
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={hideModal} />
      )}

      {isSuccess && totalPages > 1 && (
        <ReactPagination
          forcePage={page - 1}
          pageCount={totalPages}
          onPageChange={setPage}
        />
      )}
    </>
  );
}

export default App;
