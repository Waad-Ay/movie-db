import { Routes, Route, Navigate } from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import MovieDetails from "./pages/MovieDetails"
import Watchlist from "./pages/Watchlist"
import Admin from "./pages/Admin"

function App() {

  const user = JSON.parse(localStorage.getItem("user"))

  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/movie/:id" element={<MovieDetails />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/watchlist" element={<Watchlist />} />

      <Route
        path="/admin"
        element={
          user?.role === "admin"
            ? <Admin />
            : <Navigate to="/" />
        }
      />

      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  )
}

export default App