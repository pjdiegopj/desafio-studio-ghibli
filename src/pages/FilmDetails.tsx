import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Film } from "../types/Film";
import Loading from "../components/Loading";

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
            } catch {
        setError("Não foi possível carregar os detalhes do filme.");
      } finally {
        setLoading(false);
      }
    }

    loadFilm();
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (error || !film) {
    return (
      <div className="mx-auto max-w-md p-10 text-center">
        <p className="mb-4 text-lg text-red-400">
          {error ?? "Filme não encontrado."}
        </p>
        <Link
          to="/"
          className="inline-block rounded-lg bg-sky-500 px-5 py-2 font-semibold text-white transition hover:bg-sky-400"
        >
          Voltar para a lista
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sky-400 transition hover:text-sky-300"
      >
        <span aria-hidden="true">←</span> Voltar
      </Link>

      <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-2xl">
        <div className="relative">
          <img
            src={film.movie_banner}
            alt={film.title}
            className="h-56 w-full object-cover sm:h-80 md:h-96"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
        </div>

        <div className="p-6 sm:p-8">
          <h1 className="mb-6 bg-gradient-to-r from-slate-100 via-sky-100 to-emerald-200 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            {film.title}
          </h1>

          <section
            aria-labelledby="sinopse-heading"
            className="mb-8 rounded-xl border border-slate-800 bg-slate-950/60 p-5 sm:p-6"
          >
            <h2
              id="sinopse-heading"
              className="mb-2 text-xs font-semibold uppercase tracking-wider text-sky-400"
            >
              Sinopse
            </h2>
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-8">
              {film.description}
            </p>
          </section>

          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Diretor
              </dt>
              <dd className="mt-1 text-lg font-semibold text-slate-100">
                {film.director}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Produtor
              </dt>
              <dd className="mt-1 text-lg font-semibold text-slate-100">
                {film.producer}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Ano de lançamento
              </dt>
              <dd className="mt-1 text-lg font-semibold text-slate-100">
                {film.release_date}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Rotten Tomatoes
              </dt>
              <dd className="mt-1 text-lg font-semibold text-emerald-400">
                {film.rt_score}%
              </dd>
            </div>
          </dl>
        </div>
      </article>
    </main>
  );
}