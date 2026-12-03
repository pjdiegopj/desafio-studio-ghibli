export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-10">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-600 border-t-sky-400" />
      <p className="text-lg text-slate-300">Carregando...</p>
    </div>
  );
}