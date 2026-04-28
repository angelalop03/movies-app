import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";
import Search from "./pages/Search";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <section className="app">
        <header className="navbar">
          <h1 className="logo">🎬 Movies App</h1>

          <nav className="navigation">
            <NavLink to="/" className="nav-link">
              Inicio
            </NavLink>

            <NavLink to="/search" className="nav-link">
              Buscar
            </NavLink>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<MovieDetail />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>Proyecto React Router DOM - Aplicación de películas</p>
        </footer>
      </section>
    </BrowserRouter>
  );
}

export default App;