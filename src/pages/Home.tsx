import { useEffect, useState } from "react";
import type { Film } from "../types/Film";
import FilmCard from "../components/FilmCard";
import Loading from "../components/Loading";

const PAGE_SIZE = 10;

export default function Home() {
  const [films, setFilms] = useState<Film[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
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

        const ordenados = [...data].sort((a, b) =>
          a.title.localeCompare(b.title)
        );

        setFilms(ordenados);
      } catch (err) {
        setError("Não foi possível carregar os filmes.");
      } finally {
        setLoading(false);
      }
    }

    loadFilms();
  }, []);

  function handleLoadMore() {
    setVisibleCount((current) => current + PAGE_SIZE);
  }

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <p className="p-10 text-center text-lg text-red-400">{error}</p>;
  }

  const visibleFilms = films.slice(0, visibleCount);
  const hasMore = visibleCount < films.length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-8 text-center text-3xl font-bold">
        Filmes do Studio Ghibli
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleFilms.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-10 text-center">
          <button
            onClick={handleLoadMore}
            className="rounded-lg bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-400"
          >
            Ver mais
          </button>
        </div>
      )}
    </main>
  );
}