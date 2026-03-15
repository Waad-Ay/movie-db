import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    setError("")

    const res = await fetch("http://localhost:3000/api/user/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.trim(),
        password
      })
    })

    const data = await res.json()

    if (!res.ok) {
      setError(data?.message || "Invalid credentials")
      return
    }

    localStorage.setItem("token", data.token)
    localStorage.setItem("user", JSON.stringify(data.user))

    navigate("/")
  }

  return (
    <div className="layout">
      <Header />

      <main className="login-page">
        <form className="login-card" onSubmit={handleLogin}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error ? <p className="error">{error}</p> : null}

          <button className="btn btn-primary" type="submit">
            Login
          </button>

          <p className="login-footer">
            No account? <Link to="/register">Register</Link>
          </p>
        </form>
      </main>

      <Footer />
    </div>
  )
}

export default Login