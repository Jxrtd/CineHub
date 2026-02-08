import "./css/App.css";
import Home from "./page/Home";
import { Routes, Route } from "react-router-dom"; // Add BrowserRouter
import Favorites from "./page/Favorites";
import Navbar from "./components/NavBar";
import { MovieProvider } from "./context/MovieContext";

function App() {
  return (
    <MovieProvider>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
