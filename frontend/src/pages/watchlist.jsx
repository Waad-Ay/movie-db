import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import MovieCard from "../components/MovieCard"

function Watchlist() {

  const [movies, setMovies] = useState([])
  const navigate = useNavigate()
  const token = localStorage.getItem("token")

  useEffect(() => {

    if (!token) {
      navigate("/login")
      return
    }

    fetch("http://localhost:3000/api/watchlist", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setMovies(data))
      .catch(() => setMovies([]))

  }, [])

  return (

    <div className="layout">

      <Header />

      <main className="main">

        <div className="container">

          <h2>My Watchlist</h2>

          {movies.length === 0 ? (
            <p className="muted">No saved movies</p>
          ) : (
            <div className="grid">

              {movies.map(movie => (

                <div
                  key={movie.movie_id}
                  onClick={() => navigate(`/movie/${movie.movie_id}`)}
                >

                  <MovieCard
                    title={movie.title}
                    description={movie.description}
                    rating={movie.rating}
                    image={`/images/${movie.movie_id}.jpg`}
                    saved={true}
                  />

                </div>

              ))}

            </div>
          )}

        </div>

      </main>

      <Footer />

    </div>

  )
}

export default Watchlist