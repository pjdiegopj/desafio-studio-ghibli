import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FilmDetails from "./pages/FilmDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/films/:id" element={<FilmDetails />} />
    </Routes>
  );
}

export default App;