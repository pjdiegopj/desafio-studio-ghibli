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
      } catch (err) {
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

      <article className="overflow-hidden rounded-2xl bg-slate-800 shadow-2xl">
        <img
          src={film.movie_banner}
          alt={film.title}
          className="h-56 w-full object-cover sm:h-80 md:h-96"
        />

        <div className="p-6 sm:p-8">
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl">{film.title}</h1>

          <p className="mb-8 leading-relaxed text-slate-300">
            {film.description}
          </p>

          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-900 p-4">
              <dt className="text-sm uppercase tracking-wide text-slate-400">
                Diretor
              </dt>
              <dd className="mt-1 text-lg font-semibold">{film.director}</dd>
            </div>

            <div className="rounded-xl bg-slate-900 p-4">
              <dt className="text-sm uppercase tracking-wide text-slate-400">
                Produtor
              </dt>
              <dd className="mt-1 text-lg font-semibold">{film.producer}</dd>
            </div>

            <div className="rounded-xl bg-slate-900 p-4">
              <dt className="text-sm uppercase tracking-wide text-slate-400">
                Ano de lançamento
              </dt>
              <dd className="mt-1 text-lg font-semibold">
                {film.release_date}
              </dd>
            </div>

            <div className="rounded-xl bg-slate-900 p-4">
              <dt className="text-sm uppercase tracking-wide text-slate-400">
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