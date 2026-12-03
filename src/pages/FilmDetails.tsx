import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Film } from "../types/Film";

export default function FilmDetails() {
  const { id } = useParams<{ id: string }>();

  const [film, setFilm] = useState<Film | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadFilm() {
      try {
        const response = await fetch(`https://ghibliapi.vercel.app/films/${id}`);

        if (!response.ok) {
          throw new Error("Falha ao buscar o filme");
        }

        const data: Film = await response.json();
        setFilm(data);
      } catch (err) {
        setError("Não foi possível carregar os detalhes do filme.");
      } finally {
        setLoading(false);
      }
    }

    loadFilm();
  }, [id]);

  if (loading) {
    return <p>Carregando...</p>;
  }

  if (error || !film) {
    return (
      <div>
        <p>{error ?? "Filme não encontrado."}</p>
        <Link to="/">Voltar</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/">← Voltar</Link>

      <img src={film.movie_banner} alt={film.title} />

      <h1>{film.title}</h1>
      <p>{film.description}</p>

      <ul>
        <li>Diretor: {film.director}</li>
        <li>Produtor: {film.producer}</li>
        <li>Ano de lançamento: {film.release_date}</li>
        <li>Rotten Tomatoes: {film.rt_score}</li>
      </ul>
    </div>
  );
}