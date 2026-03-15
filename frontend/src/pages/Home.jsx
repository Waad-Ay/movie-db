import { useEffect, useMemo, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import MovieCard from "../components/MovieCard"

function Home() {
  const [movies, setMovies] = useState([])
  const [search, setSearch] = useState("")
  const [savedIds, setSavedIds] = useState(new Set())
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const token = localStorage.getItem("token")
  const selectedCategory = searchParams.get("category")

  useEffect(() => {
    fetch("http://localhost:3000/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data))
  }, [])

  useEffect(() => {
    if (!token) return

    fetch("http://localhost:3000/api/watchlist", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        const ids = new Set(data.map(x => x.movie_id))
        setSavedIds(ids)
      })
  }, [token])

  const filtered = useMemo(() => {
    return movies.filter(m => {
      const matchTitle = m.title.toLowerCase().includes(search.toLowerCase())
      const matchCategory = selectedCategory
        ? m.category.toLowerCase() === selectedCategory.toLowerCase()
        : true

      return matchTitle && matchCategory
    })
  }, [movies, search, selectedCategory])

  async function toggleWatchlist(movieId) {
    if (!token) {
      navigate("/login")
      return
    }

    const isSaved = savedIds.has(movieId)

    if (!isSaved) {
      const res = await fetch("http://localhost:3000/api/watchlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ movie_id: movieId })
      })

      if (res.ok) {
        const next = new Set(savedIds)
        next.add(movieId)
        setSavedIds(next)
      }
      return
    }

    const res = await fetch(
      `http://localhost:3000/api/watchlist/${movieId}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      }
    )

    if (res.ok) {
      const next = new Set(savedIds)
      next.delete(movieId)
      setSavedIds(next)
    }
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="container">
        <div className="hero">
          <h1 className="hero-title">Welcome to MovieVerse</h1>
          <p>Action and Horror Movies</p>

          <div className="search">
            <input
              placeholder="Search movies..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="grid">
          {filtered.map(movie => (
            <div
              key={movie.id}
              onClick={() => navigate(`/movie/${movie.id}`)}
            >
              <MovieCard
                title={movie.title}
                description={movie.description}
                rating={movie.rating}
                image={`/images/${movie.id}.jpg`}
                saved={savedIds.has(movie.id)}
                onToggleSave={() => toggleWatchlist(movie.id)}
              />
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Home