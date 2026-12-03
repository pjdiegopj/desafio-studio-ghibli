import { useEffect, useState } from "react";
import type { Film } from "../types/Film";
import FilmCard from "../components/FilmCard";

export default function Home() {
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadFilms() {
      try {
        const response = await fetch("https://ghibliapi.vercel.app/films");

        if (!response.ok) {
          throw new Error("Falha ao buscar os dados");
        }

        const data: Film[] = await response.json();

        const dezPrimeiros = [...data]
          .sort((a, b) => a.title.localeCompare(b.title))
          .slice(0, 10);

        setFilms(dezPrimeiros);
      } catch (err) {
        setError("Não foi possível carregar os filmes.");
      } finally {
        setLoading(false);
      }
    }

    loadFilms();
  }, []);

  if (loading) {
    return <p>Carregando...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Filmes do Studio Ghibli</h1>
      {films.map((film) => (
        <FilmCard key={film.id} film={film} />
      ))}
    </div>
  );
}