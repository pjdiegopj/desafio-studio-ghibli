# Studio Ghibli Films

Aplicação em React + TypeScript que consome a API pública do Studio Ghibli
([ghibliapi.vercel.app](https://ghibliapi.vercel.app/films)).

## Funcionalidades

- Lista de filmes em ordem alfabética, com banner e título
- Carrega 10 filmes por vez, com botão "Ver mais" (sem recarregar a página)
- Página de detalhes (`/films/:id`) com título, descrição, diretor, produtor,
  ano de lançamento e nota do Rotten Tomatoes
- Estados de loading e tratamento de erros de requisição
- Layout responsivo com TailwindCSS

## Tecnologias

- React
- TypeScript
- Vite
- React Router DOM
- TailwindCSS

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
  components/
    FilmCard.tsx
    Loading.tsx
  pages/
    Home.tsx
    FilmDetails.tsx
  types/
    Film.ts
  App.tsx
  main.tsx
```