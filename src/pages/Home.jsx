import { useEffect, useState } from "react";
import { getPopularMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    getPopularMovies().then((data) => {
      setMovies(data.results || []);
    });
  }, []);

  return (
    <section className="page">
      <header className="page-header">
        <h2 className="page-title">Películas populares</h2>
        <p className="page-subtitle">
          Descubre las películas más populares del momento.
        </p>
      </header>

      <section className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </section>
    </section>
  );
}

export default Home;