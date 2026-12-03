import { Link } from "react-router-dom";
import type { Film } from "../types/Film";

type FilmCardProps = {
  film: Film;
};

export default function FilmCard({ film }: FilmCardProps) {
  return (
    <Link to={`/films/${film.id}`}>
      <img src={film.movie_banner} alt={film.title} />
      <h2>{film.title}</h2>
    </Link>
  );
}