import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovieDetails } from "../services/api";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(id).then((data) => {
      setMovie(data);
    });
  }, [id]);

  if (!movie) {
    return <p className="loading-message">Cargando película...</p>;
  }

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=Sin+imagen";

  return (
    <section className="movie-detail">
      <aside className="movie-detail-poster">
        <img className="movie-detail-image" src={imageUrl} alt={movie.title} />
      </aside>

      <article className="movie-detail-info">
        <Link to="/" className="back-link">
          ← Volver al inicio
        </Link>

        <h2 className="movie-detail-title">{movie.title}</h2>

        <p className="movie-detail-overview">
          {movie.overview || "No hay sinopsis disponible."}
        </p>

        <ul className="movie-detail-list">
          <li>
            <strong>Calificación:</strong> ⭐ {movie.vote_average}
          </li>
          <li>
            <strong>Fecha de estreno:</strong> {movie.release_date}
          </li>
          <li>
            <strong>Duración:</strong> {movie.runtime} minutos
          </li>
        </ul>
      </article>
    </section>
  );
}

export default MovieDetail;