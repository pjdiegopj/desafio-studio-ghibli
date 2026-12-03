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
      } catch {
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
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-md rounded-2xl border border-red-500/20 bg-slate-900 p-8 text-center shadow-xl">
          <p className="text-lg font-medium text-red-400">{error}</p>
        </div>
      </div>
    );
  }

  const visibleFilms = films.slice(0, visibleCount);
  const hasMore = visibleCount < films.length;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl"
      >
        <div className="h-80 w-[42rem] rounded-full bg-gradient-to-tr from-sky-500/20 via-emerald-500/10 to-transparent" />
      </div>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            Catálogo Studio Ghibli
          </span>
          <h1 className="bg-gradient-to-r from-slate-100 via-sky-100 to-emerald-200 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            Filmes do Studio Ghibli
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base text-slate-400 sm:text-lg">
            Explore os clássicos do estúdio em ordem alfabética e clique em um
            filme para ver seus detalhes.
          </p>
        </header>

        <section aria-label="Lista de filmes">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleFilms.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        </section>

        <footer className="mt-12 flex flex-col items-center gap-4">
          <p className="text-sm text-slate-400">
            Mostrando {visibleFilms.length} de {films.length} filmes
          </p>

          {hasMore && (
            <button
              type="button"
              onClick={handleLoadMore}
              className="cursor-pointer rounded-xl bg-sky-500 px-7 py-3 text-base font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-400 hover:shadow-sky-400/30 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Ver mais
            </button>
          )}
        </footer>
      </main>
    </div>
  );
}
