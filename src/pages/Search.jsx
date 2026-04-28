import { useState } from "react";
import { searchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const handleSearch = async (event) => {
    event.preventDefault();

    if (!query.trim()) return;

    const data = await searchMovies(query);
    setMovies(data.results || []);
  };

  return (
    <section className="page">
      <header className="page-header">
        <h2 className="page-title">Buscar películas</h2>
        <p className="page-subtitle">
          Encuentra películas por título y consulta sus detalles.
        </p>
      </header>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          className="search-input"
          type="text"
          placeholder="Escribe el título de una película..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <button className="search-button" type="submit">
          Buscar
        </button>
      </form>

      <section className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </section>
    </section>
  );
}

export default Search;