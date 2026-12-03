import { Link } from "react-router-dom";
import type { Film } from "../types/Film";

type FilmCardProps = {
  film: Film;
};

export default function FilmCard({ film }: FilmCardProps) {
  return (
    <Link
      to={`/films/${film.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40 hover:bg-slate-800/90 hover:shadow-2xl hover:shadow-sky-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-slate-800">
        <img
          src={film.movie_banner}
          alt={film.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col justify-center p-5">
        <h2 className="text-lg font-bold leading-snug text-slate-100 transition-colors group-hover:text-sky-300">
          {film.title}
        </h2>
        <p className="mt-1 text-sm text-slate-400">{film.director}</p>
      </div>
    </Link>
  );
}
